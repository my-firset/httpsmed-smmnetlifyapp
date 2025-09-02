import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import VodafonePayment from '../../components/Payment/VodafonePayment';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import { PaymentMethod } from '../../types';
import { Wallet, CreditCard, Smartphone } from 'lucide-react';

const PaymentMethodCard: React.FC<{method: PaymentMethod, onSelect: () => void}> = ({ method, onSelect }) => {
    let Icon = Wallet;
    if (method.name.toLowerCase().includes('card')) Icon = CreditCard;
    if (method.name.toLowerCase().includes('فودافون') || method.name.toLowerCase().includes('vodafone')) Icon = Smartphone;

    return (
        <div onClick={onSelect} className="bg-background-light p-4 rounded-lg border border-border cursor-pointer hover:border-primary transition-all">
            <div className="flex items-center gap-4">
                <Icon className="w-8 h-8 text-primary" />
                <div>
                    <h3 className="font-bold text-text">{method.name}</h3>
                    <p className="text-xs text-text-dim">{method.type === 'manual' ? 'دفع يدوي' : 'دفع تلقائي'}</p>
                </div>
            </div>
        </div>
    );
}

const BalancePage: React.FC = () => {
  const location = useLocation();
  const { t } = useTranslation();
  const { updateBalance } = useAuth();
  const { settings } = useSettings();
  
  const initialAmount = location.state?.amount || '';
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);

  const handlePaymentSubmit = (paymentData: any) => {
    console.log('Payment submitted:', paymentData);
    
    toast.loading('تم استلام طلبك، سيتم مراجعته الآن...', { id: 'payment-toast' });

    // Simulate admin approval after a few seconds
    setTimeout(() => {
      const amount = Number(paymentData.amount);
      updateBalance(amount, 'add');
      
      toast.dismiss('payment-toast');
      const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-correct-answer-notification-949.mp3');
      audio.play().catch(e => console.error("Error playing sound:", e));
      toast.success(`تم إضافة ${amount} ${t('EGP')} إلى رصيدك بنجاح!`, {
        duration: 6000,
        icon: '🎉',
      });
      setSelectedMethod(null); // Go back to selection
    }, 4000);
  };

  const enabledMethods = settings.paymentMethods.filter(m => m.enabled);

  if (selectedMethod) {
    // For now, only Vodafone Cash component is implemented, we'll use it for any manual method.
    return (
        <div className="p-8">
            <button onClick={() => setSelectedMethod(null)} className="text-sm text-text-dim hover:text-primary mb-4">&larr; العودة لاختيار طريقة الدفع</button>
            <VodafonePayment
                method={selectedMethod}
                amount={initialAmount}
                onPaymentSubmit={handlePaymentSubmit}
            />
        </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-text mb-8">{t('Add Balance')}</h1>
      <div className="max-w-md mx-auto">
        <h2 className="text-lg font-semibold text-text-dim mb-4">اختر طريقة الدفع المفضلة</h2>
        <div className="space-y-4">
            {enabledMethods.length > 0 ? enabledMethods.map(method => (
                <PaymentMethodCard key={method.id} method={method} onSelect={() => setSelectedMethod(method)} />
            )) : (
                <div className="text-center text-text-dim p-8 bg-background-light rounded-lg">
                    لا توجد طرق دفع متاحة حالياً.
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default BalancePage;
