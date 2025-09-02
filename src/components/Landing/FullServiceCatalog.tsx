import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Instagram, Youtube, Facebook, Twitter, Star, Loader, ShoppingCart, DollarSign
} from 'lucide-react';
import { useQuery } from '../../hooks/useQuery';
import { fetchProviderServices } from '../../services/providerApi';
import ApiErrorDisplay from '../Common/ApiErrorDisplay';
import { Service } from '../../types';
import { useTranslation } from 'react-i18next';

const platformIcons: {[key: string]: React.ElementType} = {
  instagram: Instagram,
  youtube: Youtube,
  facebook: Facebook,
  twitter: Twitter,
  default: Star
};

const FullServiceCatalog: React.FC = () => {
  const { data: services, isLoading, error } = useQuery(fetchProviderServices);
  const { t } = useTranslation();

  const serviceCategories = services ? [...new Set(services.map(s => s.category))] : [];

  return (
    <section className="py-16 bg-background-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-text mb-4">كتالوج الخدمات المتكامل</h2>
          <p className="text-text-dim max-w-2xl mx-auto">تصفح جميع خدماتنا لتعزيز حضورك الرقمي على كافة المنصات.</p>
        </div>

        {isLoading && (
          <div className="flex justify-center items-center h-64">
            <Loader className="w-12 h-12 animate-spin text-primary" />
          </div>
        )}

        {error && <ApiErrorDisplay />}

        {services && services.length > 0 && (
          <div className="space-y-16">
            {serviceCategories.map(category => (
              <div key={category}>
                <motion.h3 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-3xl font-bold text-primary mb-6 border-r-4 border-primary pr-4"
                >
                  {category}
                </motion.h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {services.filter(s => s.category === category).map((service, index) => {
                    const Icon = platformIcons[service.platform] || platformIcons.default;
                    return (
                      <motion.div
                        key={service.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.03 }}
                        className="bg-background rounded-xl shadow-lg border border-border p-6 flex flex-col justify-between hover:border-primary hover:shadow-primary/20 transition-all group"
                      >
                        <div>
                          <div className="flex items-start gap-3 mb-3">
                            <Icon className="w-8 h-8 text-primary/80 mt-1 flex-shrink-0" />
                            <h4 className="font-bold text-text">{service.name}</h4>
                          </div>
                          <p className="text-xs text-text-dim mb-4">
                            الحد الأدنى: {service.minQuantity} | الحد الأقصى: {service.maxQuantity.toLocaleString()}
                          </p>
                        </div>
                        <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
                          <div className="text-xl font-bold text-primary flex items-center">
                            <DollarSign className="w-5 h-5" />
                            {service.price.toFixed(2)}
                            <span className="text-xs text-text-dim mr-1">
                              {t('EGP')} / 1k
                            </span>
                          </div>
                          <Link to="/login" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1 group-hover:text-secondary transition-colors">
                            <ShoppingCart className="w-4 h-4" />
                            اطلب الآن
                          </Link>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FullServiceCatalog;
