import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { Building2, CircleCheck, Clock3, Plus, Pencil, Pause, RotateCcw, Trash2 } from 'lucide-react';
import InnerPageHeader from '../../components/layout/InnerPageHeader';
import {
  deleteProperty,
  getMyProperties,
  setPropertyAvailability,
} from '../../services/propertyStore';
import type { Property, PropertyStatus } from '../../types/property';

const statusLabels: Record<PropertyStatus, string> = {
  active: 'منشور',
  pending: 'قيد التحقق',
  rejected: 'مرفوض',
  expired: 'منتهي',
  unavailable: 'متوقف مؤقتاً',
};

const statusStyles: Record<PropertyStatus, string> = {
  active: 'bg-green-100 text-green-800',
  pending: 'bg-amber-100 text-amber-800',
  rejected: 'bg-red-100 text-red-800',
  expired: 'bg-gray-100 text-gray-700',
  unavailable: 'bg-gray-100 text-gray-700',
};

const verificationLabels: Record<string, string> = {
  unsubmitted: 'إثبات الملكية: لم يُرفع بعد',
  pending: 'إثبات الملكية: قيد المراجعة',
  approved: 'إثبات الملكية: موثّق',
  rejected: 'إثبات الملكية: مرفوض',
};

export default function OwnerDashboard() {
  const location = useLocation();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const activeCount = properties.filter((property) => property.status === 'active').length;
  const pendingCount = properties.filter((property) => property.status === 'pending').length;
  const notice = (location.state as { notice?: string } | null)?.notice;

  useEffect(() => {
    let active = true;
    getMyProperties({ limit: 100 })
      .then((response) => {
        if (!active) return;
        setProperties(response.data);
        setLoadError('');
      })
      .catch(() => {
        if (!active) return;
        setProperties([]);
        setLoadError('تعذر تحميل إعلاناتك. تأكد من تشغيل الباك إند وحاول مرة ثانية.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function changeAvailability(property: Property) {
    const nextStatus = property.status === 'active' ? 'unavailable' : 'active';
    try {
      const updated = await setPropertyAvailability(property.id, nextStatus);
      setProperties((current) => current.map((item) =>
        item.id === property.id ? { ...item, ...updated } : item,
      ));
    } catch {
      setLoadError('تعذر تحديث حالة الإعلان. حاول مرة ثانية.');
    }
  }

  async function removeProperty(property: Property) {
    if (deletingId) return;
    const confirmed = window.confirm(
      `هل أنت متأكد من حذف الإعلان "${property.title}"؟ لا يمكن التراجع عن هذا الإجراء.`,
    );
    if (!confirmed) return;
    setDeletingId(property.id);
    setLoadError('');
    try {
      await deleteProperty(property.id);
      setProperties((current) => current.filter((item) => item.id !== property.id));
    } catch {
      setLoadError('تعذر حذف الإعلان. حاول مرة ثانية.');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <InnerPageHeader />
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-primary">مساحة المالك</p>
            <h1 className="mt-1 text-3xl font-extrabold text-text">إعلاناتي</h1>
            <p className="mt-2 text-sm text-muted">تابع حالة إعلاناتك وعدّل تفاصيلها.</p>
          </div>
          {notice && <p role="status" className="mb-5 rounded-xl bg-green-50 p-4 text-sm font-bold text-green-800">{notice}</p>}
          <Link to="/add-property" className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-white hover:bg-primary-hover">
            <Plus size={18} /> أضف عقاراً
          </Link>
        </div>

        <div className="mb-7 grid gap-4 sm:grid-cols-3">
          <StatCard label="كل الإعلانات" value={properties.length} icon={<Building2 size={20} />} />
          <StatCard label="منشورة" value={activeCount} icon={<CircleCheck size={20} />} />
          <StatCard label="قيد التحقق" value={pendingCount} icon={<Clock3 size={20} />} />
        </div>

        {loadError && <p role="alert" className="mb-5 rounded-xl bg-red-50 p-4 text-sm font-bold text-red-800">{loadError}</p>}

        {loading ? (
          <p className="py-16 text-center text-muted">جارٍ تحميل إعلاناتك…</p>
        ) : properties.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface px-6 py-14 text-center">
            <h2 className="text-xl font-bold text-text">ما عندك إعلانات لسا</h2>
            <p className="mt-2 text-muted">أضف أول عقار وبتقدر تتابع مراجعته من هون.</p>
            <Link to="/add-property" className="mt-5 inline-flex rounded-xl bg-primary px-5 py-3 font-bold text-white">إضافة عقار</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {properties.map((property) => (
              <article key={property.id} className="grid gap-5 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-[200px_1fr] sm:p-5">
                <Link to={`/properties/${property.id}`} className="photo-corners block overflow-hidden">
                  <img src={property.images[0]} alt={property.title} className="h-44 w-full object-cover" />
                </Link>
                <div className="flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <Link to={`/properties/${property.id}`} className="text-lg font-bold text-text hover:text-primary">{property.title}</Link>
                        <p className="mt-1 text-sm text-muted">{property.neighborhood} · {property.city}</p>
                      </div>
                      <div>
                        <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyles[property.status]}`}>
                          {statusLabels[property.status]}
                        </span>
                        {property.verificationStatus && (
                          <p className="mt-1 text-xs text-muted">
                            {verificationLabels[property.verificationStatus]}
                          </p>
                        )}
                      </div>
                    </div>
                    {property.status === 'rejected' && property.rejectionReason && (
                      <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-800">
                        <strong>سبب الرفض:</strong> {property.rejectionReason}
                      </p>
                    )}
                    {property.status === 'pending' && (
                      <p className="mt-3 text-sm text-muted">هذا الإعلان قديم وما زال بانتظار المراجعة.</p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link to={`/properties/${property.id}#ownership-documents`} className="inline-flex items-center rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-text hover:border-primary">إثبات الملكية</Link>
                    <Link to={`/my-properties/${property.id}/edit`} className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-text hover:border-primary">
                      <Pencil size={16} /> تعديل التفاصيل
                    </Link>
                    {(property.status === 'active' || property.status === 'unavailable') && (
                      <button type="button" onClick={() => changeAvailability(property)} className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-text hover:border-primary">
                        {property.status === 'active' ? <Pause size={16} /> : <RotateCcw size={16} />}
                        {property.status === 'active' ? 'إيقاف مؤقت' : 'إعادة النشر'}
                      </button>
                    )}
                    <button type="button" onClick={() => removeProperty(property)} disabled={deletingId === property.id}
                      className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-bold text-red-700 hover:border-red-400 disabled:opacity-60">
                      <Trash2 size={16} /> {deletingId === property.id ? 'عم يتم الحذف…' : 'حذف الإعلان'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

function StatCard({ label, value, icon }: { label: string; value: number; icon: ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-5">
      <div>
        <p className="text-sm text-muted">{label}</p>
        <p className="mt-1 text-2xl font-extrabold text-text">{value}</p>
      </div>
      <span className="rounded-xl bg-primary/10 p-3 text-primary">{icon}</span>
    </div>
  );
}
