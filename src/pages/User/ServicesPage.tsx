import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Service } from '../../types';
import { fetchProviderServices } from '../../services/providerApi';
import { Tag, DollarSign, ShoppingCart, Link as LinkIcon, Hash, Loader, Info } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';

const ServicesPage: React.FC = () => {
  const { t } = useTranslation();
  const { updateBalance } = useAuth();
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quantity, setQuantity] = useState('');
  const [link, setLink] = useState('');
  const [orderCost, setOrderCost] = useState(0);

  useEffect(() => {
    const loadServices = async () => {
      setIsLoading(true);
      try {
        const providerServices = await fetchProviderServices();
        setServices(providerServices);
      } catch (error) {
        toast.error("فشل في تحميل الخدمات.");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    loadServices();
  }, []);
  
  useEffect(() => {
    if (selectedService && quantity) {
      const numQuantity = parseInt(quantity, 10);
      if (!isNaN(numQuantity)) {
        const cost = (numQuantity / 1000) * selectedService.price;
        setOrderCost(cost);
      }
    } else {
      setOrderCost(0);
    }
  }, [quantity, selectedService]);

  const openOrderModal = (service: Service) => {
    setSelectedService(service);
    setQuantity(service.minQuantity.toString());
    setLink('');
    setIsModalOpen(true);
  };

  const closeOrderModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService) return;

    const numQuantity = parseInt(quantity, 10);
    if (numQuantity < selectedService.minQuantity || numQuantity > selectedService.maxQuantity) {
      toast.error(`الكمية يجب أن تكون بين ${selectedService.minQuantity} و ${selectedService.maxQuantity}`);
      return;
    }
    
    updateBalance(orderCost, 'subtract');
    toast.success(`تم استلام طلبك لخدمة "${selectedService.name}" بنجاح!`);
    closeOrderModal();

    // Simulate order status notifications
    const orderId = Math.floor(Math.random() * 10000);
    setTimeout(() => {
        toast(`طلبك #${orderId} قيد التنفيذ الآن.`, { icon: '⏳' });
    }, 5000);

    setTimeout(() => {
        toast.success(`اكتمل طلبك #${orderId} بنجاح!`, { icon: '✅' });
    }, 15000);
  };

  const serviceCategories = [...new Set(services.map(s => s.category))];

  return (
    <div className="p-8">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-text mb-8"
      >
        {t('Services')}
      </motion.h1>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Loader className="w-12 h-12 animate-spin text-primary" />
        </div>
      ) : (
        <div className="space-y-12">
          {serviceCategories.map(category => (
            <div key={category}>
              <h2 className="text-2xl font-bold text-primary mb-4 border-b-2 border-border pb-2">{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.filter(s => s.category === category).map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-background-light rounded-xl shadow-lg border border-border p-6 flex flex-col justify-between hover:border-primary hover:shadow-primary/20 transition-all"
                  >
                    <div>
                      <h3 className="font-bold text-lg text-text mb-2">{service.name}</h3>
                      <div className="flex items-center text-primary font-bold text-xl mb-4">
                        <DollarSign className="w-5 h-5 ml-1" />
                        {service.price.toFixed(2)}
                        <span className="text-sm text-text-dim mr-1">/ {t('Price per 1000')}</span>
                      </div>
                      <p className="text-sm text-text-dim mb-4 flex items-center gap-2">
                        <Info className="w-4 h-4 text-primary/70" />
                        {t('Min')}: {service.minQuantity} | {t('Max')}: {service.maxQuantity.toLocaleString()}
                      </p>
                    </div>
                    <button 
                      onClick={() => openOrderModal(service)}
                      className="w-full mt-4 flex items-center justify-center gap-2 bg-primary text-background font-bold py-2 rounded-lg hover:brightness-110 transition-transform transform hover:scale-105"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      {t('Order Now')}
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      
      {isModalOpen && selectedService && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-background-light rounded-2xl shadow-2xl max-w-md w-full p-6 border border-border"
          >
            <h3 className="text-xl font-bold text-text mb-2">{t('Order for')}</h3>
            <p className="text-primary mb-6">{selectedService.name}</p>
            
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-dim mb-2">{t('Link')}</label>
                <div className="relative">
                  <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-dim w-5 h-5" />
                  <input type="text" value={link} onChange={e => setLink(e.target.value)} placeholder="https://..." className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-3" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-text-dim mb-2">{t('Quantity')}</label>
                <div className="relative">
                  <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-dim w-5 h-5" />
                  <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} min={selectedService.minQuantity} max={selectedService.maxQuantity} className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-3" required />
                </div>
                <p className="text-xs text-text-dim mt-1">{t('Min')}: {selectedService.minQuantity}, {t('Max')}: {selectedService.maxQuantity}</p>
              </div>

              <div className="bg-border/20 p-3 rounded-lg text-center">
                <p className="text-text-dim text-sm">التكلفة الإجمالية</p>
                <p className="text-primary font-bold text-2xl">{orderCost.toFixed(2)} {t('EGP')}</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={closeOrderModal} className="flex-1 py-3 border border-border text-text-dim rounded-lg hover:bg-border transition-colors">
                  {t('Cancel')}
                </button>
                <button type="submit" className="flex-1 bg-primary text-background font-bold py-3 rounded-lg hover:brightness-110">
                  {t('Place Order')}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
