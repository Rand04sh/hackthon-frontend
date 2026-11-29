
import { lazy, Suspense } from 'react';
import { Navigate, Routes, Route, Link } from 'react-router-dom';
import HomePage from '../pages/Home/HomePage';
import LoginPage from '../pages/Auth/LoginPage';
import SignUpPage from '../pages/Auth/SignUpPage';
import SearchPage from '../pages/Search/SearchPage';
import AdminDashboard from '../pages/Admin/AdminDashboard';

const AddPropertyPage = lazy(() => import('../pages/AddProperty/AddPropertyPage'));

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
      <Route path="/" element={<HomePage />} />

      <Route path="/search" element={<SearchPage />} />

      <Route path="/properties/:id" element={<Placeholder title="تفاصيل العقار" />} />

      <Route
        path="/add-property"
        element={(
          <Suspense fallback={<p role="status">جارٍ تحميل نموذج العقار...</p>}>
            <AddPropertyPage />
          </Suspense>
        )}
      />

      <Route path="/my-properties" element={<Placeholder title="إعلاناتي" />} />

      <Route path="/login" element={<LoginPage />} />

      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/register" element={<Navigate to="/signup" replace />} />

      <Route path="/admin" element={<AdminDashboard />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
