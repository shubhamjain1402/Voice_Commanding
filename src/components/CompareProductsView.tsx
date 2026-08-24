import React from 'react';
import { X, Star, ShoppingCart } from 'lucide-react';
import { useUIStore, useShoppingListStore } from '../store';
import { productCatalog } from '../data/productCatalog';
import { formatPrice } from '../services/productSearch';
import { getCategoryIcon, categorizeItem } from '../lib/categorization';
import { useSettingsStore } from '../store';

export function CompareProductsView() {
  const compareItems = useUIStore(s => s.compareItems);
  const clearCompare = useUIStore(s => s.clearCompare);
  const toggleCompareItem = useUIStore(s => s.toggleCompareItem);
  const addItem = useShoppingListStore(s => s.addItem);
  const addToast = useUIStore(s => s.addToast);
  const currency = useSettingsStore(s => s.currency);

  if (compareItems.length === 0) return null;

  const products = compareItems
    .map(ci => productCatalog.find(p => p.id === ci.productId))
    .filter(Boolean);

  if (products.length === 0) return null;

  // Get all unique specification keys
  const allSpecKeys = new Set<string>();
  products.forEach(p => {
    if (p?.specifications) {
      Object.keys(p.specifications).forEach(k => allSpecKeys.add(k));
    }
  });

  const handleAddToList = async (product: any) => {
    const category = categorizeItem(product.name);
    await addItem({
      name: product.name,
      normalizedName: product.name.toLowerCase(),
      quantity: 1,
      unit: 'piece',
      category,
      completed: false,
      brand: product.brand,
      priceTarget: product.price,
      source: 'search',
      selectedProductId: product.id,
    });
    addToast(`Added ${product.name} to your list`, 'success');
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-md">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">Compare Products ({products.length}/3)</h3>
        <button
          onClick={clearCompare}
          className="text-xs text-gray-500 hover:text-red-600"
        >
          Clear all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="pb-2 text-left text-xs font-medium text-gray-500">Feature</th>
              {products.map(p => p && (
                <th key={p.id} className="pb-2 text-center">
                  <div className="relative">
                    <button
                      onClick={() => toggleCompareItem(p.id)}
                      className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-red-100 hover:text-red-600"
                      aria-label={`Remove ${p.name} from comparison`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                    <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-lg bg-gray-50">
                      <span className="text-2xl">{getCategoryIcon(p.category)}</span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-gray-900 line-clamp-2">{p.name}</p>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <td className="py-2 text-xs text-gray-500">Price</td>
              {products.map(p => p && (
                <td key={p.id} className="py-2 text-center text-sm font-bold text-primary-600">
                  {formatPrice(p.price, p.currency)}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2 text-xs text-gray-500">Brand</td>
              {products.map(p => p && (
                <td key={p.id} className="py-2 text-center text-xs text-gray-700">{p.brand}</td>
              ))}
            </tr>
            <tr>
              <td className="py-2 text-xs text-gray-500">Rating</td>
              {products.map(p => p && (
                <td key={p.id} className="py-2 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-medium">{p.rating}</span>
                  </div>
                </td>
              ))}
            </tr>
            {products[0]?.colors && (
              <tr>
                <td className="py-2 text-xs text-gray-500">Colors</td>
                {products.map(p => p && (
                  <td key={p.id} className="py-2 text-center text-xs text-gray-700">
                    {p.colors?.join(', ') || '-'}
                  </td>
                ))}
              </tr>
            )}
            {Array.from(allSpecKeys).map(key => (
              <tr key={key}>
                <td className="py-2 text-xs text-gray-500">{key}</td>
                {products.map(p => p && (
                  <td key={p.id} className="py-2 text-center text-xs text-gray-700">
                    {p.specifications?.[key] || '-'}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="py-2"></td>
              {products.map(p => p && (
                <td key={p.id} className="py-2 text-center">
                  <button
                    onClick={() => handleAddToList(p)}
                    className="inline-flex items-center gap-1 rounded-lg bg-primary-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-600"
                  >
                    <ShoppingCart className="h-3 w-3" />
                    Add
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
