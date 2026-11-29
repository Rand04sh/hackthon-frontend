
import {
  SlidersHorizontal,
  RotateCcw,
  MapPin,
  BedDouble,
  Maximize,
  Sun,
  Droplets,
  Sofa,
  ArrowUpDown,
  GraduationCap,
  Bus,
  Wifi,
  Banknote,
  X,
} from 'lucide-react';

import {
  defaultFilters,
  type PropertyFilters,
  type Neighborhood,
} from '../../types/filters';

import type { PropertyFeatures } from '../../types/property';

interface FilterPanelProps {
  filters: PropertyFilters;
  onChange: (filters: PropertyFilters) => void;
  onClose: () => void;
}

const featureOptions = [
  { key: 'solarPower', label: 'طاقة شمسية', icon: Sun },
  { key: 'waterWell', label: 'بئر ماء', icon: Droplets },
  { key: 'furnished', label: 'مفروش', icon: Sofa },
  { key: 'elevator', label: 'مصعد', icon: ArrowUpDown },
  { key: 'nearUniversity', label: 'قريب من الجامعة', icon: GraduationCap },
  { key: 'nearTransportation', label: 'قريب من المواصلات', icon: Bus },
  { key: 'internet', label: 'إنترنت', icon: Wifi },
] as const;

export default function FilterPanel({
  filters,
  onChange,
  onClose,
}: FilterPanelProps) {

  function updateFilter<K extends keyof PropertyFilters>(
    key: K,
    value: PropertyFilters[K]
  ) {
    onChange({
      ...filters,
      [key]: value,
    });
  }

  function toggleFeature(feature: keyof PropertyFeatures) {
    const selected = filters.features.includes(feature);

    updateFilter(
      'features',
      selected
        ? filters.features.filter((item) => item !== feature)
        : [...filters.features, feature]
    );
  }

  const inputClass =
    'w-full min-w-0 rounded-xl border border-border bg-background px-4 py-3 text-sm text-text outline-none focus:border-secondary';

  const invalidPrice =
    Number(filters.minPrice) < 0 ||
    Number(filters.maxPrice) < 0 ||
    (
      filters.minPrice !== '' &&
      filters.maxPrice !== '' &&
      Number(filters.minPrice) > Number(filters.maxPrice)
    );

  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">

      <div className="mb-6 flex items-center justify-between border-b border-border pb-4">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-background p-3 text-primary">
            <SlidersHorizontal size={22} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-primary">
              فلترة العقارات
            </h2>

            <p className="text-xs text-muted">
              حدد المواصفات المناسبة لك
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق الفلاتر"
          className="rounded-full bg-background p-2 text-muted hover:text-primary"
        >
          <X size={20} />
        </button>

      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

        {/* Neighborhood */}
        <div className="space-y-3">

          <label
            htmlFor="filter-neighborhood"
            className="flex items-center gap-2 font-bold text-text"
          >
            <MapPin size={18} className="text-secondary" />
            المنطقة
          </label>

          <select
            id="filter-neighborhood"
            value={filters.neighborhood}
            onChange={(event) =>
              updateFilter(
                'neighborhood',
                event.target.value as Neighborhood
              )
            }
            className={inputClass}
          >
            <option value="all">جميع المناطق</option>
            <option value="الدعتور">حي الدعتور</option>
            <option value="الزقزقانية">حي الزقزقانية</option>
          </select>

        </div>

        {/* Price */}
        <div className="space-y-3">

          <div className="flex items-center gap-2 font-bold text-text">
            <Banknote size={18} className="text-secondary" />
            نطاق السعر بالليرة السورية
          </div>

          <div className="grid grid-cols-2 gap-3">

            <div className="space-y-1">
              <label
                htmlFor="min-price"
                className="text-xs text-muted"
              >
                الحد الأدنى (ل.س)
              </label>

              <input
                id="min-price"
                type="number"
                min="0"
                step="1"
                dir="ltr"
                placeholder="400000"
                value={filters.minPrice}
                onChange={(event) =>
                  updateFilter('minPrice', event.target.value)
                }
                className={inputClass}
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="max-price"
                className="text-xs text-muted"
              >
                الحد الأعلى (ل.س)
              </label>

              <input
                id="max-price"
                type="number"
                min="0"
                step="1"
                dir="ltr"
                placeholder="1500000"
                value={filters.maxPrice}
                onChange={(event) =>
                  updateFilter('maxPrice', event.target.value)
                }
                className={inputClass}
              />
            </div>

          </div>

          {invalidPrice && (
            <p className="text-xs text-error">
              تأكد من أن الأسعار موجبة أو صفر، وأن الحد الأعلى لا يقل عن الحد الأدنى.
            </p>
          )}

        </div>

        {/* Bedrooms */}
        <div className="space-y-3">

          <div className="flex items-center gap-2 font-bold text-text">
            <BedDouble size={18} className="text-secondary" />
            عدد غرف النوم على الأقل
          </div>

          <div className="grid grid-cols-5 gap-2">

            {['', '1', '2', '3', '4'].map((rooms) => (
              <button
                key={rooms}
                type="button"
                aria-pressed={filters.minBedrooms === rooms}
                onClick={() =>
                  updateFilter('minBedrooms', rooms)
                }
                className={`rounded-xl border py-3 text-sm font-bold transition-colors ${
                  filters.minBedrooms === rooms
                    ? 'border-primary bg-primary text-white'
                    : 'border-border bg-background text-text hover:border-secondary'
                }`}
              >
                {rooms === '' ? 'الكل' : `${rooms}+`}
              </button>
            ))}

          </div>

        </div>

        {/* Area */}
        <div className="space-y-3">

          <label
            htmlFor="filter-area"
            className="flex items-center gap-2 font-bold text-text"
          >
            <Maximize size={18} className="text-secondary" />
            المساحة الدنيا
          </label>

          <select
            id="filter-area"
            value={filters.minArea}
            onChange={(event) =>
              updateFilter('minArea', event.target.value)
            }
            className={inputClass}
          >
            <option value="">أي مساحة</option>
            <option value="30">30 متر مربع</option>
            <option value="50">50 متر مربع</option>
            <option value="75">75 متر مربع</option>
            <option value="100">100 متر مربع</option>
            <option value="150">150 متر مربع</option>
          </select>

        </div>

      </div>

      {/* Features */}
      <div className="mt-7 border-t border-border pt-6">

        <h3 className="mb-4 font-bold text-text">
          المواصفات والخدمات
        </h3>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">

          {featureOptions.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              aria-pressed={filters.features.includes(key)}
              onClick={() => toggleFeature(key)}
              className={`flex items-center gap-2 rounded-xl border p-3 text-right text-sm transition-all ${
                filters.features.includes(key)
                  ? 'border-primary bg-primary text-white'
                  : 'border-border bg-background text-text hover:border-secondary'
              }`}
            >
              <Icon size={18} className="shrink-0" />
              {label}
            </button>
          ))}

        </div>

      </div>

      {/* Actions */}
      <div className="mt-7 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row">

        <button
          type="button"
          disabled={invalidPrice}
          onClick={onClose}
          className="flex-1 rounded-xl bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
        >
          عرض النتائج
        </button>

        <button
          type="button"
          onClick={() => onChange({ ...defaultFilters })}
          className="flex items-center justify-center gap-2 rounded-xl border border-border px-6 py-3 font-medium text-primary hover:border-primary"
        >
          <RotateCcw size={17} />
          إعادة ضبط الفلاتر
        </button>

      </div>

    </section>
  );
}
