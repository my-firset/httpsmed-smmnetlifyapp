import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  Shield,
  Package,
  LogOut,
  CreditCard,
  FileText
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../Common/LanguageSwitcher';
import { useSettings } from '../../context/SettingsContext';

const AdminSidebar: React.FC = () => {
  const location = useLocation();
  const { logout } = useAuth();
  const { t } = useTranslation();
  const { settings } = useSettings();

  const menuItems = [
    { icon: LayoutDashboard, label: t('Dashboard'), path: '/admin' },
    { icon: Users, label: t('Users'), path: '/admin/users' },
    { icon: Package, label: t('Manage Services'), path: '/admin/services' },
    { icon: Shield, label: t('Providers'), path: '/admin/providers' },
    { icon: CreditCard, label: 'طرق الدفع', path: '/admin/payment-settings' },
    { icon: FileText, label: 'إدارة الصفحات', path: '/admin/pages' },
    { icon: Settings, label: t('Settings'), path: '/admin/settings' },
  ];

  const isActive = (path: string) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="bg-background-light shadow-lg h-screen w-64 fixed right-0 top-0 overflow-y-auto border-l border-border scrollbar-hide">
      <div className="p-6 border-b border-border flex items-center gap-3">
        {settings.logo && <img src={settings.logo} alt="Logo" className="h-8 w-auto" />}
        <div>
            <h1 className="text-xl font-bold text-primary">{settings.siteName}</h1>
            <p className="text-sm text-text-dim mt-1">{t('Admin Panel')}</p>
        </div>
      </div>

      <nav className="mt-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center px-6 py-3 text-text-dim hover:bg-border hover:text-text transition-colors ${
                isActive(item.path) ? 'bg-border text-primary border-l-4 border-primary' : ''
              }`}
            >
              <Icon className="w-5 h-5 ml-3" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-0 w-full p-6 border-t border-border bg-background-light">
        <div className="mb-4">
          <LanguageSwitcher />
        </div>
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5 ml-3" />
          {t('Logout')}
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
