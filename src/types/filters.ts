
import type { PropertyFeatures } from './property';

export type Neighborhood =
  | 'all'
  | 'الدعتور'
  | 'الزقزقانية';

export interface PropertyFilters {
  neighborhood: Neighborhood;

  minPrice: string;
  maxPrice: string;

  minArea: string;
  minBedrooms: string;

  features: (keyof PropertyFeatures)[];
}

export type PropertySort =
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'area-desc';

export const defaultFilters: PropertyFilters = {
  neighborhood: 'all',

  minPrice: '',
  maxPrice: '',

  minArea: '',
  minBedrooms: '',

  features: [],
};
