import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Upload, 
  MessageCircle, 
  Copy, 
  Check,
  Smartphone,
  User,
  Image,
  Wallet
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import { PaymentMethod } from '../../types';

interface VodafonePaymentProps {
  method: PaymentMethod;
  amount: number | string;
  onPaymentSubmit: (paymentData: PaymentData) => void;
}

interface PaymentData {
  amount: number;
  senderNumber: string;
  screenshot?: File;
}

const VodafonePayment: React.FC<VodafonePaymentProps> = ({ 
  method,
  amount, 
  onPaymentSubmit 
}) => {
  const { t } = useTranslation();
  const [paymentAmount, setPaymentAmount] = useState(amount);
  const [senderNumber, setSenderNumber] = useState('');
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [copiedNumber, setCopiedNumber] = useState(false);

  const whatsappNumber = '201277181217';

  const handleCopy = async (text: string) => {
    if (!navigator.clipboard) {
      toast.error('متصفحك لا يدعم النسخ التلقائي.');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNumber(true);
      toast.success('تم نسخ الرقم بنجاح!');
      setTimeout(() => setCopiedNumber(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast.error('فشل النسخ. قد تكون هناك قيود على الأمان في متصفحك.');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setScreenshot(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentAmount || !senderNumber || !screenshot) {
      toast.error('يرجى ملء جميع البيانات المطلوبة');
      return;
    }
    const paymentData: PaymentData = { amount: Number(paymentAmount), senderNumber, screenshot };
    onPaymentSubmit(paymentData);
    sendToWhatsApp();
  };

  const sendToWhatsApp = () => {
    const message = `
🔹 طلب شحن رصيد - ${method.name} 🔹
💰 المبلغ: ${paymentAmount} جنيه
📱 رقم المحول منه: ${senderNumber}
📞 تفاصيل التحويل: ${method.details}
سيتم إرسال لقطة الشاشة منفصلة.
    `;
    const encodedMessage = encodeURIComponent(message.trim());
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-background-light rounded-2xl shadow-2xl max-w-md w-full mx-auto border border-border"
    >
      <div className="p-6">
        <div className="text-center mb-6">
          <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Smartphone className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-text mb-2">شحن الرصيد - {method.name}</h2>
        </div>

        <div className="bg-background border border-border rounded-lg p-4 mb-6 text-center">
            <p className="text-sm text-text-dim">قم بالتحويل إلى:</p>
            <div className="flex items-center justify-center gap-4 my-2">
              <p className="font-bold text-xl text-text font-mono tracking-widest">{method.details}</p>
              <button onClick={() => handleCopy(method.details)} className="text-primary hover:text-primary-light">
                {copiedNumber ? <Check className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
              </button>
            </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-dim mb-2">
              <Wallet className="w-4 h-4 inline ml-1" />
              المبلغ الذي قمت بتحويله
            </label>
            <input
              type="number"
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(e.target.value)}
              placeholder="اكتب المبلغ هنا"
              className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-dim mb-2">
              <User className="w-4 h-4 inline ml-1" />
              رقمك (المحول منه)
            </label>
            <input
              type="tel"
              value={senderNumber}
              onChange={(e) => setSenderNumber(e.target.value)}
              placeholder="01xxxxxxxxx"
              className="w-full bg-background border border-border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-dim mb-2">
              <Image className="w-4 h-4 inline ml-1" />
              لقطة شاشة العملية
            </label>
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors">
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="screenshot-upload" required />
              <label htmlFor="screenshot-upload" className="cursor-pointer flex flex-col items-center">
                <Upload className="w-8 h-8 text-text-dim mb-2" />
                <span className="text-sm text-text-dim">
                  {screenshot ? screenshot.name : 'اختر صورة لقطة الشاشة'}
                </span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center"
          >
            <MessageCircle className="w-5 h-5 ml-2" />
            إرسال لتأكيد الدفع
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default VodafonePayment;
