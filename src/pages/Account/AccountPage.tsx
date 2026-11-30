import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import InnerPageHeader from '../../components/layout/InnerPageHeader';
import {
  becomeOwner,
  getSession,
  isSeekerCapable,
  logout,
  type LocalSession,
} from '../../services/propertyStore';
import { ApiError } from '../../services/apiClient';

export default function AccountPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [session, setSession] = useState<LocalSession | null>(getSession);
  const [upgradeBusy, setUpgradeBusy] = useState(false);
  const [upgradeError, setUpgradeError] = useState('');
  const signupUpgradeFailed = searchParams.get('upgrade') === 'failed';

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

  const isOwner = session.role === 'owner';
  const seekerCapable = isSeekerCapable(session);
  const roleLabel = isOwner
    ? 'صاحب منزل وباحث'
    : session.role === 'admin'
      ? 'مدير المنصة'
      : 'باحث عن منزل';

  async function handleBecomeOwner() {
    if (upgradeBusy) return;
    setUpgradeBusy(true);
    setUpgradeError('');
    try {
      const updated = await becomeOwner();
      setSession(updated);
    } catch (error) {
      setUpgradeError(
        error instanceof ApiError && error.status === 403
          ? 'لا يمكن تفعيل حساب المالك على هذا الحساب.'
          : 'تعذّر تفعيل حساب المالك حالياً. حاول مرة أخرى بعد قليل.',
      );
    } finally {
      setUpgradeBusy(false);
    }
  }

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

          {session.role === 'seeker' && (
            <div className="mt-6 rounded-xl border border-primary/30 bg-primary/5 p-4">
              <h2 className="font-bold text-text">أصبح مالكاً</h2>
              <p className="mt-1 text-sm text-muted">
                فعّل صلاحيات المالك لإضافة عقاراتك وإدارة إعلاناتك، مع الاحتفاظ بكل ميزات حسابك الحالي.
              </p>
              <button
                type="button"
                onClick={handleBecomeOwner}
                disabled={upgradeBusy}
                className="mt-3 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-primary-hover disabled:opacity-60"
              >
                {upgradeBusy ? 'جارٍ التفعيل…' : 'تفعيل حساب المالك'}
              </button>
              {signupUpgradeFailed && !upgradeError && (
                <p role="status" className="mt-3 text-sm font-bold text-amber-700">
                  تم إنشاء حسابك بنجاح، لكن تعذّر تفعيل حساب المالك حالياً. يمكنك المحاولة مجدداً من هنا.
                </p>
              )}
              {upgradeError && <p role="alert" className="mt-3 text-sm font-bold text-red-700">{upgradeError}</p>}
            </div>
          )}

          <nav className="mt-6 flex flex-wrap gap-3">
            {isOwner && <Link to="/my-properties" className="rounded-xl border border-border px-4 py-2.5 font-bold text-text">إعلاناتي</Link>}
            {seekerCapable && <>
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
