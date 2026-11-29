
import {
  LayoutDashboard,
  Building2,
  ShieldCheck,
  Users,
  Flag,
  Settings,
  ArrowRight,
  Menu,
  X,
  CalendarDays,
} from 'lucide-react';

import { useState } from 'react';
import { Link } from 'react-router-dom';

import DashboardStats from '../../components/admin/DashboardStats';
import { mockProperties } from '../../services/mockProperties';

const navigation = [
  { id: 'overview', label: 'نظرة عامة', icon: LayoutDashboard },
  { id: 'properties', label: 'العقارات', icon: Building2 },
  { id: 'verification', label: 'التوثيق', icon: ShieldCheck },
  { id: 'users', label: 'المستخدمون', icon: Users },
  { id: 'reports', label: 'البلاغات', icon: Flag },
  { id: 'settings', label: 'الإعدادات', icon: Settings },
] as const;

type AdminSection = (typeof navigation)[number]['id'];

export default function AdminDashboard() {
  const [activeSection, setActiveSection] =
    useState<AdminSection>('overview');

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [properties] = useState(mockProperties);

  const currentSection = navigation.find(
    (item) => item.id === activeSection
  );

  const today = new Intl.DateTimeFormat('ar-SY', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date());

  return (
    <div className="min-h-screen bg-background">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="إغلاق القائمة"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-64 flex-col overflow-y-auto bg-primary text-white shadow-xl transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >

        {/* Brand */}
        <div className="border-b border-white/15 px-6 py-8">

          <div className="flex items-center justify-between">

            <div>
              <h1 className="text-4xl font-extrabold text-secondary">
                شفاف
              </h1>

              <p className="mt-1 text-xs tracking-widest text-white/70">
                SHAFAF REAL ESTATE
              </p>
            </div>

            <button
              type="button"
              aria-label="إغلاق القائمة"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden"
            >
              <X size={22} />
            </button>

          </div>

          <div className="mt-5 rounded-lg bg-white/10 px-3 py-2 text-sm">
            لوحة إدارة المنصة
          </div>

        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-4">

          {navigation.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={activeSection === id}
              onClick={() => {
                setActiveSection(id);
                setSidebarOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium transition-colors ${
                activeSection === id
                  ? 'bg-secondary text-text shadow-md'
                  : 'text-white/80 hover:bg-white/10'
              }`}
            >
              <Icon size={20} />
              {label}
            </button>
          ))}

        </nav>

        {/* Back To Website */}
        <div className="border-t border-white/15 p-4">

          <Link
            to="/"
            className="flex items-center justify-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm transition-colors hover:bg-white/20"
          >
            <ArrowRight size={18} />
            العودة للموقع
          </Link>

        </div>

      </aside>

      {/* Main Content */}
      <div className="min-w-0 lg:mr-64">

        {/* Top Bar */}
        <header className="flex items-center justify-between gap-4 border-b border-border bg-surface px-5 py-5 sm:px-8">

          <div className="flex items-center gap-3">

            <button
              type="button"
              aria-label="فتح القائمة"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl bg-background p-2 text-primary lg:hidden"
            >
              <Menu size={23} />
            </button>

            <h2 className="text-xl font-bold text-text">
              {currentSection?.label}
            </h2>

          </div>

          <div className="flex items-center gap-3">

            <div className="hidden text-left sm:block">
              <p className="text-sm font-bold text-text">
                مدير المنصة
              </p>

              <p className="text-xs text-muted">
                Administrator
              </p>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-secondary bg-background font-bold text-primary">
              م
            </div>

          </div>

        </header>

        {/* Section Content */}
        <main className="space-y-7 p-5 sm:p-8">

          {activeSection === 'overview' ? (
            <>

              {/* Welcome Banner */}
              <section className="relative overflow-hidden rounded-3xl bg-primary p-7 text-white shadow-md sm:p-9">

                <div
                  aria-hidden="true"
                  className="absolute -left-16 -top-16 h-56 w-56 rounded-full border border-secondary/20"
                />

                <div
                  aria-hidden="true"
                  className="absolute -bottom-20 left-16 h-64 w-64 rounded-full bg-secondary/10"
                />

                <div className="relative z-10">

                  <p className="mb-3 text-sm font-medium text-secondary">
                    منصة شفاف العقارية
                  </p>

                  <h2 className="text-2xl font-extrabold sm:text-3xl">
                    مرحباً، مدير المنصة
                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-loose text-white/80">
                    تابع العقارات والإعلانات والمعلنين،
                    وساهم في بناء سوق عقاري أكثر شفافية وموثوقية.
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm">
                    <CalendarDays size={17} className="text-secondary" />
                    {today}
                  </div>

                </div>

              </section>

              {/* Statistics */}
              <section className="space-y-4">

                <div>
                  <h2 className="text-xl font-extrabold text-text">
                    إحصائيات المنصة
                  </h2>

                  <p className="mt-1 text-sm text-muted">
                    نظرة عامة على حالة الإعلانات العقارية
                  </p>
                </div>

                <DashboardStats properties={properties} />

              </section>

            </>
          ) : (

            <section className="rounded-2xl border border-border bg-surface p-7 shadow-sm">

              <h2 className="text-2xl font-extrabold text-primary">
                {currentSection?.label}
              </h2>

              <p className="mt-3 text-muted">
                سيتم تجهيز محتوى هذا القسم في الخطوات القادمة.
              </p>

            </section>

          )}

        </main>

      </div>

    </div>
  );
}
