import neighborhoodView from '../assets/properties/neighborhood-view.jpg';
import blueLivingRoom from '../assets/properties/blue-living-room.jpg';
import classicLivingRoom from '../assets/properties/classic-living-room.jpg';
import unfurnishedRoom from '../assets/properties/unfurnished-room.jpg';
import modernLivingRoom from '../assets/properties/modern-living-room.jpg';
import traditionalLivingRoom from '../assets/properties/traditional-living-room.jpg';
import type { Property } from '../types/property';

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'شقة عائلية بإكساء فاخر',
    description:
      'شقة واسعة بإكساء حديث، تتميز بالإضاءة الطبيعية وموقع هادئ وقريب من الخدمات والمواصلات.',

    propertyType: 'family',
    listingType: 'rent',

    city: 'اللاذقية',
    neighborhood: 'الدعتور',
    address: 'حي الدعتور',

    price: 1500000,
    currency: 'SYP',

    area: 120,
    bedrooms: 3,
    bathrooms: 2,
    floor: 2,

    images: [modernLivingRoom],

    features: {
      solarPower: true,
      waterWell: true,
      furnished: true,
      elevator: true,
      nearUniversity: false,
      nearTransportation: true,
      internet: true,
    },

    owner: {
      id: '101',
      name: 'أحمد',
      phone: '0900000000',
    },

    status: 'active',
    isVerified: true,

    createdAt: '2026-11-25',
    updatedAt: '2026-11-29',
    lastConfirmedAt: '2026-11-29',
  },

  {
    id: '2',
    title: 'سكن طلابي مفروش',
    description:
      'سكن طلابي مريح ومفروش بالكامل، قريب من المواصلات والخدمات الأساسية.',

    propertyType: 'student',
    listingType: 'rent',

    city: 'اللاذقية',
    neighborhood: 'الدعتور',
    address: 'حي الدعتور',

    price: 650000,
    currency: 'SYP',

    area: 55,
    bedrooms: 2,
    bathrooms: 1,
    floor: 1,

    images: [blueLivingRoom],

    features: {
      solarPower: false,
      waterWell: true,
      furnished: true,
      elevator: false,
      nearUniversity: true,
      nearTransportation: true,
      internet: true,
    },

    owner: {
      id: '102',
      name: 'محمد',
      phone: '0900000000',
    },

    status: 'active',
    isVerified: true,

    createdAt: '2026-11-26',
    updatedAt: '2026-11-29',
    lastConfirmedAt: '2026-11-29',
  },

  {
    id: '3',
    title: 'شقة سكنية بإطلالة مميزة',
    description:
      'شقة عائلية بتصميم عصري ومساحات واسعة، مناسبة للعائلات الباحثة عن الراحة والخصوصية.',

    propertyType: 'family',
    listingType: 'sale',

    city: 'اللاذقية',
    neighborhood: 'الزقزقانية',
    address: 'حي الزقزقانية',

    price: 450000000,
    currency: 'SYP',

    area: 145,
    bedrooms: 4,
    bathrooms: 2,
    floor: 3,

    images: [neighborhoodView, unfurnishedRoom],

    features: {
      solarPower: true,
      waterWell: true,
      furnished: false,
      elevator: true,
      nearUniversity: false,
      nearTransportation: true,
      internet: true,
    },

    owner: {
      id: '103',
      name: 'خالد',
      phone: '0900000000',
    },

    status: 'active',
    isVerified: false,

    createdAt: '2026-11-20',
    updatedAt: '2026-11-28',
    lastConfirmedAt: '2026-11-28',
  },

  {
    id: '4',
    title: 'استوديو طلابي اقتصادي',
    description:
      'استوديو صغير مناسب للطلاب، قريب من المحلات والمواصلات العامة.',

    propertyType: 'student',
    listingType: 'rent',

    city: 'اللاذقية',
    neighborhood: 'الزقزقانية',
    address: 'حي الزقزقانية',

    price: 400000,
    currency: 'SYP',

    area: 35,
    bedrooms: 1,
    bathrooms: 1,
    floor: 0,

    images: [traditionalLivingRoom],

    features: {
      solarPower: false,
      waterWell: false,
      furnished: true,
      elevator: false,
      nearUniversity: true,
      nearTransportation: true,
      internet: false,
    },

    owner: {
      id: '104',
      name: 'علي',
      phone: '0900000000',
    },

    status: 'active',
    isVerified: false,

    createdAt: '2026-11-24',
    updatedAt: '2026-11-27',
    lastConfirmedAt: '2026-11-27',
  },
];

mockProperties.push(
  {
    ...mockProperties[0],
    id: 'demo-published',
    images: [classicLivingRoom],
    title: 'شقة عائلية تجريبية منشورة',
    description: 'إعلان تجريبي منشور لمعاينة ظهور العقارات المعتمدة في البحث.',
    neighborhood: 'الدعتور',
    address: 'حي الدعتور',
    status: 'active',
    isVerified: true,
    owner: {
      id: 'demo-published-owner',
      name: 'مالك تجريبي',
      phone: '0000000000',
    },
    createdAt: '2026-11-29',
    updatedAt: '2026-11-29',
    lastConfirmedAt: '2026-11-29',
  },
  {
    ...mockProperties[1],
    id: 'demo-pending',
    title: 'سكن طلابي تجريبي قيد التحقق',
    description: 'إعلان تجريبي بانتظار مراجعة الإدارة والتواصل مع صاحب الإعلان.',
    neighborhood: 'الزقزقانية',
    address: 'حي الزقزقانية',
    status: 'pending',
    isVerified: false,
    owner: {
      id: 'demo-pending-owner',
      name: 'مالك تجريبي',
      phone: '0000000000',
    },
    createdAt: '2026-11-29',
    updatedAt: '2026-11-29',
    lastConfirmedAt: null,
  },
);
