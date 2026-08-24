import { ProductCategory } from '../types';

export interface SeasonalRecommendation {
  id: string;
  productName: string;
  category: ProductCategory;
  reason: string;
  season: string[];
  months: number[]; // 0-11
  icon: string;
}

export const seasonalRecommendations: SeasonalRecommendation[] = [
  // Summer (April-June)
  {
    id: 'seasonal-001',
    productName: 'SPF 50 Sunscreen',
    category: 'Beauty & Personal Care',
    reason: 'Protect your skin from harsh summer sun',
    season: ['summer'],
    months: [3, 4, 5],
    icon: '☀️',
  },
  {
    id: 'seasonal-002',
    productName: 'Stainless Steel Water Bottle',
    category: 'Sports & Outdoors',
    reason: 'Stay hydrated during hot weather',
    season: ['summer'],
    months: [3, 4, 5],
    icon: '💧',
  },
  {
    id: 'seasonal-003',
    productName: 'Cotton T-Shirt',
    category: 'Clothing & Fashion',
    reason: 'Light, breathable cotton for summer comfort',
    season: ['summer'],
    months: [3, 4, 5],
    icon: '👕',
  },
  // Monsoon/Rainy (July-September)
  {
    id: 'seasonal-004',
    productName: 'Waterproof Rain Jacket',
    category: 'Clothing & Fashion',
    reason: 'Stay dry during monsoon showers',
    season: ['monsoon'],
    months: [6, 7, 8],
    icon: '🌧️',
  },
  {
    id: 'seasonal-005',
    productName: 'Waterproof Backpack',
    category: 'Sports & Outdoors',
    reason: 'Keep your belongings safe from rain',
    season: ['monsoon'],
    months: [6, 7, 8],
    icon: '🎒',
  },
  // Winter (October-February)
  {
    id: 'seasonal-006',
    productName: 'Memory Foam Pillow',
    category: 'Home & Kitchen',
    reason: 'Cozy up with a warm, comfortable pillow for winter nights',
    season: ['winter'],
    months: [9, 10, 11, 0, 1],
    icon: '🛏️',
  },
  {
    id: 'seasonal-007',
    productName: 'Moisturizer Cream',
    category: 'Beauty & Personal Care',
    reason: 'Keep your skin moisturized in cold, dry weather',
    season: ['winter'],
    months: [9, 10, 11, 0, 1],
    icon: '🧴',
  },
  // Back to School (January, June)
  {
    id: 'seasonal-008',
    productName: 'Premium Notebook Set',
    category: 'Books & Stationery',
    reason: 'Get ready for the new school session',
    season: ['back-to-school'],
    months: [0, 5],
    icon: '📓',
  },
  {
    id: 'seasonal-009',
    productName: 'Kids Backpack',
    category: 'Baby & Kids',
    reason: 'New season, new backpack for school',
    season: ['back-to-school'],
    months: [0, 5],
    icon: '🎒',
  },
  // Festivals (October-November - Diwali season)
  {
    id: 'seasonal-010',
    productName: 'Personalized Photo Frame',
    category: 'Gifts',
    reason: 'Perfect gift for the festive season',
    season: ['festive'],
    months: [9, 10],
    icon: '🎁',
  },
  {
    id: 'seasonal-011',
    productName: 'Bluetooth Speaker Mini',
    category: 'Gifts',
    reason: 'Great gift idea for celebrations',
    season: ['festive'],
    months: [9, 10],
    icon: '🎵',
  },
];

export function getCurrentSeasonalRecommendations(): SeasonalRecommendation[] {
  const currentMonth = new Date().getMonth();
  return seasonalRecommendations.filter(rec =>
    rec.months.includes(currentMonth)
  );
}

export function getSeasonalRecommendationsByMonth(month: number): SeasonalRecommendation[] {
  return seasonalRecommendations.filter(rec => rec.months.includes(month));
}
