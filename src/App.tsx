
import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from './pages/Home/HomePage';
import LoginPage from './pages/Auth/LoginPage';
import SignUpPage from './pages/Auth/SignUpPage';

const AddPropertyPage = lazy(() => import('./pages/AddProperty/AddPropertyPage'));

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route
        path="/add-property"
        element={(
          <Suspense fallback={<p role="status">جارٍ تحميل نموذج العقار...</p>}>
            <AddPropertyPage />
          </Suspense>
        )}
      />
      <Route
        path="/search"
        element={<p>صفحة البحث قيد العمل</p>}
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
