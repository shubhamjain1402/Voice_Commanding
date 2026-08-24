import { ProductCategory } from '../types';

export interface SubstituteEntry {
  reason: string;
  substituteIds: string[];
}

export const substituteMap: Record<string, SubstituteEntry> = {
  'groc-001': {
    reason: 'Try plant-based milk alternatives for a dairy-free option',
    substituteIds: ['groc-002', 'groc-003'],
  },
  'cloth-001': {
    reason: 'Similar running shoes from other brands at different price points',
    substituteIds: ['cloth-002', 'cloth-003', 'cloth-004'],
  },
  'elec-001': {
    reason: 'Other flagship smartphones with similar features',
    substituteIds: ['elec-002', 'elec-003'],
  },
  'elec-005': {
    reason: 'Premium wireless headphones with noise cancellation',
    substituteIds: ['elec-006', 'elec-007'],
  },
  'elec-008': {
    reason: 'Alternative laptops for different use cases and budgets',
    substituteIds: ['elec-009', 'elec-010'],
  },
};

export function getSubstitutes(productId: string): SubstituteEntry | null {
  return substituteMap[productId] || null;
}

export function findSubstitutesByCategory(
  category: ProductCategory,
  excludeId: string,
  catalog: { id: string; category: ProductCategory; price: number }[]
): string[] {
  return catalog
    .filter(p => p.category === category && p.id !== excludeId)
    .sort((a, b) => a.price - b.price)
    .map(p => p.id)
    .slice(0, 3);
}
