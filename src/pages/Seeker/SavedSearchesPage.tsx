import { Link } from 'react-router-dom';
import { Bookmark, Search, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import InnerPageHeader from '../../components/layout/InnerPageHeader';
import { deleteSavedSearch, getSavedSearches } from '../../services/propertyStore';
import type { SavedSearch } from '../../services/propertyStore';

function searchPath(search: SavedSearch) {
  const params = new URLSearchParams();
  if (search.query) params.set('query', search.query);
  if (search.listingType !== 'all') params.set('listingType', search.listingType);
  if (search.propertyType !== 'all') params.set('propertyType', search.propertyType);
  if (search.filters.neighborhood !== 'all') params.set('neighborhood', search.filters.neighborhood);
  if (search.filters.minPrice) params.set('minPrice', search.filters.minPrice);
  if (search.filters.maxPrice) params.set('maxPrice', search.filters.maxPrice);
  if (search.filters.minArea) params.set('minArea', search.filters.minArea);
  if (search.filters.minBedrooms) params.set('minBedrooms', search.filters.minBedrooms);
  search.filters.features.forEach((feature) => params.append('feature', feature));
  const query = params.toString();
  return query ? `/search?${query}` : '/search';
}

export default function SavedSearchesPage() {
  const [searches, setSearches] = useState<SavedSearch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getSavedSearches()
      .then((result) => {
        if (active) setSearches(result);
      })
      .catch(() => {
        if (active) setSearches([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function removeSearch(id: string) {
    const removed = await deleteSavedSearch(id);
    if (!removed) return;
    setSearches((current) => current.filter((search) => search.id !== id));
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <InnerPageHeader />
        <header className="mb-7">
          <div className="flex items-center gap-2 text-primary"><Bookmark size={20} /><span className="text-sm font-bold">عمليات البحث المحفوظة</span></div>
          <h1 className="mt-2 text-3xl font-extrabold text-text">بحثي المحفوظ</h1>
        </header>
        {loading ? (
          <p className="py-16 text-center text-muted">جارٍ تحميل عمليات البحث…</p>
        ) : searches.length ? (
          <ul className="space-y-3">
            {searches.map((search) => (
              <li key={search.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5">
                <div>
                  <h2 className="font-bold text-text">{search.name}</h2>
                  <p className="mt-1 text-sm text-muted">
                    {[search.query, search.filters.neighborhood !== 'all' ? search.filters.neighborhood : '', search.listingType !== 'all' ? (search.listingType === 'rent' ? 'إيجار' : 'شراء') : ''].filter(Boolean).join(' · ') || 'كل العقارات'}
                  </p>
                  <time className="mt-1 block text-xs text-muted" dateTime={search.createdAt}>{new Date(search.createdAt).toLocaleDateString('ar-SY')}</time>
                </div>
                <div className="flex gap-2">
                  <Link to={searchPath(search)} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white">
                    <Search size={16} /> عرض النتائج
                  </Link>
                  <button type="button" onClick={() => removeSearch(search.id)} aria-label={`حذف ${search.name}`} className="rounded-xl border border-border p-2.5 text-muted hover:text-red-700">
                    <Trash2 size={18} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-border bg-surface px-6 py-14 text-center">
            <h2 className="text-xl font-bold text-text">ما عندك عمليات بحث محفوظة</h2>
            <p className="mt-2 text-muted">احفظ فلاتر البحث من صفحة العقارات لحتى ترجع لها بسهولة.</p>
            <Link to="/search" className="mt-5 inline-flex rounded-xl bg-primary px-5 py-3 font-bold text-white">ابدأ البحث</Link>
          </div>
        )}
      </div>
    </main>
  );
}
