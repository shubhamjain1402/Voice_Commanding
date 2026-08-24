import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  ShoppingListItem,
  Product,
  SearchFilters,
  Suggestion,
  PurchaseHistory,
  UserPreferences,
  Toast,
  VoiceState,
  ProductCategory,
  ComparisonItem,
  UndoEntry,
} from '../types';
import { createStorageRepository } from '../services/storage/StorageRepository';
import { productCatalog } from '../data/productCatalog';
import { getAllSuggestions, getSubstituteSuggestions } from '../services/suggestions';

const storage = createStorageRepository();

function normalizeLookupName(value: string): string {
  return value
    .toLowerCase()
    .replace(/\b(?:the|my|item|quantity|qty|amount|size|color|colour|brand)\b/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// ============================================================
// Shopping List Store
// ============================================================
interface ShoppingListState {
  items: ShoppingListItem[];
  purchaseHistory: PurchaseHistory[];
  undoStack: UndoEntry[];
  isLoading: boolean;

  loadItems: () => Promise<void>;
  addItem: (item: Omit<ShoppingListItem, 'id' | 'createdAt' | 'updatedAt'>) => Promise<string>;
  updateItem: (id: string, updates: Partial<ShoppingListItem>) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  markPurchased: (id: string) => Promise<void>;
  restoreItem: (id: string) => Promise<void>;
  clearPurchased: () => Promise<void>;
  undoLastAction: () => Promise<void>;
  updateQuantity: (id: string, quantity: number) => Promise<void>;
  getItemByName: (name: string) => ShoppingListItem | undefined;
}

export const useShoppingListStore = create<ShoppingListState>((set, get) => ({
  items: [],
  purchaseHistory: [],
  undoStack: [],
  isLoading: true,

  loadItems: async () => {
    const items = await storage.getShoppingItems();
    const history = await storage.getPurchaseHistory();
    const undoStack = await storage.getUndoStack();
    set({ items, purchaseHistory: history, undoStack, isLoading: false });
  },

  addItem: async (itemData) => {
    const id = `item-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    const now = new Date().toISOString();
    const item: ShoppingListItem = {
      ...itemData,
      id,
      createdAt: now,
      updatedAt: now,
    };

    const items = [...get().items, item];
    await storage.saveShoppingItems(items);

    // Push to undo stack
    await storage.pushUndoStack({ type: 'add', item });
    const undoStack = await storage.getUndoStack();

    set({ items, undoStack });
    return id;
  },

  updateItem: async (id, updates) => {
    const items = get().items.map(item =>
      item.id === id ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item
    );
    await storage.saveShoppingItems(items);
    set({ items });
  },

  removeItem: async (id) => {
    const item = get().items.find(i => i.id === id);
    const items = get().items.filter(i => i.id !== id);
    await storage.saveShoppingItems(items);

    if (item) {
      await storage.pushUndoStack({ type: 'remove', item });
      const undoStack = await storage.getUndoStack();
      set({ items, undoStack });
    } else {
      set({ items });
    }
  },

  markPurchased: async (id) => {
    const item = get().items.find(i => i.id === id);
    if (!item) return;

    const items = get().items.map(i =>
      i.id === id ? { ...i, completed: true, updatedAt: new Date().toISOString() } : i
    );
    await storage.saveShoppingItems(items);

    // Add to purchase history
    const historyEntry: PurchaseHistory = {
      id: `hist-${Date.now()}`,
      productId: item.selectedProductId,
      productName: item.name,
      quantity: item.quantity,
      purchasedAt: new Date().toISOString(),
      category: item.category,
    };
    const history = [...get().purchaseHistory, historyEntry];
    await storage.addPurchaseHistory(historyEntry);

    set({ items, purchaseHistory: history });
  },

  restoreItem: async (id) => {
    const items = get().items.map(i =>
      i.id === id ? { ...i, completed: false, updatedAt: new Date().toISOString() } : i
    );
    await storage.saveShoppingItems(items);
    set({ items });
  },

  clearPurchased: async () => {
    const purchasedItems = get().items.filter(i => i.completed);
    const items = get().items.filter(i => !i.completed);
    await storage.saveShoppingItems(items);

    if (purchasedItems.length > 0) {
      await storage.pushUndoStack({ type: 'clear', items: purchasedItems });
      const undoStack = await storage.getUndoStack();
      set({ items, undoStack });
    } else {
      set({ items });
    }
  },

  undoLastAction: async () => {
    const entry = await storage.popUndoStack();
    if (!entry) return;

    const undoStack = await storage.getUndoStack();

    switch (entry.type) {
      case 'add': {
        const items = get().items.filter(i => i.id !== entry.item.id);
        await storage.saveShoppingItems(items);
        set({ items, undoStack });
        break;
      }
      case 'remove': {
        const items = [...get().items, entry.item];
        await storage.saveShoppingItems(items);
        set({ items, undoStack });
        break;
      }
      case 'clear': {
        const items = [...get().items, ...entry.items];
        await storage.saveShoppingItems(items);
        set({ items, undoStack });
        break;
      }
      default:
        set({ undoStack });
    }
  },

  updateQuantity: async (id, quantity) => {
    await get().updateItem(id, { quantity: Math.max(1, quantity) });
  },

  getItemByName: (name) => {
    const target = normalizeLookupName(name);
    if (!target) return undefined;

    const items = get().items;
    const exact = items.find(item => normalizeLookupName(item.normalizedName) === target);
    if (exact) return exact;

    const matches = items.filter(item => {
      const itemName = normalizeLookupName(item.normalizedName);
      return itemName.includes(target) || target.includes(itemName);
    });

    // Avoid silently modifying the wrong item when a partial phrase is ambiguous.
    return matches.length === 1 ? matches[0] : undefined;
  },
}));

// ============================================================
// Voice Store
// ============================================================
interface VoiceStoreState extends VoiceState {
  setListening: (listening: boolean) => void;
  setTranscript: (transcript: string) => void;
  setInterimTranscript: (transcript: string) => void;
  setError: (error: string | null) => void;
  setSupported: (supported: boolean) => void;
  setPermissionDenied: (denied: boolean) => void;
  reset: () => void;
}

export const useVoiceStore = create<VoiceStoreState>((set) => ({
  isListening: false,
  transcript: '',
  interimTranscript: '',
  isSupported: false,
  error: null,
  permissionDenied: false,

  setListening: (listening) => set({ isListening: listening }),
  setTranscript: (transcript) => set({ transcript, interimTranscript: '' }),
  setInterimTranscript: (transcript) => set({ interimTranscript: transcript }),
  setError: (error) => set({ error }),
  setSupported: (supported) => set({ isSupported: supported }),
  setPermissionDenied: (denied) => set({ permissionDenied: denied }),
  reset: () => set({
    isListening: false,
    transcript: '',
    interimTranscript: '',
    error: null,
  }),
}));

// ============================================================
// UI Store
// ============================================================
interface UIState {
  activeTab: 'list' | 'search' | 'suggestions' | 'history' | 'settings';
  editingItem: ShoppingListItem | null;
  showItemEditDialog: boolean;
  showConfirmDialog: boolean;
  confirmDialogAction: (() => void) | null;
  showProductDetails: Product | null;
  compareItems: ComparisonItem[];
  toasts: Toast[];

  setActiveTab: (tab: UIState['activeTab']) => void;
  setEditingItem: (item: ShoppingListItem | null) => void;
  setShowItemEditDialog: (show: boolean) => void;
  showConfirm: (action: () => void) => void;
  hideConfirm: () => void;
  setShowProductDetails: (product: Product | null) => void;
  toggleCompareItem: (productId: string) => void;
  clearCompare: () => void;
  addToast: (message: string, type: Toast['type'], duration?: number) => void;
  removeToast: (id: string) => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  activeTab: 'list',
  editingItem: null,
  showItemEditDialog: false,
  showConfirmDialog: false,
  confirmDialogAction: null,
  showProductDetails: null,
  compareItems: [],
  toasts: [],

  setActiveTab: (tab) => set({ activeTab: tab }),
  setEditingItem: (item) => set({ editingItem: item, showItemEditDialog: !!item }),
  setShowItemEditDialog: (show) => set({ showItemEditDialog: show, editingItem: show ? get().editingItem : null }),
  showConfirm: (action) => set({ showConfirmDialog: true, confirmDialogAction: action }),
  hideConfirm: () => set({ showConfirmDialog: false, confirmDialogAction: null }),
  setShowProductDetails: (product) => set({ showProductDetails: product }),

  toggleCompareItem: (productId) => {
    const items = get().compareItems;
    const exists = items.find(i => i.productId === productId);
    if (exists) {
      set({ compareItems: items.filter(i => i.productId !== productId) });
    } else if (items.length < 3) {
      set({ compareItems: [...items, { productId }] });
    }
  },

  clearCompare: () => set({ compareItems: [] }),

  addToast: (message, type, duration = 3000) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    const toast: Toast = { id, message, type, duration };
    set(state => ({ toasts: [...state.toasts, toast] }));

    setTimeout(() => {
      get().removeToast(id);
    }, duration);
  },

  removeToast: (id) => {
    set(state => ({ toasts: state.toasts.filter(t => t.id !== id) }));
  },
}));

// ============================================================
// Search Store
// ============================================================
interface SearchState {
  filters: SearchFilters;
  results: Product[];
  isLoading: boolean;
  query: string;

  setFilters: (filters: SearchFilters) => void;
  setQuery: (query: string) => void;
  search: () => void;
  resetFilters: () => void;
}

export const useSearchStore = create<SearchState>((set, get) => ({
  filters: {},
  results: [],
  isLoading: false,
  query: '',

  setFilters: (filters) => set({ filters }),
  setQuery: (query) => set({ query }),

  search: () => {
    set({ isLoading: true });
    const { filters, query } = get();

    // Simple search implementation
    let results = [...productCatalog];

    if (query || filters.query) {
      const searchQuery = (query || filters.query || '').toLowerCase();
      const words = searchQuery.split(/\s+/).filter(w => w.length > 1);

      results = results.filter(product => {
        const searchable = [
          product.name,
          product.brand,
          product.category,
          product.subcategory,
          ...(product.tags || []),
          ...(product.colors || []),
          ...(product.material || []),
          ...Object.values(product.specifications || {}),
        ].join(' ').toLowerCase();

        return words.every(word => searchable.includes(word));
      });
    }

    if (filters.category) {
      results = results.filter(p => p.category === filters.category);
    }

    if (filters.brand) {
      const brandLower = filters.brand.toLowerCase();
      results = results.filter(p => p.brand.toLowerCase().includes(brandLower));
    }

    if (filters.priceMin !== undefined) {
      results = results.filter(p => p.price >= filters.priceMin!);
    }
    if (filters.priceMax !== undefined) {
      results = results.filter(p => p.price <= filters.priceMax!);
    }

    if (filters.rating !== undefined) {
      results = results.filter(p => p.rating >= filters.rating!);
    }

    if (filters.color) {
      const colorLower = filters.color.toLowerCase();
      results = results.filter(p =>
        p.colors?.some(c => c.toLowerCase() === colorLower)
      );
    }

    if (filters.size) {
      const sizeLower = filters.size.toLowerCase();
      results = results.filter(p =>
        p.size?.some(s => s.toLowerCase() === sizeLower)
      );
    }

    if (filters.attributes && filters.attributes.length > 0) {
      results = results.filter(product => {
        return filters.attributes!.every(attr => {
          const attrLower = attr.toLowerCase();
          return (
            product.tags?.some(t => t.toLowerCase().includes(attrLower)) ||
            product.material?.some(m => m.toLowerCase().includes(attrLower))
          );
        });
      });
    }

    if (filters.specifications) {
      results = results.filter(product => {
        if (!product.specifications) return false;
        return Object.entries(filters.specifications!).every(([key, value]) => {
          const specKey = Object.keys(product.specifications!).find(
            k => k.toLowerCase().includes(key.toLowerCase())
          );
          if (!specKey) return false;
          return product.specifications![specKey].toLowerCase().includes(value.toLowerCase());
        });
      });
    }

    // Sorting
    if (filters.sortBy) {
      const order = filters.sortOrder === 'desc' ? -1 : 1;
      results.sort((a, b) => {
        switch (filters.sortBy) {
          case 'price': return (a.price - b.price) * order;
          case 'rating': return (a.rating - b.rating) * order;
          case 'name': return a.name.localeCompare(b.name) * order;
          case 'popularity': return (a.reviewCount - b.reviewCount) * order;
          default: return 0;
        }
      });
    }

    set({ results, isLoading: false });
  },

  resetFilters: () => set({ filters: {}, query: '', results: [] }),
}));

// ============================================================
// Settings Store (persisted)
// ============================================================
interface SettingsState {
  speechLanguage: string;
  spokenConfirmations: boolean;
  currency: string;
  preferredCategories: ProductCategory[];
  dietaryPreferences: string[];
  preferredBrands: string[];
  preferredColors: string[];
  clothingSize: string;
  shoeSize: string;
  budgetPreference: string;

  setSpeechLanguage: (lang: string) => void;
  setSpokenConfirmations: (enabled: boolean) => void;
  setCurrency: (currency: string) => void;
  setPreferredCategories: (categories: ProductCategory[]) => void;
  setDietaryPreferences: (prefs: string[]) => void;
  setPreferredBrands: (brands: string[]) => void;
  setPreferredColors: (colors: string[]) => void;
  setClothingSize: (size: string) => void;
  setShoeSize: (size: string) => void;
  setBudgetPreference: (pref: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      speechLanguage: 'en-US',
      spokenConfirmations: true,
      currency: 'INR',
      preferredCategories: [],
      dietaryPreferences: [],
      preferredBrands: [],
      preferredColors: [],
      clothingSize: '',
      shoeSize: '',
      budgetPreference: 'medium',

      setSpeechLanguage: (lang) => set({ speechLanguage: lang }),
      setSpokenConfirmations: (enabled) => set({ spokenConfirmations: enabled }),
      setCurrency: (currency) => set({ currency }),
      setPreferredCategories: (categories) => set({ preferredCategories: categories }),
      setDietaryPreferences: (prefs) => set({ dietaryPreferences: prefs }),
      setPreferredBrands: (brands) => set({ preferredBrands: brands }),
      setPreferredColors: (colors) => set({ preferredColors: colors }),
      setClothingSize: (size) => set({ clothingSize: size }),
      setShoeSize: (size) => set({ shoeSize: size }),
      setBudgetPreference: (pref) => set({ budgetPreference: pref }),
    }),
    {
      name: 'shopvoice-settings',
    }
  )
);

// ============================================================
// Suggestions Store
// ============================================================
interface SuggestionsState {
  suggestions: Suggestion[];
  dismissedIds: Set<string>;
  isLoading: boolean;

  loadSuggestions: () => Promise<void>;
  loadSubstituteSuggestions: (productName: string) => Promise<number>;
  dismissSuggestion: (id: string) => Promise<void>;
}

export const useSuggestionsStore = create<SuggestionsState>((set, get) => ({
  suggestions: [],
  dismissedIds: new Set(),
  isLoading: true,

  loadSuggestions: async () => {
    set({ isLoading: true });

    const history = await storage.getPurchaseHistory();
    const items = useShoppingListStore.getState().items;
    const settings = useSettingsStore.getState();
    const dismissedIdsList = await storage.getDismissedSuggestions();

    const preferences: UserPreferences = {
      speechLanguage: settings.speechLanguage,
      spokenConfirmations: settings.spokenConfirmations,
      currency: settings.currency,
      preferredCategories: settings.preferredCategories,
      budgetPreference: settings.budgetPreference,
      dietaryPreferences: settings.dietaryPreferences,
      clothingSize: settings.clothingSize,
      shoeSize: settings.shoeSize,
      preferredBrands: settings.preferredBrands,
      preferredColors: settings.preferredColors,
    };

    const dismissedIds = new Set(dismissedIdsList);
    const suggestions = getAllSuggestions(history, items, preferences, dismissedIds);

    set({ suggestions, dismissedIds, isLoading: false });
  },

  loadSubstituteSuggestions: async (productName) => {
    set({ isLoading: true });
    const dismissedIdsList = await storage.getDismissedSuggestions();
    const dismissedIds = new Set(dismissedIdsList);
    const suggestions = getSubstituteSuggestions(productName)
      .filter(suggestion => !dismissedIds.has(suggestion.id));
    set({ suggestions, dismissedIds, isLoading: false });
    return suggestions.length;
  },

  dismissSuggestion: async (id) => {
    await storage.addDismissedSuggestion(id);
    const dismissedIds = new Set(get().dismissedIds);
    dismissedIds.add(id);
    set({
      dismissedIds,
      suggestions: get().suggestions.filter(s => s.id !== id),
    });
  },
}));
