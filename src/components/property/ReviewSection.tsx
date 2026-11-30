import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import {
  getReviews,
  getSession,
  isSeekerCapable,
  saveReview,
  type PropertyReview,
} from '../../services/propertyStore';

interface ReviewSectionProps {
  targetType: PropertyReview['targetType'];
  targetId: string;
  title: string;
}

export default function ReviewSection({ targetType, targetId, title }: ReviewSectionProps) {
  const session = getSession();
  const [reviews, setReviews] = useState<PropertyReview[]>([]);
  const [avgRating, setAvgRating] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const ownReview = reviews.find((review) => review.authorEmail === session?.email);
  const [rating, setRating] = useState(ownReview?.rating ?? 5);
  const [comment, setComment] = useState(ownReview?.comment ?? '');
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const average = avgRating ?? (reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0);

  useEffect(() => {
    let active = true;
    getReviews(targetType, targetId)
      .then((result) => {
        if (!active) return;
        setReviews(result.reviews);
        setAvgRating(result.avgRating);
        const own = result.reviews.find((review) => review.authorEmail === session?.email);
        if (own) {
          setRating(own.rating);
          setComment(own.comment);
        }
      })
      .catch(() => {
        if (active) {
          setReviews([]);
          setAvgRating(null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetType, targetId]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    if (comment.trim().length < 5) {
      setNotice('التعليق لازم يكون 5 أحرف على الأقل.');
      return;
    }
    setSaving(true);
    const saved = await saveReview(targetType, targetId, rating, comment);
    setSaving(false);
    if (!saved) {
      setNotice('تعذر حفظ التعليق. تأكد من تسجيل الدخول وبيانات التقييم.');
      return;
    }
    const result = await getReviews(targetType, targetId).catch(() => null);
    if (result) {
      setReviews(result.reviews);
      setAvgRating(result.avgRating);
    }
    setNotice('تم نشر تقييمك وتعليقك.');
  }

  return (
    <section className="space-y-5 rounded-2xl border border-border bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-text">{title}</h2>
          <p className="mt-1 text-sm text-muted">
            {loading
              ? 'جارٍ تحميل التقييمات…'
              : reviews.length ? `${average.toFixed(1)} من 5 · ${reviews.length} تقييم` : 'لا توجد تقييمات بعد'}
          </p>
        </div>
        {!loading && reviews.length > 0 && (
          <span className="inline-flex items-center gap-1 font-bold text-amber-500" aria-label={`متوسط التقييم ${average.toFixed(1)} من 5`}>
            <Star size={18} fill="currentColor" /> {average.toFixed(1)}
          </span>
        )}
      </div>

      {isSeekerCapable(session) ? (
        <form onSubmit={handleSubmit} className="space-y-3">
          <fieldset>
            <legend className="mb-2 text-sm font-bold text-text">تقييمك</legend>
            <div className="flex gap-1" dir="ltr">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-label={`${value} من 5 نجوم`}
                  aria-pressed={rating === value}
                  onClick={() => setRating(value)}
                  className="rounded p-1 text-amber-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <Star size={24} fill={value <= rating ? 'currentColor' : 'none'} />
                </button>
              ))}
            </div>
          </fieldset>
          <label className="block">
            <span className="mb-2 block text-sm font-bold text-text">اكتب تعليقك</span>
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              rows={3}
              minLength={5}
              maxLength={1000}
              required
              placeholder="شارك تجربتك وملاحظاتك..."
              className="w-full rounded-xl border border-border bg-background p-3 text-text outline-none focus:border-primary"
            />
          </label>
          <button type="submit" disabled={saving} className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-hover disabled:opacity-60">
            {saving ? 'جارٍ النشر…' : ownReview ? 'تحديث تعليقي' : 'نشر التعليق'}
          </button>
          {notice && <p role="status" className="text-sm text-muted">{notice}</p>}
        </form>
      ) : (
        <p className="rounded-xl bg-background p-4 text-sm text-muted">
          {session
            ? 'إضافة التقييمات والتعليقات متاحة لحسابات الباحثين.'
            : <><Link to="/login" className="font-bold text-primary underline">سجّل الدخول كباحث</Link> لتضيف تقييماً وتعليقاً.</>}
        </p>
      )}

      {loading ? (
        <p className="text-sm text-muted">جارٍ تحميل التقييمات…</p>
      ) : reviews.length > 0 ? (
        <ul className="space-y-3">
          {reviews.map((review) => (
            <li key={review.id} className="rounded-xl bg-background p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong className="text-sm text-text">{review.authorName}</strong>
                <span className="flex items-center gap-1 text-sm text-amber-500" aria-label={`${review.rating} من 5 نجوم`}>
                  <Star size={15} fill="currentColor" /> {review.rating}/5
                </span>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-muted">{review.comment}</p>
              <time className="mt-2 block text-xs text-muted" dateTime={review.createdAt}>
                {new Date(review.createdAt).toLocaleDateString('ar-SY')}
              </time>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted">كن أول من يشارك رأيه.</p>
      )}
    </section>
  );
}
