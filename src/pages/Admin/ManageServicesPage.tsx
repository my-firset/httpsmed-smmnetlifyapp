import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Service } from '../../types';
import { fetchProviderServices } from '../../services/providerApi';
import { RefreshCw, Tag, DollarSign, CheckCircle, XCircle, Loader } from 'lucide-react';
import toast from 'react-hot-toast';

const ManageServicesPage: React.FC = () => {
  const { t } = useTranslation();
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSync = async () => {
    setIsLoading(true);
    setError(null);
    toast.loading('جاري مزامنة الخدمات من المزود...');

    try {
      const providerServices = await fetchProviderServices();
      setServices(providerServices);
      toast.dismiss();
      toast.success(`تمت مزامنة ${providerServices.length} خدمة بنجاح!`);
    } catch (err: any) {
      toast.dismiss();
      toast.error(err.message || 'فشلت عملية المزامنة.');
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Initial sync on component mount
    handleSync();
  }, []);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-text"
        >
          {t('Manage Services')}
        </motion.h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSync}
          disabled={isLoading}
          className="flex items-center gap-2 bg-primary text-background font-bold py-2 px-4 rounded-lg hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? <Loader className="animate-spin w-5 h-5" /> : <RefreshCw className="w-5 h-5" />}
          {t('Sync with Provider')}
        </motion.button>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-lg mb-6">
          <p><strong>خطأ:</strong> {error}</p>
          <p className="text-sm mt-2">ملاحظة: للاتصال بواجهة برمجة التطبيقات (API) من المتصفح مباشرة، يتم استخدام خادم وكيل (proxy). قد تحتاج إلى طلب وصول مؤقت له من <a href="https://cors-anywhere.herokuapp.com/corsdemo" target="_blank" rel="noopener noreferrer" className="underline">هنا</a> إذا استمر الخطأ.</p>
        </div>
      )}

      <div className="bg-background-light rounded-xl shadow-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border">
            <thead className="bg-border/20">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">{t('Service Name')}</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">{t('Category')}</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">{t('Provider Price')}</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">{t('Site Price')} (30%)</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">{t('Status')}</th>
              </tr>
            </thead>
            <tbody className="bg-background-light divide-y divide-border">
              {isLoading && services.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12">
                    <Loader className="animate-spin w-8 h-8 mx-auto text-primary" />
                    <p className="mt-2 text-text-dim">جاري تحميل الخدمات...</p>
                  </td>
                </tr>
              ) : services.map((service) => (
                <tr key={service.id} className="hover:bg-border/20">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text">{service.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-dim">{service.category}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-dim">
                    <DollarSign className="w-4 h-4 inline-block text-red-400 ml-1" />
                    {service.providerPrice?.toFixed(2)} {t('EGP')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-primary font-bold">
                    <Tag className="w-4 h-4 inline-block text-green-400 ml-1" />
                    {service.price.toFixed(2)} {t('EGP')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full ${
                      service.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {service.status === 'active' ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                      {service.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageServicesPage;
