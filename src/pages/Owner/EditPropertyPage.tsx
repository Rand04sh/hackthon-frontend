import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import InnerPageHeader from '../../components/layout/InnerPageHeader';
import {
  getProperty,
  getSession,
  updateProperty,
} from '../../services/propertyStore';
import type { Property } from '../../types/property';

export default function EditPropertyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const session = getSession();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(() => Boolean(id));
  const [notFound, setNotFound] = useState(() => !id);
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;
    getProperty(id)
      .then((result) => {
        if (!active) return;
        if (result.owner.id !== session?.id && session?.role !== 'admin') {
          setNotFound(true);
          return;
        }
        setProperty(result);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-background px-4 py-8">
        <div className="mx-auto max-w-3xl"><InnerPageHeader />
          <p className="py-16 text-center text-muted">جارٍ تحميل الإعلان…</p>
        </div>
      </main>
    );
  }

  if (!property || notFound) {
    return (
      <main className="min-h-screen bg-background px-4 py-8">
        <div className="mx-auto max-w-3xl"><InnerPageHeader />
          <div className="rounded-2xl border border-border bg-surface p-8 text-center">
            <h1 className="text-xl font-bold text-text">الإعلان غير موجود</h1>
            <Link to="/my-properties" className="mt-4 inline-block font-bold text-primary">العودة لإعلاناتي</Link>
          </div>
        </div>
      </main>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const data = new FormData(event.currentTarget);
    const title = String(data.get('title') ?? '').trim();
    const description = String(data.get('description') ?? '').trim();
    const price = Number(data.get('price'));
    if (!title || description.length < 20 || !Number.isFinite(price) || price <= 0) {
      setNotice('تأكد من العنوان والوصف (20 حرفاً على الأقل) والسعر الصحيح.');
      return;
    }
    const areaRaw = String(data.get('area') ?? '').trim();
    const area = areaRaw === '' ? undefined : Number(areaRaw);
    if (area !== undefined && (!Number.isFinite(area) || area < 0)) {
      setNotice('أدخل مساحة صحيحة بالمتر المربع.');
      return;
    }
    const floorRaw = String(data.get('floor') ?? '').trim();
    const floor = floorRaw === '' ? undefined : Number(floorRaw);
    if (floor !== undefined && (!Number.isInteger(floor) || floor < -10 || floor > 300)) {
      setNotice('أدخل الطابق كرقم صحيح بين -10 و300.');
      return;
    }

    setSaving(true);
    setNotice('');
    try {
      await updateProperty(property!.id, {
        title,
        description,
        price,
        currency: 'SYP',
        area,
        floor,
      });
    } catch (error) {
      setNotice(error instanceof Error && error.message ? error.message : 'تعذر حفظ التعديلات. حاول مرة ثانية.');
      setSaving(false);
      return;
    }
    setSaving(false);
    navigate('/my-properties', { state: { notice: 'تم حفظ التعديلات على إعلانك.' } });
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <InnerPageHeader />
        <section className="rounded-2xl border border-border bg-surface p-5 sm:p-8">
          <p className="text-sm font-bold text-primary">تعديل الإعلان</p>
          <h1 className="mt-1 text-2xl font-extrabold text-text">{property.title}</h1>
          <p className="mt-2 text-sm text-muted">تبقى حالة نشر الإعلان كما هي بعد حفظ التعديلات.</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-text">عنوان الإعلان</span>
              <input name="title" defaultValue={property.title} maxLength={120} required className="w-full rounded-xl border border-border bg-background px-4 py-3 text-text outline-none focus:border-primary" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-text">السعر</span>
              <input name="price" type="number" min="1" defaultValue={property.price} required className="w-full rounded-xl border border-border bg-background px-4 py-3 text-text outline-none focus:border-primary" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-text">العملة</span>
              <input type="text" value="ليرة سورية (SYP)" disabled readOnly className="w-full rounded-xl border border-border bg-background px-4 py-3 text-text outline-none" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-text">المساحة (م²)</span>
              <input name="area" type="number" min="0" step="0.01" defaultValue={property.area ?? ''} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-text outline-none focus:border-primary" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-text">الطابق (اختياري)</span>
              <input name="floor" type="number" min="-10" max="300" step="1" defaultValue={property.floor ?? ''} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-text outline-none focus:border-primary" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-text">وصف العقار</span>
              <textarea name="description" rows={5} minLength={20} maxLength={2000} defaultValue={property.description} required className="w-full rounded-xl border border-border bg-background p-4 text-text outline-none focus:border-primary" />
            </label>
            {notice && <p role="alert" className="text-sm text-red-700">{notice}</p>}
            <div className="flex flex-wrap gap-3">
              <button type="submit" disabled={saving} className="rounded-xl bg-primary px-5 py-3 font-bold text-white hover:bg-primary-hover disabled:opacity-60">{saving ? 'جارٍ الحفظ…' : 'حفظ التعديلات'}</button>
              <Link to="/my-properties" className="rounded-xl border border-border px-5 py-3 font-bold text-text">إلغاء</Link>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
