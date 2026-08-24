import React from 'react';
import { Clock, ShoppingBag, Calendar } from 'lucide-react';
import { useShoppingListStore } from '../store';
import { EmptyState } from '../components/EmptyState';
import { formatPrice } from '../services/productSearch';
import { useSettingsStore } from '../store';
import { getCategoryIcon } from '../lib/categorization';

export function HistoryPage() {
  const purchaseHistory = useShoppingListStore(s => s.purchaseHistory);
  const currency = useSettingsStore(s => s.currency);

  // Group by date
  const groupedByDate = purchaseHistory.reduce((acc, entry) => {
    const date = new Date(entry.purchasedAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    if (!acc[date]) acc[date] = [];
    acc[date].push(entry);
    return acc;
  }, {} as Record<string, typeof purchaseHistory>);

  const dates = Object.keys(groupedByDate).sort((a, b) =>
    new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Clock className="h-5 w-5 text-primary-500" />
        <h2 className="text-lg font-semibold text-gray-900">Purchase History</h2>
      </div>

      {/* Content */}
      {purchaseHistory.length === 0 ? (
        <EmptyState
          type="history"
          title="No purchase history yet"
          message="Mark items as purchased to build your history. This helps us provide better recommendations."
        />
      ) : (
        <div className="space-y-6">
          {dates.map(date => (
            <div key={date}>
              <div className="mb-2 flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <h3 className="text-sm font-medium text-gray-600">{date}</h3>
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
                  {groupedByDate[date].length} items
                </span>
              </div>
              <div className="space-y-2">
                {groupedByDate[date].map(entry => (
                  <div
                    key={entry.id}
                    className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3"
                  >
                    <span className="text-xl">
                      {entry.category ? getCategoryIcon(entry.category) : '🛒'}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-gray-900 truncate">{entry.productName}</h4>
                      <p className="text-xs text-gray-500">
                        Qty: {entry.quantity}
                        {entry.price && ` • ${formatPrice(entry.price, currency)}`}
                      </p>
                    </div>
                    <span className="text-xs text-gray-400">
                      {new Date(entry.purchasedAt).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
