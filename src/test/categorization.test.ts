import { describe, it, expect } from 'vitest';
import { categorizeItem, getAllCategories, getCategoryIcon } from '../lib/categorization';

describe('Categorization', () => {
  describe('categorizeItem', () => {
    it('categorizes groceries', () => {
      expect(categorizeItem('milk')).toBe('Groceries & Food');
      expect(categorizeItem('bread')).toBe('Groceries & Food');
      expect(categorizeItem('rice')).toBe('Groceries & Food');
      expect(categorizeItem('coffee')).toBe('Groceries & Food');
      expect(categorizeItem('organic coffee')).toBe('Groceries & Food');
    });

    it('categorizes clothing', () => {
      expect(categorizeItem('running shoes')).toBe('Clothing & Fashion');
      expect(categorizeItem('black t-shirt')).toBe('Clothing & Fashion');
      expect(categorizeItem('blue jeans')).toBe('Clothing & Fashion');
      expect(categorizeItem('leather jacket')).toBe('Clothing & Fashion');
    });

    it('categorizes electronics', () => {
      expect(categorizeItem('samsung phone')).toBe('Electronics');
      expect(categorizeItem('laptop')).toBe('Electronics');
      expect(categorizeItem('headphones')).toBe('Electronics');
      expect(categorizeItem('wireless charger')).toBe('Electronics');
    });

    it('categorizes home items', () => {
      expect(categorizeItem('cookware')).toBe('Home & Kitchen');
      expect(categorizeItem('vacuum cleaner')).toBe('Home & Kitchen');
      expect(categorizeItem('pillow')).toBe('Home & Kitchen');
    });

    it('categorizes beauty products', () => {
      expect(categorizeItem('face serum')).toBe('Beauty & Personal Care');
      expect(categorizeItem('sunscreen')).toBe('Beauty & Personal Care');
      expect(categorizeItem('moisturizer')).toBe('Beauty & Personal Care');
    });

    it('categorizes health products', () => {
      expect(categorizeItem('protein powder')).toBe('Health & Wellness');
      expect(categorizeItem('vitamins')).toBe('Health & Wellness');
    });

    it('categorizes books', () => {
      expect(categorizeItem('notebook')).toBe('Books & Stationery');
      expect(categorizeItem('pen')).toBe('Books & Stationery');
    });

    it('categorizes sports items', () => {
      expect(categorizeItem('yoga mat')).toBe('Sports & Outdoors');
      expect(categorizeItem('dumbbell')).toBe('Sports & Outdoors');
      expect(categorizeItem('cricket bat')).toBe('Sports & Outdoors');
    });

    it('categorizes pet supplies', () => {
      expect(categorizeItem('dog food')).toBe('Pet Supplies');
      expect(categorizeItem('cat litter')).toBe('Pet Supplies');
    });

    it('categorizes gifts', () => {
      expect(categorizeItem('birthday gift')).toBe('Gifts');
      expect(categorizeItem('photo frame')).toBe('Gifts');
    });

    it('returns Other for unknown items', () => {
      expect(categorizeItem('random thing')).toBe('Other');
      expect(categorizeItem('')).toBe('Other');
    });
  });

  describe('getAllCategories', () => {
    it('returns all categories', () => {
      const categories = getAllCategories();
      expect(categories.length).toBeGreaterThanOrEqual(13);
      expect(categories).toContain('Groceries & Food');
      expect(categories).toContain('Electronics');
      expect(categories).toContain('Other');
    });
  });

  describe('getCategoryIcon', () => {
    it('returns emoji for each category', () => {
      expect(getCategoryIcon('Groceries & Food')).toBe('🛒');
      expect(getCategoryIcon('Electronics')).toBe('📱');
      expect(getCategoryIcon('Clothing & Fashion')).toBe('👕');
      expect(getCategoryIcon('Other')).toBe('📦');
    });
  });
});
