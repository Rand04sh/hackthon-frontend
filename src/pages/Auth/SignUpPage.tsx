import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import AuthShell from './AuthShell';

export default function SignUpPage() {
  const [notice, setNotice] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (formData.get('password') !== formData.get('confirm-password')) {
      setNotice('كلمتا المرور غير متطابقتين.');
      return;
    }

    setNotice('إنشاء الحساب غير متاح حالياً؛ سيتم تفعيله بعد ربط الخدمة.');
  }

  return (
    <AuthShell
      asideTitle="خطوتك الأولى لبيت جديد."
      asideText="أنشئ حسابك واحفظ العقارات التي تشبه المكان الذي تبحث عنه."
    >
      <span className="auth-eyebrow">مكانك يبدأ من هون</span>
      <h1>إنشاء حساب</h1>
      <p className="auth-description">أنشئ حسابك مجاناً وابدأ باستكشاف العقارات.</p>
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
        <button type="submit" className="auth-submit">إنشاء حسابي <span aria-hidden="true">←</span></button>
        {notice && <p className="auth-notice" role="status">{notice}</p>}
      </form>
      <p className="auth-switch">عندك حساب بالفعل؟ <Link to="/login">سجّل الدخول</Link></p>
    </AuthShell>
  );
}
