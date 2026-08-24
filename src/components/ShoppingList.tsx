import React, { useEffect, useMemo } from 'react';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { useShoppingListStore, useUIStore } from '../store';
import { ShoppingListItemComponent } from './ShoppingListItem';
import { EmptyState } from './EmptyState';
import { ProductCategory } from '../types';
import { getCategoryIcon } from '../lib/categorization';

export function ShoppingList() {
  const items = useShoppingListStore(s => s.items);
  const loadItems = useShoppingListStore(s => s.loadItems);
  const isLoading = useShoppingListStore(s => s.isLoading);
  const clearPurchased = useShoppingListStore(s => s.clearPurchased);
  const showConfirm = useUIStore(s => s.showConfirm);
  const addToast = useUIStore(s => s.addToast);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  // Group items by category
  const grouped = useMemo(() => {
    const activeItems = items.filter(i => !i.completed);
    const purchasedItems = items.filter(i => i.completed);

    const groups = new Map<ProductCategory, typeof items>();

    for (const item of activeItems) {
      const cat = item.category;
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat)!.push(item);
    }

    return { groups, activeCount: activeItems.length, purchasedCount: purchasedItems.length };
  }, [items]);

  const handleClearPurchased = () => {
    showConfirm(async () => {
      await clearPurchased();
      addToast('Cleared all purchased items', 'success');
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  if (items.length === 0) {
    return <EmptyState type="list" />;
  }

  return (
    <div className="space-y-4">
      {/* Header stats */}
      <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-primary-500" />
          <span className="text-sm font-medium text-gray-700">
            {grouped.activeCount} item{grouped.activeCount !== 1 ? 's' : ''} remaining
          </span>
        </div>
        {grouped.purchasedCount > 0 && (
          <button
            onClick={handleClearPurchased}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-500 hover:bg-gray-200 hover:text-red-600 transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear {grouped.purchasedCount} purchased
          </button>
        )}
      </div>

      {/* Grouped items */}
      {Array.from(grouped.groups.entries()).map(([category, catItems]) => (
        <div key={category}>
          <div className="mb-2 flex items-center gap-2 px-1">
            <span className="text-lg">{getCategoryIcon(category)}</span>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              {category}
            </h3>
            <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
              {catItems.length}
            </span>
          </div>
          <div className="space-y-2">
            {catItems.map(item => (
              <ShoppingListItemComponent key={item.id} item={item} />
            ))}
          </div>
        </div>
      ))}

      {/* Purchased items */}
      {items.filter(i => i.completed).length > 0 && (
        <div>
          <div className="mb-2 flex items-center gap-2 px-1">
            <span className="text-lg">✅</span>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Purchased
            </h3>
          </div>
          <div className="space-y-2">
            {items.filter(i => i.completed).map(item => (
              <ShoppingListItemComponent key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
