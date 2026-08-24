import React from 'react';
import { Plus, X, ArrowRight } from 'lucide-react';
import { Suggestion } from '../types';
import { useShoppingListStore, useUIStore } from '../store';
import { formatPrice } from '../services/productSearch';
import { categorizeItem } from '../lib/categorization';
import { useSuggestionsStore } from '../store';
import { useSettingsStore } from '../store';
import { productCatalog } from '../data/productCatalog';

interface Props {
  suggestion: Suggestion;
}

export function SuggestionCard({ suggestion }: Props) {
  const addItem = useShoppingListStore(s => s.addItem);
  const addToast = useUIStore(s => s.addToast);
  const dismissSuggestion = useSuggestionsStore(s => s.dismissSuggestion);
  const setShowProductDetails = useUIStore(s => s.setShowProductDetails);
  const currency = useSettingsStore(s => s.currency);

  const handleAdd = async () => {
    const category = suggestion.category || categorizeItem(suggestion.productName);
    await addItem({
      name: suggestion.productName,
      normalizedName: suggestion.productName.toLowerCase(),
      quantity: 1,
      unit: 'piece',
      category,
      completed: false,
      priceTarget: suggestion.price,
      source: 'recommendation',
      selectedProductId: suggestion.productId,
    });
    addToast(`Added ${suggestion.productName} to your list`, 'success');
  };

  const handleDismiss = () => {
    dismissSuggestion(suggestion.id);
  };

  const handleViewDetails = () => {
    if (suggestion.productId) {
      const product = productCatalog.find(product => product.id === suggestion.productId);
      if (product) {
        setShowProductDetails(product);
      }
    }
  };

  return (
    <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">
      <div className="flex items-start gap-3">
        <span className="text-2xl">{suggestion.icon || '💡'}</span>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-gray-900">{suggestion.productName}</h4>
          <p className="mt-0.5 text-xs text-gray-600">{suggestion.reason}</p>
          {suggestion.price && (
            <p className="mt-1 text-sm font-bold text-primary-600">{formatPrice(suggestion.price, suggestion.currency || currency)}</p>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={handleAdd}
          className="flex min-h-10 items-center gap-1.5 rounded-lg bg-primary-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-primary-600"
        >
          <Plus className="h-3.5 w-3.5" />
          Add to List
        </button>
        {suggestion.productId && (
          <button
            onClick={handleViewDetails}
            className="flex min-h-10 items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50"
          >
            View Details
            <ArrowRight className="h-3 w-3" />
          </button>
        )}
        <button
          onClick={handleDismiss}
          className="ml-auto flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-200 hover:text-gray-600"
          aria-label="Dismiss suggestion"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
