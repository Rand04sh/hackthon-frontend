
import {
  Search,
  SlidersHorizontal,
  House,
  KeyRound,
  LayoutGrid,
  GraduationCap,
} from 'lucide-react';

import type {
  ListingType,
  PropertyType,
} from '../../types/property';

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  listingType: ListingType | 'all';
  onListingTypeChange: (value: ListingType | 'all') => void;
  propertyType: PropertyType | 'all';
  onPropertyTypeChange: (value: PropertyType | 'all') => void;
  onFilterClick: () => void;
}

const listingOptions = [
  { value: 'all', label: 'الكل', icon: LayoutGrid },
  { value: 'rent', label: 'إيجار', icon: House },
  { value: 'sale', label: 'شراء', icon: KeyRound },
] as const;

const propertyOptions = [
  { value: 'all', label: 'الكل', icon: LayoutGrid },
  { value: 'student', label: 'سكن طلابي', icon: GraduationCap },
  { value: 'family', label: 'سكن عائلي', icon: House },
] as const;

export default function SearchBar({
  query,
  onQueryChange,
  listingType,
  onListingTypeChange,
  propertyType,
  onPropertyTypeChange,
  onFilterClick,
}: SearchBarProps) {
  return (
    <section className="space-y-5">
      <div className="space-y-3 rounded-2xl border border-border bg-surface p-4 shadow-sm">

        <div className="grid grid-cols-3 gap-2 rounded-xl bg-background p-1.5">
          {listingOptions.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-pressed={listingType === value}
              onClick={() => onListingTypeChange(value)}
              className={`flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-bold transition-all ${
                listingType === value
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-muted hover:bg-white'
              }`}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-border bg-background px-4 focus-within:border-secondary">

            <Search size={20} className="shrink-0 text-primary" />

            <input
              type="search"
              aria-label="البحث عن عقار"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="ابحث عن عقار أو منطقة..."
              className="w-full min-w-0 bg-transparent py-3.5 text-sm text-text outline-none placeholder:text-muted"
            />

          </div>

          <button
            type="button"
            onClick={onFilterClick}
            aria-label="فتح الفلاتر"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-secondary bg-primary text-white transition-colors hover:bg-primary-hover"
          >
            <SlidersHorizontal size={21} />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {propertyOptions.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={propertyType === value}
            onClick={() => onPropertyTypeChange(value)}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all ${
              propertyType === value
                ? 'border-primary bg-primary text-white'
                : 'border-border bg-surface text-text hover:border-secondary'
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
