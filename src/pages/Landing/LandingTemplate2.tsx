import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  BarChart, Shield, Zap, Users, ArrowRight
} from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

const LandingTemplate2: React.FC = () => {
  const { settings } = useSettings();

  const features = [
    { icon: Zap, title: "تنفيذ فوري", description: "تبدأ طلباتك في المعالجة فورًا بعد تأكيدها." },
    { icon: Shield, title: "آمن وموثوق", description: "نستخدم طرقًا آمنة 100% للحفاظ على حساباتك." },
    { icon: BarChart, title: "نتائج حقيقية", description: "خدمات عالية الجودة تضمن تفاعلًا ونموًا حقيقيًا." },
    { icon: Users, title: "دعم فني 24/7", description: "فريقنا جاهز لمساعدتك في أي وقت عبر الواتساب." },
  ];

  return (
    <div className="min-h-screen bg-background text-text">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 -z-10"></div>
        
        <header className="absolute inset-x-0 top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              {settings.logo && <img src={settings.logo} alt="Logo" className="h-10 w-auto" />}
              <h1 className="text-2xl font-bold text-text">{settings.siteName}</h1>
            </div>
            <Link to="/login" className="bg-background/50 backdrop-blur-sm border border-border px-6 py-2 rounded-full font-bold hover:bg-background/80 transition-all">
              تسجيل الدخول
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-6 pb-24 pt-32 sm:pt-48 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold tracking-tight text-text sm:text-6xl"
            >
              {settings.landingPageContent.headline}
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-lg leading-8 text-text-dim"
            >
              {settings.landingPageContent.subheadline}
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-10 flex items-center justify-center gap-x-6"
            >
              <Link to="/login" className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-background shadow-sm hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                ابدأ الآن مجانًا
              </Link>
              <Link to="/login" className="text-sm font-semibold leading-6 text-text-dim flex items-center gap-2">
                شاهد الخدمات <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </main>
      </div>

      <div className="bg-background-light py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-primary">لماذا تختارنا؟</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-text sm:text-4xl">كل ما تحتاجه للنمو في مكان واحد</p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
              {features.map((feature, index) => (
                <motion.div 
                  key={feature.title} 
                  className="relative pl-16"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <dt className="text-base font-semibold leading-7 text-text">
                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                      <feature.icon className="h-6 w-6 text-background" aria-hidden="true" />
                    </div>
                    {feature.title}
                  </dt>
                  <dd className="mt-2 text-base leading-7 text-text-dim">{feature.description}</dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <footer className="bg-background border-t border-border py-8 text-center text-text-dim">
        &copy; {new Date().getFullYear()} {settings.siteName}. جميع الحقوق محفوظة.
      </footer>
    </div>
  );
};

export default LandingTemplate2;
