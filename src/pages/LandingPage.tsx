import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight
} from 'lucide-react';
import FallingIcons from '../components/Common/FallingIcons';
import { useSettings } from '../context/SettingsContext';
import FullServiceCatalog from '../components/Landing/FullServiceCatalog';

const LandingPage: React.FC = () => {
  const { settings } = useSettings();

  return (
    <div className="min-h-screen bg-background text-text">
      <header className="bg-background-light/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              {settings.logo && <img src={settings.logo} alt="Logo" className="h-8 w-auto" />}
              <h1 className="text-2xl font-bold text-primary">{settings.siteName}</h1>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <Link to="/login" className="text-text-dim hover:text-primary transition-colors">
                تسجيل الدخول
              </Link>
              <Link to="/login" className="bg-gradient-to-r from-primary to-secondary text-background px-6 py-2 rounded-full font-bold hover:brightness-110 transition-all">
                ابدأ الآن
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="relative py-20 overflow-hidden">
        <FallingIcons />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold text-text mb-6"
            >
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {settings.landingPageContent.headline.split(' ').slice(0, 2).join(' ')}
              </span>
              <br />
              {settings.landingPageContent.headline.split(' ').slice(2).join(' ')}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-text-dim mb-8 max-w-3xl mx-auto"
            >
              {settings.landingPageContent.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <a
                href="#services-catalog"
                className="bg-gradient-to-r from-primary to-secondary text-background px-8 py-4 rounded-full text-lg font-bold hover:brightness-110 transition-all shadow-lg hover:shadow-primary/20 transform hover:scale-105 inline-flex items-center gap-2"
              >
                تصفح جميع الخدمات
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <div id="services-catalog">
        <FullServiceCatalog />
      </div>

      <footer className="bg-background-light border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-text-dim">
          <p>&copy; {new Date().getFullYear()} {settings.siteName}. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
