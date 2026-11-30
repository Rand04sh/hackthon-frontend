import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import AuthShell from './AuthShell';

export default function ForgotPasswordPage() {
  const [notice, setNotice] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice('إرسال رابط الاستعادة رح يتفعّل بعد ربط خدمة البريد.');
  }

  return (
    <AuthShell asideTitle="ارجع لحسابك على شفاف." asideText="استعد الوصول لحسابك وتابع بحثك عن عقار.">
      <h1>استعادة كلمة المرور</h1>
      <p className="auth-description">أدخل البريد الإلكتروني المرتبط بحسابك.</p>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="recovery-email">البريد الإلكتروني</label>
          <input id="recovery-email" name="email" type="email" autoComplete="email"
            placeholder="name@example.com" required />
        </div>
        <button type="submit" className="auth-submit">طلب رابط الاستعادة</button>
        {notice && <p className="auth-notice" role="status">{notice}</p>}
      </form>
      <p className="auth-switch"><Link to="/login">العودة لتسجيل الدخول</Link></p>
    </AuthShell>
  );
}
