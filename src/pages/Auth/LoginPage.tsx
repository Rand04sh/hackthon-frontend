import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import AuthShell from './AuthShell';

export default function LoginPage() {
  const [notice, setNotice] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice('تسجيل الدخول غير متاح حالياً؛ سيتم تفعيله بعد ربط الخدمة.');
  }

  return (
    <AuthShell
      asideTitle="البيت المناسب، صار أقرب."
      asideText="سجّل دخولك وكمّل رحلتك بين بيوت وأماكن اللاذقية."
    >
      <span className="auth-eyebrow">أهلاً بعودتك</span>
      <h1>تسجيل الدخول</h1>
      <p className="auth-description">أدخل بياناتك لتتابع بحثك عن بيتك القادم.</p>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="login-email">البريد الإلكتروني</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="login-password">كلمة المرور</label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="أدخل كلمة المرور"
            required
          />
        </div>
        <button type="submit" className="auth-submit">دخول إلى حسابي <span aria-hidden="true">←</span></button>
        {notice && <p className="auth-notice" role="status">{notice}</p>}
      </form>
      <p className="auth-switch">ما عندك حساب؟ <Link to="/signup">أنشئ حساباً جديداً</Link></p>
    </AuthShell>
  );
}
