// ============================================================
// Core Types for Voice Shopping Assistant
// ============================================================

export type ProductCategory =
  | 'Groceries & Food'
  | 'Clothing & Fashion'
  | 'Electronics'
  | 'Home & Kitchen'
  | 'Beauty & Personal Care'
  | 'Health & Wellness'
  | 'Books & Stationery'
  | 'Sports & Outdoors'
  | 'Baby & Kids'
  | 'Pet Supplies'
  | 'Automotive'
  | 'Gifts'
  | 'Other';

export type CommandIntent =
  | 'add_item'
  | 'remove_item'
  | 'update_item'
  | 'search_products'
  | 'filter_search'
  | 'compare_products'
  | 'ask_substitutes'
  | 'ask_recommendations'
  | 'read_list'
  | 'mark_purchased'
  | 'restore_item'
  | 'clear_purchased'
  | 'undo'
  | 'help'
  | 'unknown';

export interface ParsedCommand {
  intent: CommandIntent;
  productName?: string;
  quantity?: number;
  unit?: string;
  category?: string;
  brand?: string;
  priceMin?: number;
  priceMax?: number;
  currency?: string;
  color?: string;
  size?: string;
  gender?: string;
  ageGroup?: string;
  material?: string;
  attributes?: string[];
  specifications?: Record<string, string>;
  rawText: string;
  confidence: number;
}

export interface ShoppingListItem {
  id: string;
  name: string;
  normalizedName: string;
  quantity: number;
  unit: string;
  category: ProductCategory;
  completed: boolean;
  priceTarget?: number;
  budget?: number;
  brand?: string;
  color?: string;
  size?: string;
  variant?: string;
  specifications?: Record<string, string>;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  source: 'voice' | 'typed' | 'search' | 'recommendation';
  selectedProductId?: string;
}

export type UndoEntry =
  | { type: 'add'; item: ShoppingListItem }
  | { type: 'remove'; item: ShoppingListItem }
  | { type: 'clear'; items: ShoppingListItem[] };

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  subcategory: string;
  price: number;
  currency: string;
  rating: number;
  reviewCount: number;
  size?: string[];
  colors?: string[];
  material?: string[];
  specifications?: Record<string, string>;
  tags?: string[];
  availability: boolean;
  imageUrl: string;
  substituteProductIds?: string[];
  similarProductIds?: string[];
}

export interface SearchFilters {
  query?: string;
  category?: ProductCategory;
  brand?: string;
  priceMin?: number;
  priceMax?: number;
  rating?: number;
  color?: string;
  size?: string;
  attributes?: string[];
  specifications?: Record<string, string>;
  sortBy?: 'price' | 'rating' | 'name' | 'popularity';
  sortOrder?: 'asc' | 'desc';
}

export interface Suggestion {
  id: string;
  type: 'history' | 'reorder' | 'seasonal' | 'substitute' | 'preference';
  productId?: string;
  productName: string;
  reason: string;
  price?: number;
  currency?: string;
  category?: ProductCategory;
  icon?: string;
  dismissed: boolean;
  createdAt: string;
}

export interface PurchaseHistory {
  id: string;
  productId?: string;
  productName: string;
  quantity: number;
  price?: number;
  purchasedAt: string;
  category?: ProductCategory;
}

export interface UserPreferences {
  speechLanguage: string;
  spokenConfirmations: boolean;
  currency: string;
  preferredCategories: ProductCategory[];
  budgetPreference: string;
  dietaryPreferences: string[];
  clothingSize?: string;
  shoeSize?: string;
  preferredBrands: string[];
  preferredColors: string[];
}

export interface AppSettings {
  speechLanguage: string;
  spokenConfirmations: boolean;
  currency: string;
  darkMode: boolean;
}

export interface VoiceState {
  isListening: boolean;
  transcript: string;
  interimTranscript: string;
  isSupported: boolean;
  error: string | null;
  permissionDenied: boolean;
}

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

export interface ComparisonItem {
  productId: string;
}
