import { Product, SearchFilters, ProductCategory } from '../types';
import { productCatalog } from '../data/productCatalog';

export function searchProducts(
  filters: SearchFilters,
  catalog: Product[] = productCatalog
): Product[] {
  let results = [...catalog];

  // Text search
  if (filters.query) {
    const query = filters.query.toLowerCase();
    const words = query.split(/\s+/).filter(w => w.length > 1);

    results = results.filter(product => {
      const searchable = [
        product.name,
        product.brand,
        product.category,
        product.subcategory,
        ...(product.tags || []),
        ...(product.colors || []),
        ...(product.material || []),
        ...Object.values(product.specifications || {}),
      ].join(' ').toLowerCase();

      return words.every(word => searchable.includes(word));
    });
  }

  // Category filter
  if (filters.category) {
    results = results.filter(p => p.category === filters.category);
  }

  // Brand filter
  if (filters.brand) {
    const brandLower = filters.brand.toLowerCase();
    results = results.filter(p => p.brand.toLowerCase().includes(brandLower));
  }

  // Price range
  if (filters.priceMin !== undefined) {
    results = results.filter(p => p.price >= filters.priceMin!);
  }
  if (filters.priceMax !== undefined) {
    results = results.filter(p => p.price <= filters.priceMax!);
  }

  // Rating filter
  if (filters.rating !== undefined) {
    results = results.filter(p => p.rating >= filters.rating!);
  }

  // Color filter
  if (filters.color) {
    const colorLower = filters.color.toLowerCase();
    results = results.filter(p =>
      p.colors?.some(c => c.toLowerCase().includes(colorLower))
    );
  }

  // Size filter
  if (filters.size) {
    const sizeLower = filters.size.toLowerCase();
    results = results.filter(p =>
      p.size?.some(s => s.toLowerCase().includes(sizeLower))
    );
  }

  // Attribute filters
  if (filters.attributes && filters.attributes.length > 0) {
    results = results.filter(product => {
      return filters.attributes!.every(attr => {
        const attrLower = attr.toLowerCase();
        return (
          product.tags?.some(t => t.toLowerCase().includes(attrLower)) ||
          product.material?.some(m => m.toLowerCase().includes(attrLower))
        );
      });
    });
  }

  // Specification filters
  if (filters.specifications) {
    results = results.filter(product => {
      if (!product.specifications) return false;
      return Object.entries(filters.specifications!).every(([key, value]) => {
        const specKey = Object.keys(product.specifications!).find(
          k => k.toLowerCase().includes(key.toLowerCase())
        );
        if (!specKey) return false;
        return product.specifications![specKey].toLowerCase().includes(value.toLowerCase());
      });
    });
  }

  // Sorting
  if (filters.sortBy) {
    const order = filters.sortOrder === 'desc' ? -1 : 1;
    results.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price':
          return (a.price - b.price) * order;
        case 'rating':
          return (a.rating - b.rating) * order;
        case 'name':
          return a.name.localeCompare(b.name) * order;
        case 'popularity':
          return (a.reviewCount - b.reviewCount) * order;
        default:
          return 0;
      }
    });
  }

  return results;
}

export function getProductById(id: string): Product | undefined {
  return productCatalog.find(p => p.id === id);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return productCatalog.filter(p => p.category === category);
}

export function getSimilarProducts(productId: string): Product[] {
  const product = getProductById(productId);
  if (!product) return [];

  const similarIds = product.similarProductIds || [];
  return similarIds.map(id => getProductById(id)).filter(Boolean) as Product[];
}

export function getSubstituteProducts(productId: string): Product[] {
  const product = getProductById(productId);
  if (!product) return [];

  const substituteIds = product.substituteProductIds || [];
  return substituteIds.map(id => getProductById(id)).filter(Boolean) as Product[];
}

export function getPopularProducts(limit: number = 10): Product[] {
  return [...productCatalog]
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, limit);
}

export function getTopRatedProducts(limit: number = 10): Product[] {
  return [...productCatalog]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

export function getProductsByPriceRange(min: number, max: number): Product[] {
  return productCatalog.filter(p => p.price >= min && p.price <= max);
}

export function formatPrice(price: number, currency: string = 'INR'): string {
  const symbols: Record<string, string> = {
    INR: '₹',
    USD: '$',
    EUR: '€',
    GBP: '£',
  };
  const symbol = symbols[currency] || currency;
  return `${symbol}${price.toLocaleString()}`;
}

// The bundled catalog is denominated in INR. These intentionally fixed demo
// rates make spoken USD/EUR limits useful without claiming live FX accuracy.
const DEMO_RATES_TO_INR: Record<string, number> = { INR: 1, USD: 83, EUR: 90, GBP: 106 };

export function toCatalogPrice(price: number | undefined, currency: string | undefined): number | undefined {
  if (price === undefined) return undefined;
  return Math.round(price * (DEMO_RATES_TO_INR[currency || 'INR'] || 1));
}
