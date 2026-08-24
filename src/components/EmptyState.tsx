import React from 'react';
import { ShoppingBag, Search, Clock, Sparkles, Package } from 'lucide-react';

interface EmptyStateProps {
  type: 'list' | 'search' | 'history' | 'suggestions' | 'general';
  title?: string;
  message?: string;
  action?: React.ReactNode;
}

const icons = {
  list: ShoppingBag,
  search: Search,
  history: Clock,
  suggestions: Sparkles,
  general: Package,
};

const defaults = {
  list: {
    title: 'Your shopping list is empty',
    message: 'Add items by speaking or typing a command. Try "Add milk and bread to my list".',
  },
  search: {
    title: 'No products found',
    message: 'Try different keywords or adjust your filters.',
  },
  history: {
    title: 'No purchase history yet',
    message: 'Mark items as purchased to build your history.',
  },
  suggestions: {
    title: 'No suggestions right now',
    message: 'Start shopping to get personalized recommendations.',
  },
  general: {
    title: 'Nothing here yet',
    message: 'Check back later or try something different.',
  },
};

export function EmptyState({ type, title, message, action }: EmptyStateProps) {
  const Icon = icons[type];
  const defaultContent = defaults[type];

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
        <Icon className="h-8 w-8 text-gray-400" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-gray-900">
        {title || defaultContent.title}
      </h3>
      <p className="mb-6 max-w-sm text-sm text-gray-500">
        {message || defaultContent.message}
      </p>
      {action}
    </div>
  );
}
