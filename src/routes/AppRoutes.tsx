import { lazy, Suspense, type ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import HomePage from '../pages/Home/HomePage';
import LoginPage from '../pages/Auth/LoginPage';
import ForgotPasswordPage from '../pages/Auth/ForgotPasswordPage';
import SignUpPage from '../pages/Auth/SignUpPage';
import SearchPage from '../pages/Search/SearchPage';
import { getSession } from '../services/propertyStore';

const AdminDashboard = lazy(() => import('../pages/Admin/AdminDashboard'));
const OwnerDashboard = lazy(() => import('../pages/Owner/OwnerDashboard'));
const EditPropertyPage = lazy(() => import('../pages/Owner/EditPropertyPage'));
const FavoritesPage = lazy(() => import('../pages/Seeker/FavoritesPage'));
const SavedSearchesPage = lazy(() => import('../pages/Seeker/SavedSearchesPage'));
const AccountPage = lazy(() => import('../pages/Account/AccountPage'));
const PropertyDetailsPage = lazy(() => import('../pages/Properties/PropertyDetailsPage'));
const AddPropertyPage = lazy(() => import('../pages/AddProperty/AddPropertyPage'));

function RequireRole({ role, children }: { role: 'owner' | 'seeker' | 'admin'; children: ReactNode }) {
  const session = getSession();
  // Owner accounts retain every seeker capability.
  const allowed =
    session?.role === role ||
    (role === 'seeker' && session?.role === 'owner');
  if (allowed) return children;
  if (!session) {
    return <Navigate to={role === 'owner' ? '/signup?role=owner' : '/login'} replace />;
  }
  return <Navigate to={session.role === 'owner' ? '/my-properties' : session.role === 'admin' ? '/admin' : '/search'} replace />;
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<p role="status" className="p-6 text-center text-muted">جارٍ تحميل الصفحة...</p>}>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/properties/:id" element={<PropertyDetailsPage />} />
      <Route
        path="/add-property"
        element={(
          <RequireRole role="owner">
            <Suspense fallback={<p role="status">جارٍ تحميل نموذج العقار...</p>}>
              <AddPropertyPage />
            </Suspense>
          </RequireRole>
        )}
      />
      <Route path="/my-properties" element={<RequireRole role="owner"><OwnerDashboard /></RequireRole>} />
      <Route path="/my-properties/:id/edit" element={<RequireRole role="owner"><EditPropertyPage /></RequireRole>} />
      <Route path="/favorites" element={<RequireRole role="seeker"><FavoritesPage /></RequireRole>} />
      <Route path="/saved-searches" element={<RequireRole role="seeker"><SavedSearchesPage /></RequireRole>} />
      <Route path="/account" element={<AccountPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/register" element={<Navigate to="/signup" replace />} />
      <Route path="/admin" element={<RequireRole role="admin"><AdminDashboard /></RequireRole>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </Suspense>
  );
}
