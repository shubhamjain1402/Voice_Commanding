import React, { useState, useEffect } from 'react';
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react';
import { useSearchStore, useUIStore } from '../store';
import { ProductCard } from '../components/ProductCard';
import { EmptyState } from '../components/EmptyState';
import { ProductCategory } from '../types';
import { getAllCategories } from '../lib/categorization';

export function SearchPage() {
  const { query, setQuery, filters, setFilters, results, isLoading, search, resetFilters } = useSearchStore();
  const [showFilters, setShowFilters] = useState(false);
  const [localQuery, setLocalQuery] = useState(query);

  const [filterCategory, setFilterCategory] = useState<ProductCategory | ''>(filters.category || '');
  const [filterBrand, setFilterBrand] = useState(filters.brand || '');
  const [filterPriceMax, setFilterPriceMax] = useState(filters.priceMax?.toString() || '');
  const [filterPriceMin, setFilterPriceMin] = useState(filters.priceMin?.toString() || '');
  const [filterColor, setFilterColor] = useState(filters.color || '');
  const [filterSize, setFilterSize] = useState(filters.size || '');

  const categories = getAllCategories();

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    setQuery(localQuery);
    const newFilters: any = { query: localQuery };
    if (filterCategory) newFilters.category = filterCategory;
    if (filterBrand) newFilters.brand = filterBrand;
    if (filterPriceMax) newFilters.priceMax = parseFloat(filterPriceMax);
    if (filterPriceMin) newFilters.priceMin = parseFloat(filterPriceMin);
    if (filterColor) newFilters.color = filterColor;
    if (filterSize) newFilters.size = filterSize;
    setFilters(newFilters);
    setTimeout(() => search(), 0);
  };

  const handleClearFilters = () => {
    setFilterCategory('');
    setFilterBrand('');
    setFilterPriceMax('');
    setFilterPriceMin('');
    setFilterColor('');
    setFilterSize('');
    resetFilters();
    setLocalQuery('');
  };

  const hasActiveFilters = filterCategory || filterBrand || filterPriceMax || filterPriceMin || filterColor || filterSize;

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Search products... (e.g., Nike shoes, Samsung phone)"
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm text-gray-800 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            aria-label="Search products"
          />
        </div>
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors ${
            showFilters || hasActiveFilters
              ? 'border-primary-500 bg-primary-50 text-primary-600'
              : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
          }`}
          aria-label="Toggle filters"
        >
          <SlidersHorizontal className="h-5 w-5" />
        </button>
      </form>

      {/* Filters Panel */}
      {showFilters && (
        <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-900">Filters</h3>
            {hasActiveFilters && (
              <button onClick={handleClearFilters} className="text-xs text-primary-600 hover:text-primary-700">
                Clear all
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Category */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value as ProductCategory | '')}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Brand */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Brand</label>
              <input
                type="text"
                value={filterBrand}
                onChange={(e) => setFilterBrand(e.target.value)}
                placeholder="e.g. Samsung"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>

            {/* Price Min */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Min Price (₹)</label>
              <input
                type="number"
                value={filterPriceMin}
                onChange={(e) => setFilterPriceMin(e.target.value)}
                placeholder="0"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>

            {/* Price Max */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Max Price (₹)</label>
              <input
                type="number"
                value={filterPriceMax}
                onChange={(e) => setFilterPriceMax(e.target.value)}
                placeholder="Any"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>

            {/* Color */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Color</label>
              <input
                type="text"
                value={filterColor}
                onChange={(e) => setFilterColor(e.target.value)}
                placeholder="e.g. Black"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>

            {/* Size */}
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Size</label>
              <input
                type="text"
                value={filterSize}
                onChange={(e) => setFilterSize(e.target.value)}
                placeholder="e.g. M, 9"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            onClick={handleSearch}
            className="mt-3 w-full rounded-lg bg-primary-500 px-4 py-2 text-sm font-medium text-white hover:bg-primary-600"
          >
            Apply Filters
          </button>
        </div>
      )}

      {/* Results */}
      <div>
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
          </div>
        ) : results.length > 0 ? (
          <>
            <p className="mb-3 text-sm text-gray-500">{results.length} products found</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {results.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        ) : query ? (
          <EmptyState type="search" message={`No products found for "${query}". Try different keywords or adjust your filters.`} />
        ) : (
          <EmptyState type="search" title="Search for products" message="Type a product name, brand, or category to start searching." />
        )}
      </div>
    </div>
  );
}
