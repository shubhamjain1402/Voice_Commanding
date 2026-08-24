import { describe, it, expect } from 'vitest';
import { getAllSuggestions, getHistoryBasedSuggestions, getSeasonalSuggestions, getSubstituteSuggestions } from '../services/suggestions';
import { ShoppingListItem, PurchaseHistory, UserPreferences } from '../types';

const mockPreferences: UserPreferences = {
  speechLanguage: 'en-US',
  spokenConfirmations: true,
  currency: 'INR',
  preferredCategories: [],
  budgetPreference: 'medium',
  dietaryPreferences: ['organic'],
  clothingSize: 'M',
  shoeSize: '9',
  preferredBrands: ['Nike'],
  preferredColors: ['Black'],
};

const mockItems: ShoppingListItem[] = [
  {
    id: '1',
    name: 'Milk',
    normalizedName: 'milk',
    quantity: 1,
    unit: 'piece',
    category: 'Groceries & Food',
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    source: 'typed',
  },
];

const mockHistory: PurchaseHistory[] = [
  {
    id: 'h1',
    productName: 'Milk',
    quantity: 2,
    purchasedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'h2',
    productName: 'Milk',
    quantity: 1,
    purchasedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

describe('Suggestions', () => {
  describe('getHistoryBasedSuggestions', () => {
    it('suggests frequently purchased items', () => {
      const suggestions = getHistoryBasedSuggestions(mockHistory, [], 5);
      expect(suggestions.length).toBeGreaterThan(0);
      expect(suggestions[0].type).toBe('history');
    });

    it('does not suggest items already in list', () => {
      const suggestions = getHistoryBasedSuggestions(mockHistory, mockItems, 5);
      const milkSuggestion = suggestions.find(s => s.productName.toLowerCase().includes('milk'));
      expect(milkSuggestion).toBeUndefined();
    });
  });

  describe('getSeasonalSuggestions', () => {
    it('returns seasonal recommendations', () => {
      const suggestions = getSeasonalSuggestions([], 5);
      expect(Array.isArray(suggestions)).toBe(true);
      suggestions.forEach(s => {
        expect(s.type).toBe('seasonal');
        expect(s.reason).toBeDefined();
      });
    });
  });

  describe('getSubstituteSuggestions', () => {
    it('finds alternatives from natural product descriptions', () => {
      const suggestions = getSubstituteSuggestions('Nike shoes');
      expect(suggestions.length).toBeGreaterThan(0);
      expect(suggestions.every(suggestion => suggestion.type === 'substitute')).toBe(true);
    });
  });

  describe('getAllSuggestions', () => {
    it('combines different suggestion types', () => {
      const dismissedIds = new Set<string>();
      const suggestions = getAllSuggestions(mockHistory, [], mockPreferences, dismissedIds, 10);
      expect(suggestions.length).toBeGreaterThan(0);

      const types = new Set(suggestions.map(s => s.type));
      expect(types.size).toBeGreaterThan(1);
    });

    it('filters out dismissed suggestions', () => {
      const allSuggestions = getAllSuggestions(mockHistory, [], mockPreferences, new Set(), 10);
      if (allSuggestions.length > 0) {
        const dismissedIds = new Set([allSuggestions[0].id]);
        const filtered = getAllSuggestions(mockHistory, [], mockPreferences, dismissedIds, 10);
        expect(filtered.find(s => s.id === allSuggestions[0].id)).toBeUndefined();
      }
    });

    it('uses stable IDs so dismissed suggestions stay dismissed after refresh', () => {
      const first = getAllSuggestions(mockHistory, [], mockPreferences, new Set(), 10);
      const second = getAllSuggestions(mockHistory, [], mockPreferences, new Set(), 10);
      expect(second.map(suggestion => suggestion.id)).toEqual(first.map(suggestion => suggestion.id));
    });

    it('removes duplicate suggestions', () => {
      const suggestions = getAllSuggestions(mockHistory, [], mockPreferences, new Set(), 10);
      const ids = suggestions.map(s => s.productId || s.productName);
      const uniqueIds = new Set(ids);
      expect(ids.length).toBe(uniqueIds.size);
    });

    it('respects limit parameter', () => {
      const suggestions = getAllSuggestions(mockHistory, [], mockPreferences, new Set(), 3);
      expect(suggestions.length).toBeLessThanOrEqual(3);
    });
  });

  describe('Suggestion Structure', () => {
    it('each suggestion has required fields', () => {
      const suggestions = getAllSuggestions(mockHistory, [], mockPreferences, new Set(), 5);
      suggestions.forEach(s => {
        expect(s.id).toBeDefined();
        expect(s.type).toBeDefined();
        expect(s.productName).toBeDefined();
        expect(s.reason).toBeDefined();
        expect(s.dismissed).toBe(false);
        expect(s.createdAt).toBeDefined();
      });
    });
  });
});
