import { ShoppingListItem, PurchaseHistory, UserPreferences, UndoEntry } from '../../types';

export interface StorageRepository {
  // Shopping List
  getShoppingItems(): Promise<ShoppingListItem[]>;
  saveShoppingItems(items: ShoppingListItem[]): Promise<void>;
  addShoppingItem(item: ShoppingListItem): Promise<void>;
  updateShoppingItem(id: string, updates: Partial<ShoppingListItem>): Promise<void>;
  removeShoppingItem(id: string): Promise<void>;

  // Purchase History
  getPurchaseHistory(): Promise<PurchaseHistory[]>;
  addPurchaseHistory(entry: PurchaseHistory): Promise<void>;
  clearPurchaseHistory(): Promise<void>;

  // Preferences
  getPreferences(): Promise<UserPreferences>;
  savePreferences(prefs: UserPreferences): Promise<void>;

  // Favorites
  getFavorites(): Promise<string[]>;
  addFavorite(productId: string): Promise<void>;
  removeFavorite(productId: string): Promise<void>;

  // Dismissed Suggestions
  getDismissedSuggestions(): Promise<string[]>;
  addDismissedSuggestion(id: string): Promise<void>;

  // Undo Stack
  getUndoStack(): Promise<UndoEntry[]>;
  pushUndoStack(entry: UndoEntry): Promise<void>;
  popUndoStack(): Promise<UndoEntry | null>;

  // Reset
  clearAll(): Promise<void>;
}

export function createStorageRepository(): StorageRepository {
  return createLocalStorageRepository();
}

function createLocalStorageRepository(): StorageRepository {
  const KEYS = {
    SHOPPING_ITEMS: 'shopvoice_shopping_items',
    PURCHASE_HISTORY: 'shopvoice_purchase_history',
    PREFERENCES: 'shopvoice_preferences',
    FAVORITES: 'shopvoice_favorites',
    DISMISSED: 'shopvoice_dismissed_suggestions',
    UNDO_STACK: 'shopvoice_undo_stack',
    SETTINGS_STORE: 'shopvoice-settings',
  };

  function load<T>(key: string, fallback: T): T {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch {
      return fallback;
    }
  }

  function save(key: string, data: unknown): void {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
      throw new Error('Unable to save ShopVoice data locally.', { cause: e });
    }
  }

  return {
    async getShoppingItems(): Promise<ShoppingListItem[]> {
      return load<ShoppingListItem[]>(KEYS.SHOPPING_ITEMS, []);
    },

    async saveShoppingItems(items: ShoppingListItem[]): Promise<void> {
      save(KEYS.SHOPPING_ITEMS, items);
    },

    async addShoppingItem(item: ShoppingListItem): Promise<void> {
      const items = await this.getShoppingItems();
      items.push(item);
      await this.saveShoppingItems(items);
    },

    async updateShoppingItem(id: string, updates: Partial<ShoppingListItem>): Promise<void> {
      const items = await this.getShoppingItems();
      const index = items.findIndex(i => i.id === id);
      if (index !== -1) {
        items[index] = { ...items[index], ...updates, updatedAt: new Date().toISOString() };
        await this.saveShoppingItems(items);
      }
    },

    async removeShoppingItem(id: string): Promise<void> {
      const items = await this.getShoppingItems();
      await this.saveShoppingItems(items.filter(i => i.id !== id));
    },

    async getPurchaseHistory(): Promise<PurchaseHistory[]> {
      return load<PurchaseHistory[]>(KEYS.PURCHASE_HISTORY, []);
    },

    async addPurchaseHistory(entry: PurchaseHistory): Promise<void> {
      const history = await this.getPurchaseHistory();
      history.push(entry);
      save(KEYS.PURCHASE_HISTORY, history);
    },

    async clearPurchaseHistory(): Promise<void> {
      save(KEYS.PURCHASE_HISTORY, []);
    },

    async getPreferences(): Promise<UserPreferences> {
      return load<UserPreferences>(KEYS.PREFERENCES, {
        speechLanguage: 'en-US',
        spokenConfirmations: true,
        currency: 'INR',
        preferredCategories: [],
        budgetPreference: 'medium',
        dietaryPreferences: [],
        preferredBrands: [],
        preferredColors: [],
      });
    },

    async savePreferences(prefs: UserPreferences): Promise<void> {
      save(KEYS.PREFERENCES, prefs);
    },

    async getFavorites(): Promise<string[]> {
      return load<string[]>(KEYS.FAVORITES, []);
    },

    async addFavorite(productId: string): Promise<void> {
      const favorites = await this.getFavorites();
      if (!favorites.includes(productId)) {
        favorites.push(productId);
        save(KEYS.FAVORITES, favorites);
      }
    },

    async removeFavorite(productId: string): Promise<void> {
      const favorites = await this.getFavorites();
      save(KEYS.FAVORITES, favorites.filter(id => id !== productId));
    },

    async getDismissedSuggestions(): Promise<string[]> {
      return load<string[]>(KEYS.DISMISSED, []);
    },

    async addDismissedSuggestion(id: string): Promise<void> {
      const dismissed = await this.getDismissedSuggestions();
      if (!dismissed.includes(id)) {
        dismissed.push(id);
        save(KEYS.DISMISSED, dismissed);
      }
    },

    async getUndoStack(): Promise<UndoEntry[]> {
      return load<UndoEntry[]>(KEYS.UNDO_STACK, []);
    },

    async pushUndoStack(entry: UndoEntry): Promise<void> {
      const stack = await this.getUndoStack();
      stack.push(entry);
      // Keep only last 20 actions
      if (stack.length > 20) stack.shift();
      save(KEYS.UNDO_STACK, stack);
    },

    async popUndoStack(): Promise<UndoEntry | null> {
      const stack = await this.getUndoStack();
      const entry = stack.pop();
      save(KEYS.UNDO_STACK, stack);
      return entry || null;
    },

    async clearAll(): Promise<void> {
      Object.values(KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    },
  };
}
