import React, { useEffect } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';
import { useSuggestionsStore } from '../store';
import { SuggestionCard } from '../components/SuggestionCard';
import { EmptyState } from '../components/EmptyState';

export function SuggestionsPage() {
  const { suggestions, isLoading, loadSuggestions } = useSuggestionsStore();

  useEffect(() => {
    if (suggestions.length === 0) loadSuggestions();
  }, [loadSuggestions, suggestions.length]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-500" />
          <h2 className="text-lg font-semibold text-gray-900">Suggestions</h2>
        </div>
        <button
          onClick={loadSuggestions}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-500 hover:bg-gray-100"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
        </div>
      ) : suggestions.length > 0 ? (
        <div className="space-y-3">
          {suggestions.map(suggestion => (
            <SuggestionCard key={suggestion.id} suggestion={suggestion} />
          ))}
        </div>
      ) : (
        <EmptyState
          type="suggestions"
          title="No suggestions right now"
          message="Add items to your shopping list and make purchases to get personalized recommendations."
        />
      )}
    </div>
  );
}
