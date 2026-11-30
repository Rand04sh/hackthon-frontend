import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from './AuthShell';
import { loginAccount } from '../../services/propertyStore';
import { ApiError } from '../../services/apiClient';

export default function LoginPage() {
  const [notice, setNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get('email') ?? '');
    const password = String(formData.get('password') ?? '');

    setSubmitting(true);
    setNotice('');
    try {
      const session = await loginAccount(email, password);
      navigate(session.role === 'owner' ? '/my-properties' : session.role === 'admin' ? '/admin' : '/search');
    } catch (error) {
      setNotice(
        error instanceof ApiError && error.status === 401
          ? (error.message || 'البريد الإلكتروني أو كلمة المرور غير صحيحة.')
          : 'تعذر الاتصال بالخادم. تأكد من تشغيل الباك إند وحاول مرة ثانية.',
      );
    } finally {
      setSubmitting(false);
    }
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
        <button type="submit" className="auth-submit" disabled={submitting}>{submitting ? 'جارٍ تسجيل الدخول…' : 'دخول إلى حسابي'} <span aria-hidden="true">←</span></button>
        {notice && <p className="auth-notice" role="status">{notice}</p>}
      </form>
      <p className="auth-switch">ما عندك حساب؟ <Link to="/signup">أنشئ حساباً جديداً</Link></p>
    </AuthShell>
  );
}
