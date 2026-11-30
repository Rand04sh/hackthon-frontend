import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowLeft, ImagePlus, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import ThemeToggle from '../../components/common/ThemeToggle';
import { useTheme } from '../../app/theme';
import LocationPicker, { type PropertyLocation } from './LocationPicker';
import { createProperty, getSession } from '../../services/propertyStore';
import type { PropertyFeatures } from '../../types/property';
import './add-property.css';

const photoSlots = [
  { label: 'واجهة العقار', hint: 'صورة خارجية واضحة' },
  { label: 'غرفة المعيشة', hint: 'زاوية واسعة للصالة' },
  { label: 'المطبخ', hint: 'أظهر التجهيزات والمساحة' },
  { label: 'غرفة النوم', hint: 'صورة بإضاءة جيدة' },
];

type SelectedPhoto = {
  file: File;
  preview: string;
};

const regions = ['الزقزقانية', 'الدعتور'];
const amenities = ['شرفة', 'مصعد', 'موقف سيارة', 'مفروش', 'تدفئة', 'حديقة',
  'طاقة شمسية', 'مواصلات مؤمّنة', 'قريب من الجامعة'];

export default function AddPropertyPage() {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const [offerType, setOfferType] = useState('');
  const [photos, setPhotos] = useState<Array<SelectedPhoto | null>>(() => Array(photoSlots.length).fill(null));
  const [location, setLocation] = useState<PropertyLocation | null>(null);
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const previewUrls = useRef<Array<string | null>>([]);

  useEffect(() => () => {
    previewUrls.current.forEach((url) => {
      if (url) URL.revokeObjectURL(url);
    });
  }, []);

  function handlePhotoChange(index: number, event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;

    const previousUrl = previewUrls.current[index];
    if (previousUrl) URL.revokeObjectURL(previousUrl);

    const preview = URL.createObjectURL(file);
    previewUrls.current[index] = preview;
    setPhotos((current) => current.map((photo, photoIndex) =>
      photoIndex === index ? { file, preview } : photo,
    ));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    if (!location) {
      setNotice('حدد موقع العقار على الخريطة قبل متابعة الإعلان.');
      return;
    }
    const session = getSession();
    if (!session || session.role !== 'owner') {
      setNotice('إضافة العقارات متاحة لحسابات أصحاب العقارات فقط.');
      return;
    }
    const form = event.currentTarget;
    const formData = new FormData(form);
    const offerTypeValue = String(formData.get('transactionType') ?? 'rent');
    const propertyTypeValue = String(formData.get('propertyType') ?? 'family');
    const amenitiesValues = formData.getAll('amenities').map(String);
    const features: PropertyFeatures = {
      solarPower: amenitiesValues.includes('طاقة شمسية'),
      waterWell: false,
      furnished: amenitiesValues.includes('مفروش'),
      elevator: amenitiesValues.includes('مصعد'),
      nearUniversity: amenitiesValues.includes('قريب من الجامعة'),
      nearTransportation: false,
      transportProvided: amenitiesValues.includes('مواصلات مؤمّنة'),
      internet: false,
    };

    const payload = new FormData();
    const append = (key: string, value: unknown) => {
      if (value !== undefined && value !== null && value !== '') {
        payload.append(key, String(value));
      }
    };
    append('title', formData.get('title'));
    append('description', formData.get('description'));
    append('propertyType', propertyTypeValue === 'student' ? 'student' : 'family');
    append('listingType', offerTypeValue === 'sale' ? 'sale' : 'rent');
    append('neighborhood', formData.get('region'));
    append('address', formData.get('address'));
    append('availableFrom', formData.get('availableFrom'));
    append('price', formData.get('price'));
    append('currency', String(formData.get('currency')) === 'USD' ? 'USD' : 'SYP');
    append('pricePeriod', formData.get('pricePeriod'));
    append('bedrooms', formData.get('bedrooms'));
    append('bathrooms', formData.get('bathrooms'));
    append('floor', Number(String(formData.get('floor') ?? '0').replace(/\D/g, '') || 0));
    append('ownerPhone', formData.get('phone'));
    append('latitude', location[0]);
    append('longitude', location[1]);
    for (const [key, value] of Object.entries(features)) {
      payload.append(key, value ? 'true' : 'false');
    }

    let hasImages = false;
    for (let index = 0; index < photoSlots.length; index += 1) {
      const file = formData.get(`photo-${index + 1}`);
      if (file instanceof File && file.size > 0) {
        payload.append('images', file);
        hasImages = true;
      }
    }
    if (!hasImages) {
      setNotice('أضف صورة واحدة على الأقل قبل متابعة الإعلان.');
      return;
    }
    const ownershipDocument = formData.get('ownershipDocument');
    if (ownershipDocument instanceof File && ownershipDocument.size > 0) {
      payload.append('documents', ownershipDocument);
    }

    setSaving(true);
    setNotice('');
    try {
      await createProperty(payload);
    } catch (error) {
      setNotice(
        error instanceof Error && error.message
          ? error.message
          : 'تعذّر حفظ الإعلان. جرّب مرة تانية.',
      );
      return;
    } finally {
      setSaving(false);
    }
    navigate('/my-properties');
  }

  return (
    <main className="property-form-page">
      <div className="property-form-shell">
        <header className="property-form-header">
          <Link to="/" className="property-form-brand" aria-label="شفاف - الرئيسية">
            <img
              src={theme === 'dark' ? '/brand/shafaf-dark-transparent.png' : '/brand/shafaf-light-transparent.png'}
              alt=""
            />
          </Link>
          <div className="property-form-heading">
            <span className="auth-eyebrow">لأصحاب العقارات</span>
            <h1>أضف عقارك</h1>
            <p>أدخل التفاصيل والصور ليأخذ الباحثون فكرة واضحة عن منزلك.</p>
          </div>
          <div className="property-form-actions">
            <ThemeToggle />
            <Link to="/" className="property-home-link">الرئيسية</Link>
          </div>
        </header>

        <p className="property-demo-note" role="note">
          تُرفع صور الإعلان ووثيقة إثبات الملكية إلى الخادم عند الحفظ.
        </p>

        <form className="property-form" onSubmit={handleSubmit}>
          <section className="property-form-card">
            <div className="property-section-heading">
              <span>01</span>
              <div>
                <h2>تفاصيل العقار</h2>
                <p>معلومات أساسية تساعد الباحثين على العثور عليه.</p>
              </div>
            </div>
            <div className="property-fields">
              <label className="property-field property-field--full">
                <span>عنوان الإعلان</span>
                <input name="title" type="text" placeholder="مثال: شقة واسعة بإطلالة بحرية" required />
              </label>
              <label className="property-field">
                <span>نوع العقار</span>
                <select name="propertyType" defaultValue="" required>
                  <option value="" disabled>اختر نوع العقار</option>
                  <option value="student">سكن طلابي</option>
                  <option value="family">سكن عائلي</option>
                </select>
              </label>
              <label className="property-field">
                <span>نوع العرض</span>
                <select
                  name="transactionType"
                  value={offerType}
                  onChange={(event) => setOfferType(event.currentTarget.value)}
                  required
                >
                  <option value="" disabled>إيجار أم بيع؟</option>
                  <option value="rent">للإيجار</option>
                  <option value="sale">للبيع</option>
                </select>
              </label>
              <label className="property-field">
                <span>المنطقة</span>
                <select name="region" defaultValue="" required>
                  <option value="" disabled>اختر المنطقة</option>
                  {regions.map((region) => <option key={region} value={region}>{region}</option>)}
                </select>
              </label>
              <label className="property-field">
                <span>المساحة (م²)</span>
                <input name="area" type="number" min="1" inputMode="numeric" placeholder="مثال: 120" required />
              </label>
              <label className="property-field property-field--full">
                <span>الشارع أو أقرب معلم</span>
                <input name="address" type="text" placeholder="اسم الشارع أو معلم قريب" required />
              </label>
              <label className="property-field">
                <span>سيكون متوفراً بتاريخ (اختياري)</span>
                <input name="availableFrom" type="date" />
              </label>
            </div>
          </section>

          <section className="property-form-card">
            <div className="property-section-heading">
              <span>02</span>
              <div>
                <h2>السعر ومواصفات المنزل</h2>
                <p>أضف السعر والتفاصيل العملية للعقار.</p>
              </div>
            </div>
            <div className="property-fields">
              <label className="property-field">
                <span>السعر{offerType === 'rent' ? ' الشهري' : offerType === 'sale' ? ' الكامل' : ''}</span>
                <input name="price" type="number" min="1" inputMode="decimal" placeholder="أدخل السعر" required />
              </label>
              <label className="property-field">
                <span>العملة</span>
                <select name="currency" defaultValue="USD">
                  <option value="USD">دولار أمريكي (USD)</option>
                  <option value="SYP">ليرة سورية (SYP)</option>
                </select>
              </label>
              {offerType === 'rent' && (
                <label className="property-field">
                  <span>فترة الإيجار</span>
                  <select name="pricePeriod" defaultValue="monthly">
                    <option value="monthly">شهري</option>
                    <option value="yearly">سنوي</option>
                  </select>
                </label>
              )}
              {offerType === 'sale' && <input type="hidden" name="pricePeriod" value="total" />}
              <label className="property-field">
                <span>عدد غرف النوم</span>
                <input name="bedrooms" type="number" min="0" inputMode="numeric" defaultValue="1" required />
              </label>
              <label className="property-field">
                <span>عدد الحمامات</span>
                <input name="bathrooms" type="number" min="0" inputMode="numeric" defaultValue="1" required />
              </label>
              <label className="property-field">
                <span>الطابق</span>
                <input name="floor" type="text" placeholder="مثال: الثاني أو أرضي" />
              </label>
            </div>
          </section>

          <section className="property-form-card">
            <div className="property-section-heading">
              <span>03</span>
              <div>
                <h2>صور العقار</h2>
                <p>أضف أربع صور واضحة للواجهة والغرف. كل صورة مطلوبة.</p>
              </div>
            </div>
            <div className="property-photo-grid">
              {photoSlots.map((slot, index) => (
                <label className="property-photo-slot" key={slot.label}>
                  <input
                    type="file"
                    name={`photo-${index + 1}`}
                    accept="image/*"
                    aria-label={slot.label}
                    required
                    onChange={(event) => handlePhotoChange(index, event)}
                  />
                  {photos[index]
                    ? <img className="photo-corners property-photo-preview" src={photos[index]?.preview} alt={`معاينة صورة ${slot.label}`} />
                    : <span className="property-photo-placeholder"><ImagePlus size={24} aria-hidden="true" /></span>}
                  <span className="property-photo-copy">
                    <strong>{slot.label}</strong>
                    <small>{photos[index] ? 'اضغط لاستبدال الصورة' : slot.hint}</small>
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="property-form-card">
            <div className="property-section-heading">
              <span>04</span>
              <div>
                <h2>موقع العقار</h2>
                <p>اضغط على الخريطة لوضع الدبوس في موقع المنزل.</p>
              </div>
            </div>
            <LocationPicker location={location} onLocationChange={setLocation} />
            <div className="property-map-caption">
              <MapPin size={17} aria-hidden="true" />
              {location
                ? <span>الموقع المحدد: {location[0].toFixed(5)}, {location[1].toFixed(5)}</span>
                : <span>لم يتم تحديد موقع بعد</span>}
            </div>
          </section>

          <section className="property-form-card">
            <div className="property-section-heading">
              <span>05</span>
              <div>
                <h2>وصف ومزايا العقار</h2>
                <p>صف ما يميز المنزل واختر التجهيزات المتوفرة.</p>
              </div>
            </div>
            <div className="property-fields">
              <label className="property-field property-field--full">
                <span>وصف العقار</span>
                <textarea
                  name="description"
                  rows={5}
                  minLength={20}
                  placeholder="اكتب وصفاً واضحاً عن حالة المنزل، الإضاءة، الإطلالة، والخدمات القريبة..."
                  required
                />
              </label>
              <fieldset className="property-amenities property-field--full">
                <legend>المزايا المتوفرة</legend>
                <div>
                  {amenities.map((amenity) => (
                    <label className="property-check" key={amenity}>
                      <input type="checkbox" name="amenities" value={amenity} />
                      <span>{amenity}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="property-field property-field--full">
                <span>رقم التواصل</span>
                <input name="phone" type="tel" autoComplete="tel" placeholder="+963 ..." required />
              </label>
            </div>
          </section>

          <section className="property-form-card">
            <div className="property-section-heading">
              <span>06</span>
              <div>
                <h2>وثيقة إثبات الملكية</h2>
              </div>
            </div>
            <label className="property-field">
              <span>أرفق ملف PDF أو صورة JPG أو PNG (حتى ٥ ميغابايت)</span>
              <input name="ownershipDocument" type="file" accept=".pdf,.jpg,.jpeg,.png" disabled={saving} />
            </label>
          </section>

          {notice && <p className="property-form-notice" role="status">{notice}</p>}
          <div className="property-form-submit">
            <p>راجع المعلومات قبل متابعة الإعلان.</p>
            <button type="submit" className="button button--primary" disabled={saving}>{saving ? 'عم يتم الحفظ…' : 'معاينة الإعلان'} <ArrowLeft size={18} /></button>
          </div>
        </form>
      </div>
    </main>
  );
}
