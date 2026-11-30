import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import InnerPageHeader from '../../components/layout/InnerPageHeader';
import { getSession, logout } from '../../services/propertyStore';

export default function AccountPage() {
  const navigate = useNavigate();
  const [session] = useState(getSession);

  if (!session) {
    return (
      <main className="min-h-screen bg-background px-4 py-8">
        <div className="mx-auto max-w-3xl"><InnerPageHeader />
          <div className="rounded-2xl border border-border bg-surface p-8 text-center">
            <h1 className="text-xl font-bold text-text">سجّل الدخول لعرض حسابك</h1>
            <Link to="/login" className="mt-4 inline-block font-bold text-primary">تسجيل الدخول</Link>
          </div>
        </div>
      </main>
    );
  }

  const roleLabel = session.role === 'owner'
    ? 'صاحب منزل'
    : session.role === 'admin'
      ? 'مدير المنصة'
      : 'باحث عن منزل';

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <InnerPageHeader />
        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <p className="text-sm font-bold text-primary">حسابي</p>
          <h1 className="mt-1 text-3xl font-extrabold text-text">{session.name}</h1>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-background p-4"><dt className="text-sm text-muted">البريد الإلكتروني</dt><dd className="mt-1 break-all font-bold text-text">{session.email}</dd></div>
            <div className="rounded-xl bg-background p-4"><dt className="text-sm text-muted">نوع الحساب</dt><dd className="mt-1 font-bold text-text">{roleLabel}</dd></div>
          </dl>
          <nav className="mt-6 flex flex-wrap gap-3">
            {session.role === 'owner' && <Link to="/my-properties" className="rounded-xl border border-border px-4 py-2.5 font-bold text-text">إعلاناتي</Link>}
            {session.role === 'seeker' && <>
              <Link to="/favorites" className="rounded-xl border border-border px-4 py-2.5 font-bold text-text">المفضلة</Link>
              <Link to="/saved-searches" className="rounded-xl border border-border px-4 py-2.5 font-bold text-text">بحثي المحفوظ</Link>
            </>}
            {session.role === 'admin' && <Link to="/admin" className="rounded-xl border border-border px-4 py-2.5 font-bold text-text">لوحة الإدارة</Link>}
          </nav>
          <button type="button" onClick={handleLogout} className="mt-8 rounded-xl bg-primary px-5 py-3 font-bold text-white">تسجيل الخروج</button>
        </section>
      </div>
    </main>
  );
}
