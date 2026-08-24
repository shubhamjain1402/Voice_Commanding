import { Suggestion, ShoppingListItem, PurchaseHistory, UserPreferences } from '../types';
import { productCatalog } from '../data/productCatalog';
import { getCurrentSeasonalRecommendations } from '../data/seasonalRecommendations';

function generateSuggestionId(type: Suggestion['type'], key: string): string {
  const normalizedKey = key.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `sug-${type}-${normalizedKey}`;
}

// ============================================================
// History-based recommendations
// ============================================================
export function getHistoryBasedSuggestions(
  history: PurchaseHistory[],
  existingItems: ShoppingListItem[],
  limit: number = 5
): Suggestion[] {
  const suggestions: Suggestion[] = [];

  // Count purchase frequency
  const frequencyMap = new Map<string, number>();
  for (const entry of history) {
    const key = entry.productName.toLowerCase();
    frequencyMap.set(key, (frequencyMap.get(key) || 0) + 1);
  }

  // Get top frequent items
  const frequentItems = Array.from(frequencyMap.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);

  const existingNames = new Set(existingItems.map(i => i.normalizedName));

  for (const [name, count] of frequentItems) {
    if (existingNames.has(name)) continue;

    // Find matching product in catalog
    const product = productCatalog.find(p =>
      p.name.toLowerCase().includes(name) || name.includes(p.name.toLowerCase())
    );

    suggestions.push({
      id: generateSuggestionId('history', product?.id || name),
      type: 'history',
      productId: product?.id,
      productName: product?.name || name,
      reason: `You've purchased this ${count} time${count > 1 ? 's' : ''}. Want to add it again?`,
      price: product?.price,
      currency: product?.currency,
      category: product?.category,
      icon: '🔄',
      dismissed: false,
      createdAt: new Date().toISOString(),
    });
  }

  return suggestions;
}

// ============================================================
// Reorder reminders
// ============================================================
export function getReorderSuggestions(
  history: PurchaseHistory[],
  existingItems: ShoppingListItem[],
  limit: number = 3
): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const existingNames = new Set(existingItems.map(i => i.normalizedName));

  // Group by product and find average purchase interval
  const productPurchases = new Map<string, string[]>();
  for (const entry of history) {
    const key = entry.productName.toLowerCase();
    if (!productPurchases.has(key)) {
      productPurchases.set(key, []);
    }
    productPurchases.get(key)!.push(entry.purchasedAt);
  }

  for (const [name, dates] of productPurchases) {
    if (dates.length < 2 || existingNames.has(name)) continue;

    const sortedDates = dates.sort((a, b) => new Date(a).getTime() - new Date(b).getTime());
    const intervals = [];
    for (let i = 1; i < sortedDates.length; i++) {
      const diff = new Date(sortedDates[i]).getTime() - new Date(sortedDates[i - 1]).getTime();
      intervals.push(diff);
    }
    const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;

    const lastPurchase = new Date(sortedDates[sortedDates.length - 1]);
    const now = new Date();
    const timeSinceLastPurchase = now.getTime() - lastPurchase.getTime();

    // Suggest if more than 80% of average interval has passed
    if (timeSinceLastPurchase > avgInterval * 0.8) {
      const product = productCatalog.find(p =>
        p.name.toLowerCase().includes(name) || name.includes(p.name.toLowerCase())
      );

      const daysSince = Math.floor(timeSinceLastPurchase / (1000 * 60 * 60 * 24));
      suggestions.push({
        id: generateSuggestionId('reorder', product?.id || name),
        type: 'reorder',
        productId: product?.id,
        productName: product?.name || name,
        reason: `It's been ${daysSince} days since your last purchase. Time to restock?`,
        price: product?.price,
        currency: product?.currency,
        category: product?.category,
        icon: '📅',
        dismissed: false,
        createdAt: new Date().toISOString(),
      });

      if (suggestions.length >= limit) break;
    }
  }

  return suggestions;
}

// ============================================================
// Seasonal recommendations
// ============================================================
export function getSeasonalSuggestions(
  existingItems: ShoppingListItem[],
  limit: number = 5
): Suggestion[] {
  const seasonalRecs = getCurrentSeasonalRecommendations();
  const suggestions: Suggestion[] = [];
  const existingNames = new Set(existingItems.map(i => i.normalizedName));

  for (const rec of seasonalRecs.slice(0, limit)) {
    if (existingNames.has(rec.productName.toLowerCase())) continue;

    const product = productCatalog.find(p =>
      p.name.toLowerCase().includes(rec.productName.toLowerCase()) ||
      rec.productName.toLowerCase().includes(p.name.toLowerCase())
    );

    suggestions.push({
      id: generateSuggestionId('seasonal', product?.id || rec.productName),
      type: 'seasonal',
      productId: product?.id,
      productName: rec.productName,
      reason: rec.reason,
      price: product?.price,
      currency: product?.currency,
      category: rec.category,
      icon: rec.icon,
      dismissed: false,
      createdAt: new Date().toISOString(),
    });
  }

  return suggestions;
}

// ============================================================
// Substitute recommendations
// ============================================================
export function getSubstituteSuggestions(
  productName: string,
  limit: number = 3
): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const lowerName = productName.toLowerCase();

  // Find the product in catalog
  const searchTerms = lowerName.split(/\s+/).filter(term => term.length > 1);
  const product = productCatalog.find(candidate => {
    const searchable = [
      candidate.name,
      candidate.brand,
      candidate.subcategory,
      ...(candidate.tags || []),
    ].join(' ').toLowerCase();
    return searchTerms.length > 0 && searchTerms.every(term => searchable.includes(term));
  });

  if (product && product.substituteProductIds) {
    for (const subId of product.substituteProductIds.slice(0, limit)) {
      const subProduct = productCatalog.find(p => p.id === subId);
      if (subProduct) {
        suggestions.push({
          id: generateSuggestionId('substitute', `${product.id}-${subProduct.id}`),
          type: 'substitute',
          productId: subProduct.id,
          productName: subProduct.name,
          reason: `Alternative to ${product.name} - ${subProduct.price < product.price ? 'more affordable' : 'similar quality'}`,
          price: subProduct.price,
          currency: subProduct.currency,
          category: subProduct.category,
          icon: '🔄',
          dismissed: false,
          createdAt: new Date().toISOString(),
        });
      }
    }
  }

  return suggestions;
}

// ============================================================
// Preference-based recommendations
// ============================================================
export function getPreferenceBasedSuggestions(
  preferences: UserPreferences,
  existingItems: ShoppingListItem[],
  limit: number = 5
): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const existingNames = new Set(existingItems.map(i => i.normalizedName));

  let candidates = productCatalog.filter(p => !existingNames.has(p.name.toLowerCase()));

  // Filter by preferred brands if any
  if (preferences.preferredBrands.length > 0) {
    const brandProducts = candidates.filter(p =>
      preferences.preferredBrands.some(b => p.brand.toLowerCase().includes(b.toLowerCase()))
    );
    if (brandProducts.length > 0) {
      candidates = brandProducts;
    }
  }

  // Filter by dietary/lifestyle preferences
  if (preferences.dietaryPreferences.length > 0) {
    const matchingProducts = candidates.filter(p =>
      preferences.dietaryPreferences.some(pref => {
        const prefLower = pref.toLowerCase();
        return (
          p.tags?.some(t => t.toLowerCase().includes(prefLower)) ||
          p.material?.some(m => m.toLowerCase().includes(prefLower))
        );
      })
    );
    if (matchingProducts.length > 0) {
      candidates = matchingProducts;
    }
  }

  // Sort by rating and pick top ones
  candidates.sort((a, b) => b.rating - a.rating);

  for (const product of candidates.slice(0, limit)) {
    let reason = 'Recommended based on your preferences';

    if (preferences.preferredBrands.some(b => product.brand.toLowerCase().includes(b.toLowerCase()))) {
      reason = `From your preferred brand: ${product.brand}`;
    } else if (preferences.dietaryPreferences.length > 0) {
      const matchedPref = preferences.dietaryPreferences.find(pref =>
        product.tags?.some(t => t.toLowerCase().includes(pref.toLowerCase()))
      );
      if (matchedPref) {
        reason = `Matches your ${matchedPref} preference`;
      }
    }

    suggestions.push({
      id: generateSuggestionId('preference', product.id),
      type: 'preference',
      productId: product.id,
      productName: product.name,
      reason,
      price: product.price,
      currency: product.currency,
      category: product.category,
      icon: '⭐',
      dismissed: false,
      createdAt: new Date().toISOString(),
    });
  }

  return suggestions;
}

// ============================================================
// Combined suggestions
// ============================================================
export function getAllSuggestions(
  history: PurchaseHistory[],
  existingItems: ShoppingListItem[],
  preferences: UserPreferences,
  dismissedIds: Set<string>,
  limit: number = 10
): Suggestion[] {
  const allSuggestions: Suggestion[] = [];

  // Get all types of suggestions
  allSuggestions.push(...getHistoryBasedSuggestions(history, existingItems, 3));
  allSuggestions.push(...getReorderSuggestions(history, existingItems, 2));
  allSuggestions.push(...getSeasonalSuggestions(existingItems, 3));
  allSuggestions.push(...getPreferenceBasedSuggestions(preferences, existingItems, 3));

  // Filter dismissed
  const filtered = allSuggestions.filter(s => !dismissedIds.has(s.id));

  // Remove duplicates by product ID or name
  const seen = new Set<string>();
  const unique = filtered.filter(s => {
    const key = s.productId || s.productName.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return unique.slice(0, limit);
}
