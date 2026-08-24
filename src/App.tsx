import React, { useEffect } from 'react';
import { ShoppingBag, Search, Sparkles, Clock, Settings } from 'lucide-react';
import { useUIStore, useShoppingListStore, useSettingsStore } from './store';
import { ToastContainer } from './components/Toast';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ItemEditDialog } from './components/ItemEditDialog';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { HomePage } from './pages/HomePage';
import { SearchPage } from './pages/SearchPage';
import { SuggestionsPage } from './pages/SuggestionsPage';
import { HistoryPage } from './pages/HistoryPage';
import { SettingsPage } from './pages/SettingsPage';
import { setSpeechEnabled } from './services/voiceRecognition';

const tabs = [
  { id: 'list' as const, label: 'My List', icon: ShoppingBag },
  { id: 'search' as const, label: 'Search', icon: Search },
  { id: 'suggestions' as const, label: 'Suggestions', icon: Sparkles },
  { id: 'history' as const, label: 'History', icon: Clock },
  { id: 'settings' as const, label: 'Settings', icon: Settings },
];

export default function App() {
  const { activeTab, setActiveTab } = useUIStore();
  const loadItems = useShoppingListStore(s => s.loadItems);
  const items = useShoppingListStore(s => s.items);
  const spokenConfirmations = useSettingsStore(s => s.spokenConfirmations);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  // Sync speech enabled state
  useEffect(() => {
    setSpeechEnabled(spokenConfirmations);
  }, [spokenConfirmations]);

  const activeItemCount = items.filter(i => !i.completed).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex h-14 max-w-lg items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500">
              <ShoppingBag className="h-4 w-4 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-gray-900">ShopVoice</h1>
              <p className="text-[10px] text-gray-400">Voice Shopping Assistant</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {activeItemCount > 0 && (
              <span className="rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-semibold text-primary-700">
                {activeItemCount} item{activeItemCount === 1 ? '' : 's'}
              </span>
            )}
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-700">
              Demo
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-lg px-4 py-4 pb-24">
        {activeTab === 'list' && <HomePage />}
        {activeTab === 'search' && <SearchPage />}
        {activeTab === 'suggestions' && <SuggestionsPage />}
        {activeTab === 'history' && <HistoryPage />}
        {activeTab === 'settings' && <SettingsPage />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-100 bg-white/90 backdrop-blur-lg">
        <div className="mx-auto flex max-w-lg items-center justify-around py-2">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors ${
                  isActive
                    ? 'text-primary-600'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
                aria-label={tab.label}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-primary-600' : ''}`} />
                <span className={`text-[10px] font-medium ${isActive ? 'text-primary-600' : ''}`}>
                  {tab.label}
                </span>
                {tab.id === 'list' && activeItemCount > 0 && (
                  <span className="absolute -top-0.5 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary-500 text-[8px] font-bold text-white">
                    {activeItemCount > 9 ? '9+' : activeItemCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modals & Overlays */}
      <ToastContainer />
      <ConfirmDialog />
      <ItemEditDialog />
      <ProductDetailsModal />
    </div>
  );
}
