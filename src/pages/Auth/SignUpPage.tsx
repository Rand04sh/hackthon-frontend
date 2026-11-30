import { useState, type FormEvent } from 'react';
import { Home, Search } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import AuthShell from './AuthShell';
import { becomeOwner, registerAccount } from '../../services/propertyStore';
import { ApiError } from '../../services/apiClient';

export default function SignUpPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [accountType, setAccountType] = useState<'seeker' | 'owner'>(() =>
    searchParams.get('role') === 'owner' ? 'owner' : 'seeker',
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const formData = new FormData(event.currentTarget);
    if (formData.get('password') !== formData.get('confirm-password')) {
      setNotice('كلمتا المرور غير متطابقتين.');
      return;
    }

    setSubmitting(true);
    setNotice('');
    try {
      // Registration always creates a seeker; owner access is granted only
      // afterwards through the dedicated upgrade endpoint.
      await registerAccount({
        name: String(formData.get('name') ?? ''),
        email: String(formData.get('email') ?? ''),
        password: String(formData.get('password') ?? ''),
        role: 'seeker',
      });
      if (accountType === 'owner') {
        try {
          await becomeOwner();
          navigate('/add-property');
        } catch {
          navigate('/account?upgrade=failed');
        }
        return;
      }
      navigate('/search');
    } catch (error) {
      setNotice(
        error instanceof ApiError && error.status === 409
          ? 'هذا البريد مسجل من قبل. سجّل الدخول أو استخدم بريداً آخر.'
          : error instanceof ApiError && error.status === 400
            ? error.message
            : 'تعذر الاتصال بالخادم. تأكد من تشغيل الباك إند وحاول مرة ثانية.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      asideTitle={accountType === 'owner' ? 'خلّي عقارك يلاقي صاحبه.' : 'خطوتك الأولى لبيت جديد.'}
      asideText={accountType === 'owner'
        ? 'أنشئ حساب مالك عقار لتكون جاهزاً لإضافة بيتك ومشاركة تفاصيله.'
        : 'أنشئ حساباً واحفظ العقارات التي تشبه المكان الذي تبحث عنه.'}
    >
      <span className="auth-eyebrow">مكانك يبدأ من هون</span>
      <h1>إنشاء حساب</h1>
      <p className="auth-description">اختر نوع حسابك لتبدأ بالطريقة المناسبة لك.</p>
      <fieldset className="auth-role-picker">
        <legend>كيف ستستخدم شفاف؟</legend>
        <label className={`auth-role-option ${accountType === 'seeker' ? 'is-selected' : ''}`}>
          <input
            type="radio"
            name="accountType"
            value="seeker"
            checked={accountType === 'seeker'}
            onChange={() => setAccountType('seeker')}
            required
          />
          <span className="auth-role-icon"><Search size={18} aria-hidden="true" /></span>
          <span className="auth-role-copy">
            <strong>أبحث عن منزل</strong>
            <small>للإيجار أو الشراء</small>
          </span>
        </label>
        <label className={`auth-role-option ${accountType === 'owner' ? 'is-selected' : ''}`}>
          <input
            type="radio"
            name="accountType"
            value="owner"
            checked={accountType === 'owner'}
            onChange={() => setAccountType('owner')}
            required
          />
          <span className="auth-role-icon"><Home size={18} aria-hidden="true" /></span>
          <span className="auth-role-copy">
            <strong>أضيف عقاري</strong>
            <small>أنا مالك عقار</small>
          </span>
        </label>
      </fieldset>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="signup-name">الاسم الكامل</label>
          <input
            id="signup-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="اكتب اسمك"
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="signup-email">البريد الإلكتروني</label>
          <input
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="signup-password">كلمة المرور</label>
          <input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            placeholder="8 أحرف على الأقل"
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="signup-confirm-password">تأكيد كلمة المرور</label>
          <input
            id="signup-confirm-password"
            name="confirm-password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            placeholder="أعد كتابة كلمة المرور"
            required
          />
        </div>
        <button type="submit" className="auth-submit" disabled={submitting}>{submitting ? 'جارٍ إنشاء الحساب…' : 'إنشاء حسابي'} <span aria-hidden="true">←</span></button>
        {notice && <p className="auth-notice" role="status">{notice}</p>}
      </form>
      <p className="auth-switch">عندك حساب بالفعل؟ <Link to="/login">سجّل الدخول</Link></p>
    </AuthShell>
  );
}
