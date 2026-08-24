import React from 'react';
import { Check, Trash2, Edit2 } from 'lucide-react';
import { ShoppingListItem as ItemType } from '../types';
import { useShoppingListStore, useUIStore, useSettingsStore } from '../store';
import { formatPrice } from '../services/productSearch';

interface Props {
  item: ItemType;
}

export function ShoppingListItemComponent({ item }: Props) {
  const updateQuantity = useShoppingListStore(s => s.updateQuantity);
  const removeItem = useShoppingListStore(s => s.removeItem);
  const markPurchased = useShoppingListStore(s => s.markPurchased);
  const restoreItem = useShoppingListStore(s => s.restoreItem);
  const setEditingItem = useUIStore(s => s.setEditingItem);
  const addToast = useUIStore(s => s.addToast);
  const showConfirm = useUIStore(s => s.showConfirm);
  const currency = useSettingsStore(s => s.currency);

  const handleDelete = () => {
    showConfirm(async () => {
      await removeItem(item.id);
      addToast(`Removed ${item.name} from your list`, 'success');
    });
  };

  return (
    <div
      className={`group flex flex-wrap items-center gap-3 rounded-xl border p-3 transition-all sm:flex-nowrap ${
        item.completed
          ? 'border-green-200 bg-green-50 opacity-75'
          : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
      }`}
    >
      {/* Purchase toggle */}
      <button
        onClick={() => item.completed ? restoreItem(item.id) : markPurchased(item.id)}
        className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all ${
          item.completed
            ? 'border-green-500 bg-green-500 text-white'
            : 'border-gray-300 hover:border-green-500 hover:bg-green-50'
        }`}
        aria-label={item.completed ? `Mark ${item.name} as not purchased` : `Mark ${item.name} as purchased`}
      >
        {item.completed && <Check className="h-4 w-4" />}
      </button>

      {/* Item info */}
      <div className="min-w-0 flex-1 basis-[calc(100%-3.5rem)] sm:basis-auto">
        <div className="flex items-center gap-2">
          <h4 className={`text-sm font-medium truncate ${item.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
            {item.name}
          </h4>
          {item.brand && (
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
              {item.brand}
            </span>
          )}
        </div>
        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <span>Qty: {item.quantity} {item.unit}</span>
          {item.color && <span className="text-gray-400">•</span>}
          {item.color && <span>Color: {item.color}</span>}
          {item.size && <span className="text-gray-400">•</span>}
          {item.size && <span>Size: {item.size}</span>}
          {item.priceTarget && (
            <>
              <span className="text-gray-400">•</span>
              <span className="text-primary-600 font-medium">{formatPrice(item.priceTarget, currency)}</span>
            </>
          )}
        </div>
      </div>

      {/* Quantity controls */}
      <div className="ml-14 flex items-center gap-1 sm:ml-0">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          disabled={item.quantity <= 1}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="w-8 text-center text-sm font-medium text-gray-700">{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      {/* Actions */}
      <div className="ml-auto flex items-center gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
        <button
          onClick={() => setEditingItem(item)}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          aria-label={`Edit ${item.name}`}
        >
          <Edit2 className="h-4 w-4" />
        </button>
        <button
          onClick={handleDelete}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-400 hover:bg-red-50 hover:text-red-600"
          aria-label={`Delete ${item.name}`}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
