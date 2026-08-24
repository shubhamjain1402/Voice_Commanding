import React from 'react';
import { VoiceCommandCard } from '../components/VoiceCommandCard';
import { ShoppingList } from '../components/ShoppingList';
import { CompareProductsView } from '../components/CompareProductsView';
import { useUIStore } from '../store';

export function HomePage() {
  const compareItems = useUIStore(s => s.compareItems);

  return (
    <div className="space-y-4">
      <VoiceCommandCard />
      {compareItems.length > 0 && <CompareProductsView />}
      <ShoppingList />
    </div>
  );
}
