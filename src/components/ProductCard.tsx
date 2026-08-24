import React from 'react';
import { Star, ShoppingCart, GitCompare, Eye, Heart } from 'lucide-react';
import { Product } from '../types';
import { useUIStore, useShoppingListStore, useSettingsStore } from '../store';
import { formatPrice } from '../services/productSearch';
import { getCategoryIcon } from '../lib/categorization';
import { categorizeItem } from '../lib/categorization';

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const addItem = useShoppingListStore(s => s.addItem);
  const addToast = useUIStore(s => s.addToast);
  const setShowProductDetails = useUIStore(s => s.setShowProductDetails);
  const toggleCompareItem = useUIStore(s => s.toggleCompareItem);
  const compareItems = useUIStore(s => s.compareItems);
  const currency = useSettingsStore(s => s.currency);

  const isInCompare = compareItems.some(i => i.productId === product.id);

  const handleAddToList = async () => {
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
    <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
      {/* Product Image Placeholder */}
      <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-gray-50">
        <span className="text-4xl">{getCategoryIcon(product.category)}</span>
      </div>

      {/* Category & Brand */}
      <div className="mb-1 flex items-center gap-2">
        <span className="text-xs font-medium text-primary-600">{product.brand}</span>
        <span className="text-xs text-gray-400">•</span>
        <span className="text-xs text-gray-500">{product.subcategory}</span>
      </div>

      {/* Product Name */}
      <h3 className="mb-1 text-sm font-semibold text-gray-900 line-clamp-2">{product.name}</h3>

      {/* Rating */}
      <div className="mb-2 flex items-center gap-1">
        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
        <span className="text-xs font-medium text-gray-700">{product.rating}</span>
        <span className="text-xs text-gray-400">({product.reviewCount.toLocaleString()})</span>
      </div>

      {/* Price */}
      <div className="mb-3">
        <span className="text-lg font-bold text-gray-900">{formatPrice(product.price, product.currency)}</span>
      </div>

      {/* Colors */}
      {product.colors && product.colors.length > 0 && (
        <div className="mb-3 flex items-center gap-1">
          <span className="text-xs text-gray-500">Colors:</span>
          <div className="flex gap-1">
            {product.colors.slice(0, 4).map(color => (
              <span key={color} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                {color}
              </span>
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-gray-400">+{product.colors.length - 4}</span>
            )}
          </div>
        </div>
      )}

      {/* Tags */}
      {product.tags && product.tags.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-1">
          {product.tags.slice(0, 3).map(tag => (
            <span key={tag} className="rounded-full bg-primary-50 px-2 py-0.5 text-xs text-primary-700">
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleAddToList}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary-500 px-3 py-2 text-xs font-medium text-white hover:bg-primary-600 transition-colors"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          Add to List
        </button>
        <button
          onClick={() => toggleCompareItem(product.id)}
          className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
            isInCompare
              ? 'border-primary-500 bg-primary-50 text-primary-600'
              : 'border-gray-200 text-gray-500 hover:bg-gray-50'
          }`}
          aria-label={isInCompare ? 'Remove from comparison' : 'Add to comparison'}
          title={isInCompare ? 'Remove from comparison' : 'Add to comparison'}
        >
          <GitCompare className="h-4 w-4" />
        </button>
        <button
          onClick={() => setShowProductDetails(product)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50"
          aria-label="View details"
          title="View details"
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
