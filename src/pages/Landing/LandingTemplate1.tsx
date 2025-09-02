import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Instagram, Youtube, Facebook, Twitter, ArrowRight, Star, Loader
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import { fetchProviderServices } from '../../services/providerApi';
import { useQuery } from '../../hooks/useQuery';
import ApiErrorDisplay from '../../components/Common/ApiErrorDisplay';

const LandingTemplate1: React.FC = () => {
  const { settings } = useSettings();
  const { data: services, isLoading, error } = useQuery(fetchProviderServices);

  const platformIcons: {[key: string]: React.ElementType} = {
    instagram: Instagram,
    youtube: Youtube,
    facebook: Facebook,
    twitter: Twitter,
    default: Star
  };

  return (
    <div className="min-h-screen bg-background text-text">
      <header className="bg-background-light/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            {settings.logo && <img src={settings.logo} alt="Logo" className="h-8 w-auto" />}
            <h1 className="text-2xl font-bold text-primary">{settings.siteName}</h1>
          </div>
          <div className="flex items-center space-x-4 space-x-reverse">
            <Link to="/login" className="text-text-dim hover:text-primary transition-colors">تسجيل الدخول</Link>
            <Link to="/login" className="bg-gradient-to-r from-primary to-secondary text-background px-6 py-2 rounded-full font-bold hover:brightness-110 transition-all">ابدأ الآن</Link>
          </div>
        </div>
      </header>

      <main>
        <section className="py-20 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold text-text mb-4"
          >
            {settings.landingPageContent.headline}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-dim max-w-3xl mx-auto mb-8"
          >
            {settings.landingPageContent.subheadline}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/login" className="bg-primary text-background px-10 py-4 rounded-full text-lg font-bold hover:brightness-110 transition-all shadow-lg hover:shadow-primary/20 transform hover:scale-105 inline-flex items-center gap-2">
              استكشف الخدمات <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </section>

        <section className="py-16 bg-background-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center text-text mb-12">جميع الخدمات في مكان واحد</h2>
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <Loader className="w-12 h-12 animate-spin text-primary" />
              </div>
            ) : error ? (
              <ApiErrorDisplay />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {services?.slice(0, 12).map((service, index) => {
                  const Icon = platformIcons[service.platform] || platformIcons.default;
                  return (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-background rounded-xl p-6 border border-border hover:border-primary transition-all flex flex-col"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <Icon className="w-6 h-6 text-primary" />
                        <h3 className="font-bold text-text truncate">{service.name}</h3>
                      </div>
                      <p className="text-sm text-text-dim flex-grow">{service.category}</p>
                      <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
                        <div className="text-lg font-bold text-primary">
                          {service.price.toFixed(2)} <span className="text-xs text-text-dim">/ 1k</span>
                        </div>
                        <Link to="/login" className="text-sm font-semibold text-primary hover:underline">اطلب الآن</Link>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="bg-background border-t border-border py-8 text-center text-text-dim">
        &copy; {new Date().getFullYear()} {settings.siteName}. جميع الحقوق محفوظة.
      </footer>
    </div>
  );
};

export default LandingTemplate1;
