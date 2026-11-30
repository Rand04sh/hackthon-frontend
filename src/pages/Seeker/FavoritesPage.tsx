import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import InnerPageHeader from '../../components/layout/InnerPageHeader';
import PropertyCard from '../../components/property/PropertyCard';
import { apiRequest } from '../../services/apiClient';
import type { Property } from '../../types/property';

export default function FavoritesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    apiRequest<{ data: Property[] }>('/favorites')
      .then((response) => {
        if (active) setProperties(response.data);
      })
      .catch(() => {
        if (active) setLoadError('تعذر تحميل المفضلة. حاول مرة ثانية.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <InnerPageHeader />
        <header className="mb-7">
          <div className="flex items-center gap-2 text-primary"><Heart size={20} /><span className="text-sm font-bold">قائمتك الخاصة</span></div>
          <h1 className="mt-2 text-3xl font-extrabold text-text">العقارات المفضلة</h1>
          <p className="mt-2 text-sm text-muted">احفظ العقارات التي تهمك وارجع لها بأي وقت.</p>
        </header>
        {loadError && <p role="alert" className="mb-5 rounded-xl bg-red-50 p-4 text-sm font-bold text-red-800">{loadError}</p>}
        {loading ? (
          <p className="py-16 text-center text-muted">جارٍ تحميل المفضلة…</p>
        ) : properties.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onFavoriteChange={(isFavorite) => {
                  if (!isFavorite) setProperties((current) => current.filter((item) => item.id !== property.id));
                }}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-surface px-6 py-14 text-center">
            <Heart className="mx-auto text-secondary" size={40} />
            <h2 className="mt-4 text-xl font-bold text-text">ما حفظت عقارات لسا</h2>
            <p className="mt-2 text-muted">اضغط على رمز القلب بأي بطاقة عقار حتى تضيفه لهون.</p>
            <Link to="/search" className="mt-5 inline-flex rounded-xl bg-primary px-5 py-3 font-bold text-white">استكشف العقارات</Link>
          </div>
        )}
      </div>
    </main>
  );
}
