export const latakiaCenter: [latitude: number, longitude: number] = [35.531, 35.79];

export type PropertyType = 'student' | 'family';

export type ListingType = 'rent';

export type PropertyStatus =
  | 'active'
  | 'pending'
  | 'rejected'
  | 'expired'
  | 'unavailable';

export type Currency = 'SYP';

export interface PropertyFeatures {
  solarPower: boolean;
  furnished: boolean;
  elevator: boolean;
  nearUniversity: boolean;
  nearTransportation: boolean;
  transportProvided?: boolean;
  internet: boolean;
}

export interface PropertyOwner {
  id: string;
  name: string;
  phone: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;

  propertyType: PropertyType;
  listingType: ListingType;

  city: string;
  neighborhood: string;
  address: string;
  location?: [latitude: number, longitude: number];
  availableFrom?: string;

  price: number;
  currency: Currency;

  area: number;
  bedrooms: number;
  bathrooms: number;
  floor: number;

  images: string[];

  features: PropertyFeatures;
  owner: PropertyOwner;

  status: PropertyStatus;
  rejectionReason?: string;
  isVerified: boolean;
  verificationStatus?: 'unsubmitted' | 'pending' | 'approved' | 'rejected';

  createdAt: string;
  updatedAt: string;
  lastConfirmedAt: string | null;
}
