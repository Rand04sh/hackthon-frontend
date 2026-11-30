import { House } from 'lucide-react';
import { Link } from 'react-router-dom';
import ThemeToggle from '../common/ThemeToggle';
import { getSession, isSeekerCapable } from '../../services/propertyStore';

export default function InnerPageHeader() {
  const session = getSession();
  return (
    <header className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
      <Link
        to="/"
        className="inner-page-home-link inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-bold text-primary transition-colors hover:border-primary"
      >
        <House size={17} aria-hidden="true" />
        العودة للرئيسية
      </Link>
      <nav aria-label="روابط الحساب" className="flex flex-wrap items-center gap-2">
        {isSeekerCapable(session) && <>
          <Link to="/favorites" className="rounded-lg px-2 py-2 text-xs font-bold text-primary hover:bg-surface sm:px-3 sm:text-sm">المفضلة</Link>
          <Link to="/saved-searches" className="rounded-lg px-2 py-2 text-xs font-bold text-primary hover:bg-surface sm:px-3 sm:text-sm">بحثي المحفوظ</Link>
        </>}
        {session?.role === 'owner' && <Link to="/my-properties" className="rounded-lg px-2 py-2 text-xs font-bold text-primary hover:bg-surface sm:px-3 sm:text-sm">إعلاناتي</Link>}
        {session?.role === 'admin' && <Link to="/admin" className="rounded-lg px-2 py-2 text-xs font-bold text-primary hover:bg-surface sm:px-3 sm:text-sm">لوحة الإدارة</Link>}
        {session
          ? <Link to="/account" className="rounded-lg px-2 py-2 text-xs font-bold text-primary hover:bg-surface sm:px-3 sm:text-sm">حسابي</Link>
          : <Link to="/login" className="rounded-lg px-2 py-2 text-xs font-bold text-primary hover:bg-surface sm:px-3 sm:text-sm">تسجيل الدخول</Link>}
        <ThemeToggle />
      </nav>
    </header>
  );
}
