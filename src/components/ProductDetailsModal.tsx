import React from 'react';
import { X, Star, ShoppingCart, GitCompare, ExternalLink } from 'lucide-react';
import { useUIStore, useShoppingListStore } from '../store';
import { formatPrice } from '../services/productSearch';
import { getCategoryIcon, categorizeItem } from '../lib/categorization';
import { useSettingsStore } from '../store';

export function ProductDetailsModal() {
  const product = useUIStore(s => s.showProductDetails);
  const setShowProductDetails = useUIStore(s => s.setShowProductDetails);
  const addItem = useShoppingListStore(s => s.addItem);
  const addToast = useUIStore(s => s.addToast);
  const currency = useSettingsStore(s => s.currency);

  if (!product) return null;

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
    setShowProductDetails(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50" role="dialog" aria-modal="true" aria-labelledby="product-detail-title">
      <div className="w-full max-w-lg rounded-t-2xl sm:rounded-2xl bg-white shadow-xl max-h-[85vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white p-4">
          <h2 id="product-detail-title" className="text-lg font-semibold text-gray-900">Product Details</h2>
          <button
            onClick={() => setShowProductDetails(null)}
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100"
            aria-label="Close"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="p-4">
          {/* Product Image */}
          <div className="mb-4 flex h-48 items-center justify-center rounded-xl bg-gray-50">
            <span className="text-6xl">{getCategoryIcon(product.category)}</span>
          </div>

          {/* Brand & Category */}
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">{product.brand}</span>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">{product.subcategory}</span>
          </div>

          {/* Name */}
          <h3 className="mb-2 text-xl font-bold text-gray-900">{product.name}</h3>

          {/* Rating */}
          <div className="mb-4 flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map(star => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${star <= Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-gray-700">{product.rating}</span>
            <span className="text-sm text-gray-400">({product.reviewCount.toLocaleString()} reviews)</span>
          </div>

          {/* Price */}
          <div className="mb-4">
            <span className="text-2xl font-bold text-gray-900">{formatPrice(product.price, product.currency)}</span>
          </div>

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-4">
              <h4 className="mb-2 text-sm font-medium text-gray-700">Available Colors</h4>
              <div className="flex flex-wrap gap-2">
                {product.colors.map(color => (
                  <span key={color} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    {color}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.size && product.size.length > 0 && (
            <div className="mb-4">
              <h4 className="mb-2 text-sm font-medium text-gray-700">Available Sizes</h4>
              <div className="flex flex-wrap gap-2">
                {product.size.map(size => (
                  <span key={size} className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700">
                    {size}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Material */}
          {product.material && product.material.length > 0 && (
            <div className="mb-4">
              <h4 className="mb-2 text-sm font-medium text-gray-700">Material</h4>
              <p className="text-sm text-gray-600">{product.material.join(', ')}</p>
            </div>
          )}

          {/* Specifications */}
          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className="mb-4">
              <h4 className="mb-2 text-sm font-medium text-gray-700">Specifications</h4>
              <div className="rounded-lg bg-gray-50 p-3">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-1">
                    <span className="text-sm text-gray-600">{key}</span>
                    <span className="text-sm font-medium text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div className="mb-4">
              <h4 className="mb-2 text-sm font-medium text-gray-700">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {product.tags.map(tag => (
                  <span key={tag} className="rounded-full bg-primary-50 px-3 py-1 text-xs text-primary-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Availability */}
          <div className="mb-6">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
              product.availability ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
            }`}>
              <span className={`h-1.5 w-1.5 rounded-full ${product.availability ? 'bg-green-500' : 'bg-red-500'}`} />
              {product.availability ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleAddToList}
              disabled={!product.availability}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary-500 px-4 py-3 text-sm font-medium text-white hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to List
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
