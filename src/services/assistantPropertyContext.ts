import type { Property } from '../types/property';
import { getAllProperties } from './propertyStore';
import type { AssistantPropertyContext } from './assistantApi';

const MAX_ASSISTANT_PROPERTIES = 20;

const featureLabels: Array<[keyof Property['features'], string]> = [
  ['solarPower', 'طاقة شمسية'],
  ['waterWell', 'بئر مياه'],
  ['furnished', 'مفروش'],
  ['elevator', 'مصعد'],
  ['nearUniversity', 'قريب من الجامعة'],
  ['nearTransportation', 'قريب من المواصلات'],
  ['internet', 'إنترنت'],
];

export function getAssistantPropertyContext(): AssistantPropertyContext[] {
  return getAllProperties()
    .filter((property) => property.status === 'active')
    .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))
    .slice(0, MAX_ASSISTANT_PROPERTIES)
    .map((property) => ({
      title: property.title.slice(0, 160),
      description: property.description.slice(0, 500),
      listing_type: property.listingType,
      property_type: property.propertyType,
      city: property.city.slice(0, 80),
      neighborhood: property.neighborhood.slice(0, 80),
      price: property.price,
      currency: property.currency,
      area: property.area,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      floor: property.floor,
      features: featureLabels
        .filter(([feature]) => property.features[feature])
        .map(([, label]) => label),
      is_verified: property.isVerified,
    }));
}

export function formatAssistantPropertyCount(count: number): string {
  if (count === 0) return 'لا توجد إعلانات منشورة';
  if (count === 1) return 'إعلان منشور واحد';
  if (count === 2) return 'إعلانان منشوران';
  return `${count} إعلانات منشورة`;
}
