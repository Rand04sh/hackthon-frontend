import {
  ArrowLeft,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Sun,
  Droplets,
  Sofa,
  ShieldCheck,
  Clock3,
  Building2,
  Heart,
} from 'lucide-react';

import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { Property } from '../../types/property';
import {
  getSession,
  isSeekerCapable,
  loadFavoriteIds,
  toggleFavorite,
} from '../../services/propertyStore';

interface PropertyCardProps {
  property: Property;
  onFavoriteChange?: (isFavorite: boolean) => void;
}

export default function PropertyCard({
  property,
  onFavoriteChange,
}: PropertyCardProps) {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteNotice, setFavoriteNotice] = useState('');
  const [favoriteBusy, setFavoriteBusy] = useState(false);

  useEffect(() => {
    let active = true;
    loadFavoriteIds().then((ids) => {
      if (active) setIsFavorite(ids.has(property.id));
    });
    return () => {
      active = false;
    };
  }, [property.id]);
  const formattedPrice = new Intl.NumberFormat('en-US').format(
    property.price
  );

  async function handleFavorite() {
    const session = getSession();
    if (!session) {
      navigate('/signup?role=seeker');
      return;
    }
    if (!isSeekerCapable(session) || favoriteBusy) {
      if (!isSeekerCapable(session)) setFavoriteNotice('المفضلة متاحة لحساب الباحث.');
      return;
    }
    setFavoriteBusy(true);
    try {
      const next = await toggleFavorite(property.id);
      setIsFavorite(next);
      onFavoriteChange?.(next);
    } catch {
      setFavoriteNotice('تعذر تحديث المفضلة. حاول مرة ثانية.');
    } finally {
      setFavoriteBusy(false);
    }
  }

  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="photo-corners relative h-56 overflow-hidden bg-background sm:h-64">

        <img
          src={property.images[0]}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-primary shadow-sm">
          {property.listingType === 'rent' ? 'للإيجار' : 'للبيع'}
        </span>

        {property.isVerified && (
          <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-text shadow-sm">
            <ShieldCheck size={14} />
            موثوق
          </span>
        )}

        <button
          type="button"
          onClick={handleFavorite}
          aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
          aria-pressed={isFavorite}
          className="absolute left-3 top-14 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-primary shadow-sm transition hover:scale-105"
        >
          <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 text-sm font-medium text-white">
          <MapPin size={16} />
          {property.city} - {property.neighborhood}
        </div>

      </div>

      {favoriteNotice && <p role="status" className="px-5 pt-3 text-xs text-muted">{favoriteNotice}</p>}

      <div className="space-y-4 p-5">

        <div>
          <div className="mb-2 flex items-center gap-1.5 text-xs text-muted">
            <Building2 size={14} />

            {property.propertyType === 'student'
              ? 'سكن طلابي'
              : 'سكن عائلي'}
          </div>

          <h2 className="text-lg font-bold leading-relaxed text-text">
            {property.title}
          </h2>
        </div>

        <div className="grid grid-cols-3 divide-x divide-x-reverse divide-border rounded-xl bg-background p-3">

          <div className="flex flex-col items-center gap-1">
            <BedDouble size={20} className="text-primary" />

            <span className="font-bold text-text">
              {property.bedrooms}
            </span>

            <span className="text-xs text-muted">
              غرف نوم
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <Bath size={20} className="text-primary" />

            <span className="font-bold text-text">
              {property.bathrooms}
            </span>

            <span className="text-xs text-muted">
              حمامات
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <Maximize size={20} className="text-primary" />

            <span className="font-bold text-text">
              {property.area}
            </span>

            <span className="text-xs text-muted">
              متر مربع
            </span>
          </div>

        </div>

        <div className="flex min-h-8 flex-wrap gap-2">

          {property.features.solarPower && (
            <span className="flex items-center gap-1 rounded-lg bg-background px-2.5 py-1 text-xs text-muted">
              <Sun size={14} className="text-secondary" />
              طاقة شمسية
            </span>
          )}

          {property.features.waterWell && (
            <span className="flex items-center gap-1 rounded-lg bg-background px-2.5 py-1 text-xs text-muted">
              <Droplets size={14} className="text-secondary" />
              بئر ماء
            </span>
          )}

          {property.features.furnished && (
            <span className="flex items-center gap-1 rounded-lg bg-background px-2.5 py-1 text-xs text-muted">
              <Sofa size={14} className="text-secondary" />
              مفروش
            </span>
          )}

        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">

          <div>
            <div className="flex flex-wrap items-baseline gap-1 font-extrabold text-primary">

              <span dir="ltr" className="text-lg sm:text-xl">
                {formattedPrice}
              </span>

              <span className="text-sm">
                {property.currency === 'USD' ? 'USD' : 'ل.س'}
              </span>

            </div>

            <span className="text-xs text-muted">
              {property.listingType === 'rent'
                ? 'شهرياً'
                : 'السعر الإجمالي'}
            </span>

          </div>

          <Link
            to={`/properties/${property.id}`}
            className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-hover"
          >
            عرض التفاصيل
            <ArrowLeft size={16} />
          </Link>

        </div>

        <div className="flex items-center gap-1.5 text-xs text-muted">
          <Clock3 size={14} />

          {property.lastConfirmedAt
            ? `آخر تأكيد: ${property.lastConfirmedAt}`
            : 'لم يتم تأكيد التوفر بعد'}
        </div>

      </div>

    </article>
  );
}
