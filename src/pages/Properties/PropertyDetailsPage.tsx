import { useEffect, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import InnerPageHeader from '../../components/layout/InnerPageHeader';
import ReviewSection from '../../components/property/ReviewSection';
import LocationPicker from '../AddProperty/LocationPicker';
import { latakiaCenter } from '../../types/property';
import OwnershipDocuments from '../../components/property/OwnershipDocuments';
import {
  createPropertyReport,
  getProperty,
  getSession,
  isSeekerCapable,
} from '../../services/propertyStore';
import type { Property } from '../../types/property';

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const session = getSession();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(() => Boolean(id));
  const [notFound, setNotFound] = useState(() => !id);
  const [reportNotice, setReportNotice] = useState('');
  const [showReportForm, setShowReportForm] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;
    getProperty(id)
      .then((result) => {
        if (active) setProperty(result);
      })
      .catch(() => {
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-background px-4 py-8">
        <div className="mx-auto max-w-5xl"><InnerPageHeader />
          <p className="py-16 text-center text-muted">جارٍ تحميل الإعلان…</p>
        </div>
      </main>
    );
  }

  if (!property || notFound || (property.status !== 'active' && property.owner.id !== session?.id && session?.role !== 'admin')) {
    return (
      <main className="min-h-screen bg-background px-4 py-8">
        <div className="mx-auto max-w-5xl"><InnerPageHeader />
          <div className="rounded-2xl border border-border bg-surface p-8 text-center">
            <h1 className="text-xl font-bold text-text">العقار غير موجود أو غير متاح</h1>
            <Link to="/search" className="mt-4 inline-block font-bold text-primary">العودة إلى البحث</Link>
          </div>
        </div>
      </main>
    );
  }

  const features = [
    { enabled: property.features.solarPower, label: 'طاقة شمسية' },
    { enabled: property.features.transportProvided, label: 'مواصلات مؤمّنة' },
    { enabled: property.features.nearUniversity, label: 'قريب من الجامعة' },
  ].filter(({ enabled }) => enabled);
  const availableFrom = property.availableFrom;
  const location = property.location;
  const mapUrl = location
    ? 'https://www.openstreetmap.org/?mlat=' + location[0] + '&mlon=' + location[1] + '#map=17/' + location.join('/')
    : 'https://www.openstreetmap.org/#map=13/' + latakiaCenter.join('/');

  async function submitReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const sent = await createPropertyReport(property!.id, String(formData.get('reason') ?? ''));
    if (!sent) {
      setReportNotice('تعذر إرسال البلاغ. تأكد من تسجيل الدخول كمستخدم باحث.');
      return;
    }
    setShowReportForm(false);
    setReportNotice('وصل بلاغك لفريق الإدارة، شكراً لمساعدتنا.');
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <InnerPageHeader />
        <Link to="/search" className="mb-5 inline-flex text-sm font-bold text-primary">← العودة إلى البحث</Link>
        <article className="overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="grid lg:grid-cols-[1.15fr_.85fr]">
            <img src={property.images[0]} alt={property.title} className="photo-corners h-72 w-full object-cover sm:h-96 lg:h-full" />
            <div className="p-6 sm:p-8">
              <span className="mb-3 inline-block rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">
                للإيجار
              </span>
              <h1 className="text-3xl font-extrabold text-text">{property.title}</h1>
              {property.status === 'pending' && (
                <p className="mt-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">قيد المراجعة — إعلان قديم بانتظار إكمال مراجعة الإدارة</p>
              )}
              {property.status === 'rejected' && property.rejectionReason && (
                <p className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-800"><strong>سبب الرفض:</strong> {property.rejectionReason}</p>
              )}
              <p className="mt-2 text-muted">{property.city} - {property.neighborhood}</p>
              {availableFrom && (
                <p className="mt-3 text-sm font-bold text-primary">
                  متوفر ابتداءً من <time dateTime={availableFrom} dir="ltr">{availableFrom}</time>
                </p>
              )}
              <p className="mt-5 leading-8 text-text">{property.description}</p>
              {features.length > 0 && (
                <ul aria-label="مزايا العقار" className="mt-4 flex flex-wrap gap-2">
                  {features.map(({ label }) => <li key={label} className="rounded-lg bg-background px-3 py-1 text-sm">{label}</li>)}
                </ul>
              )}
              <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl bg-background p-4 text-center sm:grid-cols-4">
                <div><strong>{property.bedrooms}</strong><p className="text-xs text-muted">غرف نوم</p></div>
                <div><strong>{property.bathrooms}</strong><p className="text-xs text-muted">حمامات</p></div>
                <div><strong>{property.area}</strong><p className="text-xs text-muted">م²</p></div>
                {property.floor != null && (
                  <div><strong>{property.floor}</strong><p className="text-xs text-muted">الطابق</p></div>
                )}
              </div>
              <div className="mt-6 border-t border-border pt-5">
                <strong className="text-2xl text-primary" dir="ltr">{property.price.toLocaleString('en-US')} ل.س</strong>
                <p className="mt-3 font-bold text-text">صاحب الإعلان: {property.owner.name}</p>
                <a href={`tel:${property.owner.phone}`} className="mt-3 inline-flex rounded-xl bg-primary px-5 py-3 font-bold text-white">
                  اتصل بصاحب الإعلان · {property.owner.phone || 'غير متوفر'}
                </a>
              </div>
            </div>
          </div>
        </article>

        <section aria-labelledby="property-location" className="mt-6 space-y-3 rounded-2xl border border-border bg-surface p-5">
          <h2 id="property-location" className="text-xl font-bold text-text">موقع العقار</h2>
          {property.address && <p className="text-muted">{property.address}</p>}
          {!location && <p className="text-sm text-muted">الخريطة بتعرض اللاذقية بشكل عام. الموقع الدقيق للعقار غير محدّد.</p>}
          <LocationPicker key={property.id} location={location ?? null} />
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-xl border border-border px-4 py-2 text-sm font-bold text-primary hover:border-primary">
            افتح الموقع على الخريطة
          </a>
        </section>

        {(session?.role === 'admin' || (session?.role === 'owner' && property.owner.id === session.id)) && (
          <OwnershipDocuments key={property.id} propertyId={property.id} canUpload={session.role === 'owner'} isAdmin={session.role === 'admin'} verificationStatus={property.verificationStatus} />
        )}

        <div className="mt-6 grid gap-5">
          <ReviewSection targetType="property" targetId={property.id} title="تقييم العقار وتعليقات الباحثين" />
          <ReviewSection targetType="owner" targetId={property.owner.id} title={`تقييم صاحب الإعلان · ${property.owner.name}`} />
        </div>

        {isSeekerCapable(session) && (
          <section className="mt-5 rounded-2xl border border-border bg-surface p-5">
            {showReportForm ? (
              <form onSubmit={submitReport} className="space-y-3">
                <label className="block">
                  <span className="mb-2 block text-sm font-bold text-text">سبب البلاغ</span>
                  <textarea name="reason" rows={3} minLength={5} maxLength={1000} required placeholder="اكتب تفاصيل المشكلة..." className="w-full rounded-xl border border-border bg-background p-3 text-text outline-none focus:border-primary" />
                </label>
                <div className="flex gap-2">
                  <button type="submit" className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white">إرسال البلاغ</button>
                  <button type="button" onClick={() => setShowReportForm(false)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-text">إلغاء</button>
                </div>
              </form>
            ) : (
              <button type="button" onClick={() => setShowReportForm(true)} className="text-sm font-bold text-red-700 underline">الإبلاغ عن مشكلة بهذا الإعلان</button>
            )}
            {reportNotice && <p role="status" className="mt-3 text-sm text-muted">{reportNotice}</p>}
          </section>
        )}
      </div>
    </main>
  );
}
