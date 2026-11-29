
import { Routes, Route, Link } from 'react-router-dom';
import SearchPage from '../pages/Search/SearchPage';
import AdminDashboard from '../pages/Admin/AdminDashboard';

function Placeholder({ title }: { title: string }) {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-4xl font-bold text-primary">
        {title}
      </h1>

      <Link
        to="/"
        className="bg-primary text-white px-6 py-3 rounded-xl"
      >
        العودة للرئيسية
      </Link>
    </main>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Placeholder title="شفاف - الرئيسية" />} />

      <Route path="/search" element={<SearchPage />} />

      <Route path="/properties/:id" element={<Placeholder title="تفاصيل العقار" />} />

      <Route path="/add-property" element={<Placeholder title="إضافة عقار" />} />

      <Route path="/my-properties" element={<Placeholder title="إعلاناتي" />} />

      <Route path="/login" element={<Placeholder title="تسجيل الدخول" />} />

      <Route path="/register" element={<Placeholder title="إنشاء حساب" />} />

      <Route path="/admin" element={<AdminDashboard />} />

      <Route path="*" element={<Placeholder title="الصفحة غير موجودة" />} />
    </Routes>
  );
}
