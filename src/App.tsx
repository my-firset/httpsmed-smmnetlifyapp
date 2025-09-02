import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import LoginForm from './components/Auth/LoginForm';
import AdminDashboard from './pages/Admin/AdminDashboard';
import UserDashboard from './pages/User/UserDashboard';
import AdminLayout from './components/Layout/AdminLayout';
import UserLayout from './components/Layout/UserLayout';
import LandingPage from './pages/LandingPage';
import WhatsAppButton from './components/Common/WhatsAppButton';
import { Toaster } from 'react-hot-toast';
import ProfileSettingsPage from './pages/User/ProfileSettingsPage';
import BalancePage from './pages/User/BalancePage';
import ManageUsersPage from './pages/Admin/ManageUsersPage';
import SiteSettingsPage from './pages/Admin/SiteSettingsPage';
import ApiProvidersPage from './pages/Admin/ApiProvidersPage';
import ServicesPage from './pages/User/ServicesPage';
import ManageServicesPage from './pages/Admin/ManageServicesPage';
import OrdersPage from './pages/User/OrdersPage';
import ManagePaymentMethodsPage from './pages/Admin/ManagePaymentMethodsPage';
import ManageCustomPagesPage from './pages/Admin/ManageCustomPagesPage';
import PublicPageView from './pages/PublicPageView';

const ProtectedRoute: React.FC<{ children: React.ReactNode; adminOnly?: boolean }> = ({ 
  children, 
  adminOnly = false 
}) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/dashboard" />;
  }

  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
    const { user } = useAuth();
    const { isLoading } = useSettings();

    if (isLoading) {
        return (
          <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        );
    }

    return (
        <Routes>
            {user ? (
                user.role === 'admin' ? (
                    <Route path="/" element={<AdminLayout />}>
                        <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
                        <Route path="/admin/users" element={<ProtectedRoute adminOnly><ManageUsersPage /></ProtectedRoute>} />
                        <Route path="/admin/services" element={<ProtectedRoute adminOnly><ManageServicesPage /></ProtectedRoute>} />
                        <Route path="/admin/providers" element={<ProtectedRoute adminOnly><ApiProvidersPage /></ProtectedRoute>} />
                        <Route path="/admin/payment-settings" element={<ProtectedRoute adminOnly><ManagePaymentMethodsPage /></ProtectedRoute>} />
                        <Route path="/admin/pages" element={<ProtectedRoute adminOnly><ManageCustomPagesPage /></ProtectedRoute>} />
                        <Route path="/admin/settings" element={<ProtectedRoute adminOnly><SiteSettingsPage /></ProtectedRoute>} />
                        <Route path="*" element={<Navigate to="/admin" />} />
                    </Route>
                ) : (
                    <Route path="/" element={<UserLayout />}>
                        <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
                        <Route path="/dashboard/services" element={<ProtectedRoute><ServicesPage /></ProtectedRoute>} />
                        <Route path="/dashboard/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
                        <Route path="/dashboard/balance" element={<ProtectedRoute><BalancePage /></ProtectedRoute>} />
                        <Route path="/dashboard/profile" element={<ProtectedRoute><ProfileSettingsPage /></ProtectedRoute>} />
                        <Route path="*" element={<Navigate to="/dashboard" />} />
                    </Route>
                )
            ) : (
                <>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/page/:slug" element={<PublicPageView />} />
                    <Route path="/login" element={<LoginForm />} />
                    <Route path="*" element={<Navigate to="/" />} />
                </>
            )}
        </Routes>
    );
};


const AppContent: React.FC = () => {
  return (
    <div className="relative text-text bg-background">
      <Toaster position="bottom-center" toastOptions={{
        className: 'bg-background-light text-text border border-border rounded-lg',
        success: {
          iconTheme: {
            primary: 'var(--color-primary)',
            secondary: 'var(--color-background)',
          },
        },
        error: {
          iconTheme: {
            primary: '#F43F5E',
            secondary: '#111827',
          },
        }
      }} />
      <AppRoutes />
      <WhatsAppButton />
    </div>
  );
};

function App() {
  return (
    <Router>
      <SettingsProvider>
        <AuthProvider>
          <ThemeProvider>
            <AppContent />
          </ThemeProvider>
        </AuthProvider>
      </SettingsProvider>
    </Router>
  );
}

export default App;
