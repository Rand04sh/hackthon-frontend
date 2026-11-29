
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, SearchX, ArrowUpDown } from 'lucide-react';

import PropertyCard from '../../components/property/PropertyCard';
import SearchBar from '../../components/search/SearchBar';
import FilterPanel from '../../components/search/FilterPanel';

import { mockProperties } from '../../services/mockProperties';

import type {
  ListingType,
  PropertyType,
} from '../../types/property';

import {
  defaultFilters,
  type PropertyFilters,
  type PropertySort,
} from '../../types/filters';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('query') ?? '');

  const [listingType, setListingType] = useState<ListingType | 'all'>(() => {
    const value = searchParams.get('listingType');
    return value === 'rent' || value === 'sale' ? value : 'all';
  });

  const [propertyType, setPropertyType] = useState<PropertyType | 'all'>(() => {
    const value = searchParams.get('propertyType');
    return value === 'student' || value === 'family' ? value : 'all';
  });

  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState<PropertyFilters>(() => {
    const neighborhood = searchParams.get('neighborhood');
    return {
      ...defaultFilters,
      neighborhood: neighborhood === 'الدعتور' || neighborhood === 'الزقزقانية'
        ? neighborhood
        : 'all',
    };
  });

  const [sort, setSort] =
    useState<PropertySort>('newest');

  const filteredProperties = mockProperties.filter((property) => {
    const searchText = query.trim().toLowerCase();

    const matchesQuery = [
      property.title,
      property.description,
      property.neighborhood,
      property.city,
    ].some((value) =>
      value.toLowerCase().includes(searchText)
    );

    const matchesListing =
      listingType === 'all' ||
      property.listingType === listingType;

    const matchesProperty =
      propertyType === 'all' ||
      property.propertyType === propertyType;

    const matchesNeighborhood =
      filters.neighborhood === 'all' ||
      property.neighborhood === filters.neighborhood;

    const matchesMinPrice =
      filters.minPrice === '' ||
      property.price >= Number(filters.minPrice);

    const matchesMaxPrice =
      filters.maxPrice === '' ||
      property.price <= Number(filters.maxPrice);

    const matchesArea =
      filters.minArea === '' ||
      property.area >= Number(filters.minArea);

    const matchesBedrooms =
      filters.minBedrooms === '' ||
      property.bedrooms >= Number(filters.minBedrooms);

    const matchesFeatures = filters.features.every(
      (feature) => property.features[feature]
    );

    return (
      property.status === 'active' &&
      matchesQuery &&
      matchesListing &&
      matchesProperty &&
      matchesNeighborhood &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesArea &&
      matchesBedrooms &&
      matchesFeatures
    );
  });

  const sortedProperties = [...filteredProperties].sort((a, b) => {
    switch (sort) {
      case 'price-asc':
        return a.price - b.price;

      case 'price-desc':
        return b.price - a.price;

      case 'area-desc':
        return b.area - a.area;

      case 'newest':
      default:
        return (
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
        );
    }
  });

  const activeFiltersCount =
    Number(filters.neighborhood !== 'all') +
    Number(filters.minPrice !== '') +
    Number(filters.maxPrice !== '') +
    Number(filters.minArea !== '') +
    Number(filters.minBedrooms !== '') +
    filters.features.length;

  function resetSearch() {
    setQuery('');
    setListingType('all');
    setPropertyType('all');
    setFilters({ ...defaultFilters });
    setSort('newest');
  }

  return (
    <main className="min-h-screen bg-background">

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Page Heading */}
        <header className="mb-7">

          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-primary">
            <MapPin size={16} />
            مدينة اللاذقية، سوريا
          </div>

          <h1 className="text-3xl font-extrabold text-text sm:text-4xl">
            اكتشف عقارات اللاذقية
          </h1>

          <p className="mt-2 text-sm text-muted sm:text-base">
            عقارات موثوقة، أسعار واضحة، وخيارات تناسب احتياجاتك.
          </p>

        </header>

        {/* Search Bar */}
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          listingType={listingType}
          onListingTypeChange={setListingType}
          propertyType={propertyType}
          onPropertyTypeChange={setPropertyType}
          onFilterClick={() => setShowFilters(!showFilters)}
        />

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-5">

            <FilterPanel
              filters={filters}
              onChange={setFilters}
              onClose={() => setShowFilters(false)}
            />

          </div>
        )}

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-3">

            <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">
              {activeFiltersCount} فلاتر مفعلة
            </span>

            <button
              type="button"
              onClick={() => setFilters({ ...defaultFilters })}
              className="text-sm font-medium text-primary underline"
            >
              إزالة الفلاتر
            </button>

          </div>
        )}

        {/* Results Heading */}
        <div className="mb-5 mt-9 flex flex-wrap items-center justify-between gap-4">

          <div>

            <h2 className="text-xl font-bold text-text">
              العقارات المتاحة
            </h2>

            <p className="mt-1 text-sm text-muted">
              تم العثور على {sortedProperties.length} عقار
            </p>

          </div>

          {/* Sorting */}
          <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2">

            <ArrowUpDown
              size={18}
              className="text-secondary"
            />

            <select
              aria-label="ترتيب نتائج البحث"
              value={sort}
              onChange={(event) =>
                setSort(event.target.value as PropertySort)
              }
              className="bg-transparent text-sm font-medium text-text outline-none"
            >
              <option value="newest">الأحدث أولاً</option>

              <option value="price-asc">
                السعر: الأقل أولاً
              </option>

              <option value="price-desc">
                السعر: الأعلى أولاً
              </option>

              <option value="area-desc">
                المساحة: الأكبر أولاً
              </option>

            </select>

          </div>

        </div>

        {/* Properties Grid */}
        {sortedProperties.length > 0 ? (

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

            {sortedProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))}

          </div>

        ) : (

          <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface px-6 py-16 text-center">

            <div className="rounded-full bg-background p-6">
              <SearchX
                size={48}
                className="text-secondary"
              />
            </div>

            <h3 className="text-xl font-bold text-text">
              لا توجد عقارات مطابقة
            </h3>

            <p className="text-muted">
              جرب تغيير كلمات البحث أو خيارات الفلترة.
            </p>

            <button
              type="button"
              onClick={resetSearch}
              className="rounded-xl bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary-hover"
            >
              إعادة ضبط البحث
            </button>

          </div>

        )}

      </div>

    </main>
  );
}
