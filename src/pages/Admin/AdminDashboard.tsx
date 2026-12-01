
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
  Check,
  CircleAlert,
} from 'lucide-react';

import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

import DashboardStats from '../../components/admin/DashboardStats';
import ThemeToggle from '../../components/common/ThemeToggle';
import {
  approvePropertyVerification,
  getAccounts,
  getAdminStats,
  getMyProperties,
  getReports,
  getSession,
  rejectPropertyVerification,
  resolvePropertyReport,
  updateAccountStatus,
  type AdminStats,
  type LocalAccount,
  type PropertyReport,
} from '../../services/propertyStore';
import type { Property } from '../../types/property';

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
  const [rejectingPropertyId, setRejectingPropertyId] = useState<string | null>(null);
  const [reports, setReports] = useState<PropertyReport[]>([]);
  const [notice, setNotice] = useState('');
  const [loadError, setLoadError] = useState('');

  const [properties, setProperties] = useState<Property[]>([]);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [accounts, setAccounts] = useState<LocalAccount[]>([]);
  const pendingProperties = properties.filter(
    (property) =>
      property.verificationStatus === 'pending' ||
      property.status === 'pending',
  );

  useEffect(() => {
    let active = true;
    Promise.all([
      getMyProperties({ limit: 100 }),
      getReports().catch(() => [] as PropertyReport[]),
      getAccounts().catch(() => [] as LocalAccount[]),
      getAdminStats().catch(() => null),
    ])
      .then(([propertyPage, reportList, accountList, adminStats]) => {
        if (!active) return;
        setProperties(propertyPage.data);
        setReports(reportList);
        setAccounts(accountList);
        setStats(adminStats);
      })
      .catch(() => {
        if (active) setLoadError('تعذر تحميل بيانات لوحة الإدارة. تأكد من تشغيل الباك إند وحاول مرة ثانية.');
      });
    return () => {
      active = false;
    };
  }, []);

  function refreshProperty(id: string, updated: Property) {
    setProperties((current) => current.map((property) =>
      property.id === id ? { ...property, ...updated } : property,
    ));
  }

  async function approveProperty(id: string) {
    try {
      const updated = await approvePropertyVerification(id);
      refreshProperty(id, updated);
      setNotice('تم توثيق ملكية الإعلان.');
    } catch {
      setNotice('تعذر اعتماد الإعلان. حاول مرة ثانية.');
    }
  }

  async function rejectProperty(id: string, reason: string) {
    if (reason.trim().length < 5) {
      setNotice('اكتب سبباً واضحاً للرفض (5 أحرف على الأقل).');
      return;
    }
    try {
      const updated = await rejectPropertyVerification(id, reason.trim());
      refreshProperty(id, updated);
      setRejectingPropertyId(null);
      setNotice('تم رفض توثيق الملكية وإرسال السبب لصاحبه.');
    } catch {
      setNotice('تعذر رفض الإعلان. حاول مرة ثانية.');
    }
  }

  async function handleResolveReport(id: string) {
    const resolved = await resolvePropertyReport(id);
    if (!resolved) return;
    setReports((current) => current.map((report) =>
      report.id === id ? { ...report, status: 'resolved' } : report,
    ));
  }

  const currentAdminEmail = getSession()?.email;

  async function toggleAccountStatus(account: LocalAccount) {
    const nextStatus = account.status === 'suspended' ? 'active' : 'suspended';
    const updated = await updateAccountStatus(account.id, nextStatus);
    if (!updated) return;
    setAccounts((current) => current.map((item) =>
      item.id === account.id ? { ...item, status: nextStatus } : item,
    ));
  }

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

            <ThemeToggle />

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

          {notice && <p role="status" className="rounded-xl bg-green-50 p-4 text-sm font-bold text-green-800">{notice}</p>}
          {loadError && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm font-bold text-red-800">{loadError}</p>}

          {activeSection === 'overview' && (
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

                {stats && <DashboardStats stats={stats} />}

              </section>

            </>
          )}

          {activeSection === 'verification' && (
            <section className="space-y-5">
              <div>
                <h2 className="text-2xl font-extrabold text-primary">
                  إعلانات بانتظار توثيق الملكية
                </h2>
                <p className="mt-2 text-sm text-muted">
                  راجع وثائق إثبات الملكية، وتحقق من الهوية، ثم وافق على التوثيق. نشر الإعلان لا يتوقف على هذه الموافقة.
                </p>
              </div>
              {pendingProperties.length === 0 ? (
                <div className="rounded-2xl border border-border bg-surface p-8 text-center text-muted">
                  لا توجد إعلانات بانتظار المراجعة.
                </div>
              ) : (
                <div className="grid gap-5 xl:grid-cols-2">
                  {pendingProperties.map((property) => (
                    <article key={property.id} className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
                      <img src={property.images[0]} alt={property.title} className="photo-corners h-56 w-full object-cover" />
                      <div className="space-y-3 p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-lg font-bold text-text">{property.title}</h3>
                            <p className="text-sm text-muted">{property.neighborhood} · {property.city}</p>
                          </div>
                          <span className="shrink-0 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">قيد التحقق</span>
                        </div>
                        <p className="text-sm leading-7 text-muted">{property.description}</p>
                        <div className="rounded-xl bg-background p-4 text-sm">
                          <p><strong>صاحب الإعلان:</strong> {property.owner.name}</p>
                          <p className="mt-1"><strong>رقم التواصل:</strong> {property.owner.phone}</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          <Link to={`/properties/${property.id}#ownership-documents`} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold text-primary">وثيقة إثبات الملكية</Link>
                          <a
                            href={`tel:${property.owner.phone}`}
                            className="rounded-xl border border-primary px-4 py-2.5 text-sm font-bold text-primary"
                          >
                            اتصل بصاحب الإعلان
                          </a>
                          <button
                            type="button"
                            onClick={() => approveProperty(property.id)}
                            className="rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white"
                          >
                            موافقة على توثيق الملكية
                          </button>
                          <button
                            type="button"
                            onClick={() => setRejectingPropertyId(rejectingPropertyId === property.id ? null : property.id)}
                            className="rounded-xl border border-red-300 px-4 py-2.5 text-sm font-bold text-red-700"
                          >
                            رفض التوثيق
                          </button>
                        </div>
                        {rejectingPropertyId === property.id && (
                          <form
                            onSubmit={(event) => {
                              event.preventDefault();
                              const reason = String(new FormData(event.currentTarget).get('reason') ?? '');
                              rejectProperty(property.id, reason);
                            }}
                            className="space-y-3 rounded-xl border border-red-200 bg-red-50 p-4"
                          >
                            <label className="block">
                              <span className="mb-2 block text-sm font-bold text-red-900">سبب رفض توثيق الملكية</span>
                              <textarea name="reason" minLength={5} maxLength={500} required rows={3} className="w-full rounded-lg border border-red-200 bg-white p-3 text-gray-900" placeholder="وضح لصاحب الإعلان ما الذي يحتاج إلى تعديل..." />
                            </label>
                            <button type="submit" className="rounded-lg bg-red-700 px-4 py-2 text-sm font-bold text-white">تأكيد الرفض وإرسال السبب</button>
                          </form>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeSection === 'properties' && (
            <section className="space-y-4">
              <div>
                <h2 className="text-2xl font-extrabold text-primary">كل العقارات</h2>
                <p className="mt-2 text-sm text-muted">الإعلانات المنشورة والمعلقة والمرفوضة والمتوقفة.</p>
              </div>
              {properties.map((property) => (
                <article key={property.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5">
                  <div>
                    <h3 className="font-bold text-text">{property.title}</h3>
                    <Link to={`/properties/${property.id}#ownership-documents`} className="text-sm font-bold text-primary underline">وثيقة إثبات الملكية</Link>
                    <p className="mt-1 text-sm text-muted">{property.owner.name} · {property.neighborhood}</p>
                    {property.rejectionReason && <p className="mt-2 text-sm text-red-700">سبب الرفض: {property.rejectionReason}</p>}
                  </div>
                  <span className="rounded-full bg-background px-3 py-1 text-xs font-bold text-text">
                    {property.status === 'active' ? 'منشور' : property.status === 'pending' ? 'قيد التحقق' : property.status === 'rejected' ? 'مرفوض' : property.status === 'unavailable' ? 'متوقف' : 'منتهي'}
                  </span>
                </article>
              ))}
            </section>
          )}

          {activeSection === 'users' && (
            <section className="space-y-4">
              <div>
                <h2 className="text-2xl font-extrabold text-primary">المستخدمون</h2>
                <p className="mt-2 text-sm text-muted">{accounts.length} حساب مسجل في بيانات هذا المتصفح التجريبية.</p>
              </div>
              {accounts.length ? (
                <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
                  <table className="w-full min-w-[560px] text-right text-sm">
                    <thead className="bg-background text-muted"><tr><th className="p-4">الاسم</th><th className="p-4">البريد الإلكتروني</th><th className="p-4">نوع الحساب</th><th className="p-4">الحالة</th><th className="p-4">إجراء</th></tr></thead>
                    <tbody>
                      {accounts.map((account) => (
                        <tr key={account.email} className="border-t border-border">
                          <td className="p-4 font-bold text-text">{account.name}</td>
                          <td className="p-4 text-muted">{account.email}</td>
                          <td className="p-4 text-muted">{account.role === 'owner' ? 'صاحب منزل' : account.role === 'admin' ? 'إدارة' : 'باحث'}</td>
                          <td className="p-4 text-muted">{account.status === 'suspended' ? 'موقوف' : 'نشط'}</td>
                          <td className="p-4">
                            <button
                              type="button"
                              disabled={account.email === currentAdminEmail}
                              onClick={() => toggleAccountStatus(account)}
                              className="rounded-lg border border-border px-3 py-2 text-xs font-bold text-text disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              {account.status === 'suspended' ? 'إعادة تفعيل' : 'إيقاف الحساب'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : <EmptyState>ما في حسابات مسجلة لسا.</EmptyState>}
            </section>
          )}

          {activeSection === 'reports' && (
            <section className="space-y-4">
              <div>
                <h2 className="text-2xl font-extrabold text-primary">بلاغات العقارات</h2>
                <p className="mt-2 text-sm text-muted">راجع البلاغات المرسلة من الباحثين واتخذ الإجراء المناسب.</p>
              </div>
              {reports.length ? reports.map((report) => (
                <article key={report.id} className="rounded-2xl border border-border bg-surface p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-text">{report.propertyTitle}</h3>
                      <p className="mt-1 text-sm text-muted">من {report.reporterName} · {report.reporterEmail}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${report.status === 'open' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                      {report.status === 'open' ? 'مفتوح' : 'تمت المعالجة'}
                    </span>
                  </div>
                  <p className="mt-3 rounded-xl bg-background p-3 text-sm leading-7 text-text">{report.reason}</p>
                  {report.status === 'open' && (
                    <button type="button" onClick={() => handleResolveReport(report.id)} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white">
                      <Check size={16} /> وضع علامة تمت المعالجة
                    </button>
                  )}
                </article>
              )) : <EmptyState><CircleAlert className="mx-auto mb-2" />ما في بلاغات جديدة.</EmptyState>}
            </section>
          )}

          {activeSection === 'settings' && (
            <section className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="text-2xl font-extrabold text-primary">إعدادات المنصة</h2>
              <p className="mt-3 leading-7 text-muted">واجهة العرض التجريبية تستخدم بيانات هذا المتصفح فقط. التعليقات والتقييمات تظهر مباشرة، بينما الإعلانات الجديدة تحتاج موافقة الإدارة قبل النشر.</p>
              <p className="mt-3 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">قبل الإطلاق، يجب أن يفرض الخادم صلاحيات المدير، مراجعة الإعلانات، وإدارة البلاغات. حماية مسارات الواجهة وحدها ليست حماية أمنية.</p>
            </section>
          )}

        </main>

      </div>

    </div>
  );
}

function EmptyState({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-border bg-surface p-8 text-center text-muted">{children}</div>;
}
