import { describe, it, expect } from 'vitest';
import { searchProducts, getProductById, getProductsByCategory, formatPrice, toCatalogPrice } from '../services/productSearch';
import { productCatalog } from '../data/productCatalog';

describe('Product Search', () => {
  describe('searchProducts', () => {
    it('returns all products with empty filters', () => {
      const results = searchProducts({});
      expect(results.length).toBe(productCatalog.length);
    });

    it('filters by text query', () => {
      const results = searchProducts({ query: 'samsung' });
      expect(results.length).toBeGreaterThan(0);
      results.forEach(p => {
        const searchable = `${p.name} ${p.brand} ${p.category}`.toLowerCase();
        expect(searchable).toContain('samsung');
      });
    });

    it('requires every meaningful query word to match', () => {
      const results = searchProducts({ query: 'Samsung phone' });
      expect(results.length).toBeGreaterThan(0);
      expect(results.every(product => product.brand === 'Samsung')).toBe(true);
    });

    it('filters by category', () => {
      const results = searchProducts({ category: 'Electronics' });
      expect(results.length).toBeGreaterThan(0);
      results.forEach(p => expect(p.category).toBe('Electronics'));
    });

    it('filters by brand', () => {
      const results = searchProducts({ brand: 'Nike' });
      expect(results.length).toBeGreaterThan(0);
      results.forEach(p => expect(p.brand.toLowerCase()).toContain('nike'));
    });

    it('filters by price range', () => {
      const results = searchProducts({ priceMin: 1000, priceMax: 5000 });
      expect(results.length).toBeGreaterThan(0);
      results.forEach(p => {
        expect(p.price).toBeGreaterThanOrEqual(1000);
        expect(p.price).toBeLessThanOrEqual(5000);
      });
    });

    it('supports the brief toothpaste-under-five-dollars scenario', () => {
      const results = searchProducts({ query: 'toothpaste', priceMax: toCatalogPrice(5, 'USD') });
      expect(results.map(product => product.name)).toContain('Herbal Fresh Toothpaste');
      expect(results.every(product => product.price <= 415)).toBe(true);
    });

    it('filters by color', () => {
      const results = searchProducts({ color: 'black' });
      expect(results.length).toBeGreaterThan(0);
      results.forEach(p => {
        const hasBlack = p.colors?.some(c => c.toLowerCase().includes('black'));
        expect(hasBlack).toBe(true);
      });
    });

    it('filters by rating', () => {
      const results = searchProducts({ rating: 4.5 });
      expect(results.length).toBeGreaterThan(0);
      results.forEach(p => expect(p.rating).toBeGreaterThanOrEqual(4.5));
    });

    it('combines multiple filters', () => {
      const results = searchProducts({
        category: 'Electronics',
        priceMax: 150000,
        brand: 'Samsung',
      });
      expect(results.length).toBeGreaterThan(0);
      results.forEach(p => {
        expect(p.category).toBe('Electronics');
        expect(p.price).toBeLessThanOrEqual(150000);
        expect(p.brand.toLowerCase()).toContain('samsung');
      });
    });

    it('sorts by price ascending', () => {
      const results = searchProducts({ sortBy: 'price', sortOrder: 'asc' });
      for (let i = 1; i < results.length; i++) {
        expect(results[i].price).toBeGreaterThanOrEqual(results[i - 1].price);
      }
    });

    it('sorts by rating descending', () => {
      const results = searchProducts({ sortBy: 'rating', sortOrder: 'desc' });
      for (let i = 1; i < results.length; i++) {
        expect(results[i].rating).toBeLessThanOrEqual(results[i - 1].rating);
      }
    });

    it('returns empty array for non-matching query', () => {
      const results = searchProducts({ query: 'xyznonexistent123' });
      expect(results.length).toBe(0);
    });
  });

  describe('getProductById', () => {
    it('returns product by ID', () => {
      const product = getProductById('elec-001');
      expect(product).toBeDefined();
      expect(product?.name).toBe('Galaxy S24 Ultra');
    });

    it('returns undefined for non-existent ID', () => {
      const product = getProductById('non-existent');
      expect(product).toBeUndefined();
    });
  });

  describe('getProductsByCategory', () => {
    it('returns products in category', () => {
      const products = getProductsByCategory('Electronics');
      expect(products.length).toBeGreaterThan(0);
      products.forEach(p => expect(p.category).toBe('Electronics'));
    });
  });

  describe('formatPrice', () => {
    it('formats INR price', () => {
      expect(formatPrice(1000, 'INR')).toBe('₹1,000');
    });

    it('formats USD price', () => {
      expect(formatPrice(50, 'USD')).toBe('$50');
    });

    it('formats EUR price', () => {
      expect(formatPrice(25, 'EUR')).toBe('€25');
    });
  });

  describe('catalog currency conversion', () => {
    it('converts spoken foreign-currency limits to the INR demo catalog', () => {
      expect(toCatalogPrice(5, 'USD')).toBe(415);
      expect(toCatalogPrice(10, 'EUR')).toBe(900);
      expect(toCatalogPrice(500, 'INR')).toBe(500);
    });
  });

  describe('Product Catalog', () => {
    it('has at least 60 products', () => {
      expect(productCatalog.length).toBeGreaterThanOrEqual(60);
    });

    it('covers all major categories', () => {
      const categories = new Set(productCatalog.map(p => p.category));
      expect(categories.has('Groceries & Food')).toBe(true);
      expect(categories.has('Electronics')).toBe(true);
      expect(categories.has('Clothing & Fashion')).toBe(true);
      expect(categories.has('Home & Kitchen')).toBe(true);
      expect(categories.has('Beauty & Personal Care')).toBe(true);
      expect(categories.has('Sports & Outdoors')).toBe(true);
    });

    it('all products have required fields', () => {
      productCatalog.forEach(p => {
        expect(p.id).toBeDefined();
        expect(p.name).toBeDefined();
        expect(p.brand).toBeDefined();
        expect(p.category).toBeDefined();
        expect(p.price).toBeGreaterThan(0);
        expect(p.currency).toBeDefined();
      });
    });
  });
});
