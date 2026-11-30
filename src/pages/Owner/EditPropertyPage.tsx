import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import InnerPageHeader from '../../components/layout/InnerPageHeader';
import { getSavedProperties, getSession, updateSavedProperty } from '../../services/propertyStore';

export default function EditPropertyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const session = getSession();
  const property = getSavedProperties().find((item) =>
    item.id === id && item.owner.id === session?.email,
  );
  const [notice, setNotice] = useState('');

  if (!property) {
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

  const propertyId = property.id;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const price = Number(data.get('price'));
    if (!Number.isFinite(price) || price <= 0) {
      setNotice('أدخل سعراً صحيحاً أكبر من صفر.');
      return;
    }

    const updated = updateSavedProperty(propertyId, {
      title: String(data.get('title') ?? '').trim(),
      description: String(data.get('description') ?? '').trim(),
      price,
      currency: String(data.get('currency')) === 'USD' ? 'USD' : 'SYP',
    });
    if (!updated) {
      setNotice('تعذر حفظ التعديلات. حاول مرة ثانية.');
      return;
    }
    navigate('/my-properties', { state: { notice: 'تم حفظ التعديلات وإرسال الإعلان للمراجعة من جديد.' } });
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <InnerPageHeader />
        <section className="rounded-2xl border border-border bg-surface p-5 sm:p-8">
          <p className="text-sm font-bold text-primary">تعديل الإعلان</p>
          <h1 className="mt-1 text-2xl font-extrabold text-text">{property.title}</h1>
          <p className="mt-2 text-sm text-muted">بعد تعديل الإعلان، سيرجع قيد التحقق قبل نشر التغييرات.</p>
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
              <select name="currency" defaultValue={property.currency} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-text outline-none focus:border-primary">
                <option value="SYP">ليرة سورية (SYP)</option>
                <option value="USD">دولار أمريكي (USD)</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-text">وصف العقار</span>
              <textarea name="description" rows={5} minLength={20} maxLength={2000} defaultValue={property.description} required className="w-full rounded-xl border border-border bg-background p-4 text-text outline-none focus:border-primary" />
            </label>
            {notice && <p role="alert" className="text-sm text-red-700">{notice}</p>}
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="rounded-xl bg-primary px-5 py-3 font-bold text-white hover:bg-primary-hover">حفظ وإرسال للمراجعة</button>
              <Link to="/my-properties" className="rounded-xl border border-border px-5 py-3 font-bold text-text">إلغاء</Link>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
