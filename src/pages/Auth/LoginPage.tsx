import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from './AuthShell';
import { loginAccount } from '../../services/propertyStore';

export default function LoginPage() {
  const [notice, setNotice] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') ?? '');
    const password = String(formData.get('password') ?? '');
    const session = loginAccount(email, password);

    if (!session) {
      setNotice('البريد الإلكتروني أو كلمة المرور غير صحيحة.');
      return;
    }

    navigate(session.role === 'owner' ? '/my-properties' : session.role === 'admin' ? '/admin' : '/search');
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
        <Link to="/forgot-password" className="justify-self-start text-sm font-bold text-primary underline">نسيت كلمة المرور؟</Link>
        <button type="submit" className="auth-submit">دخول إلى حسابي <span aria-hidden="true">←</span></button>
        {notice && <p className="auth-notice" role="status">{notice}</p>}
      </form>
      <p className="auth-switch">ما عندك حساب؟ <Link to="/signup">أنشئ حساباً جديداً</Link></p>
    </AuthShell>
  );
}
