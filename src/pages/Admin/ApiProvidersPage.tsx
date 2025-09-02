import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Provider } from '../../types';
import { Link, Key, Plus, Copy, Check, Globe, Activity } from 'lucide-react';
import toast from 'react-hot-toast';

const mockApiProviders: Provider[] = [
    { id: '1', name: 'FastFollows (Active)', apiUrl: 'https://fastfoollws.com/api/v2', apiKey: 'PJ9dK...FeT', balance: 1250.75, status: 'active', rate: 1.0, currency: 'USD' },
    { id: '2', name: 'SMM-Panel', apiUrl: 'https://smm-panel.com/api/v2', apiKey: 'SMM_..._XYZ', balance: 480.20, status: 'active', rate: 1.0, currency: 'USD' },
    { id: '3', name: 'JustAnotherPanel', apiUrl: 'https://justanotherpanel.com/api/v2', apiKey: 'JAP_..._123', balance: 0, status: 'inactive', rate: 1.0, currency: 'USD' },
    { id: '4', name: 'Peakerr', apiUrl: 'https://peakerr.com/api/v2', apiKey: 'PKR_..._ABC', balance: 890.00, status: 'active', rate: 1.0, currency: 'USD' },
];

const ApiProvidersPage: React.FC = () => {
  const { t } = useTranslation();
  const [providers, setProviders] = useState<Provider[]>(mockApiProviders);
  const [newApiUrl, setNewApiUrl] = useState('');
  const [newApiKey, setNewApiKey] = useState('');
  const [copied, setCopied] = useState(false);

  const siteApiKey = 'YOUR_SITE_API_KEY_FOR_USERS';

  const handleAddProvider = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newApiUrl || !newApiKey) {
      toast.error('يرجى ملء جميع الحقول');
      return;
    }
    const newProvider: Provider = {
      id: (providers.length + 1).toString(),
      name: `New Provider ${providers.length + 1}`,
      apiUrl: newApiUrl,
      apiKey: newApiKey,
      balance: 0,
      status: 'active',
      rate: 1.0,
      currency: 'USD'
    };
    setProviders([...providers, newProvider]);
    setNewApiUrl('');
    setNewApiKey('');
    toast.success('تمت إضافة المزود بنجاح');
  };

  const handleCopy = async () => {
    if (!navigator.clipboard) {
      toast.error('متصفحك لا يدعم النسخ التلقائي.');
      return;
    }
    try {
      await navigator.clipboard.writeText(siteApiKey);
      setCopied(true);
      toast.success('تم نسخ مفتاح الـ API');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast.error('فشل النسخ.');
    }
  };

  return (
    <div className="p-8">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-text mb-8"
      >
        {t('API Providers')}
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <div className="bg-background-light rounded-xl shadow-lg border border-border p-6">
                <h3 className="text-lg font-semibold text-text mb-4">{t('Add New Provider')}</h3>
                <form onSubmit={handleAddProvider} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-dim mb-2">{t('API URL')}</label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-dim w-5 h-5" />
                      <input type="text" value={newApiUrl} onChange={e => setNewApiUrl(e.target.value)} className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-3" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dim mb-2">{t('API Key')}</label>
                    <div className="relative">
                      <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-dim w-5 h-5" />
                      <input type="text" value={newApiKey} onChange={e => setNewApiKey(e.target.value)} className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-3" />
                    </div>
                  </div>
                  <button type="submit" className="w-full flex items-center justify-center gap-2 bg-primary text-background font-bold py-3 rounded-lg hover:brightness-110">
                    <Plus className="w-5 h-5" />
                    {t('Add New Provider')}
                  </button>
                </form>
            </div>
            <div className="bg-background-light rounded-xl shadow-lg border border-border">
                <h3 className="text-lg font-semibold text-text p-6">مزودي الخدمات</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <tbody className="divide-y divide-border">
                            {providers.map(provider => (
                                <tr key={provider.id}>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <span className={`w-2 h-2 rounded-full ${provider.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                            <span className="font-semibold text-text">{provider.name}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-sm text-text-dim truncate max-w-xs">{provider.apiUrl}</td>
                                    <td className="p-4 text-sm text-text-dim">${provider.balance.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div>
          <div className="bg-background-light rounded-xl shadow-lg border border-border p-6">
            <h3 className="text-lg font-semibold text-text mb-4">{t('Your API Key')}</h3>
            <p className="text-sm text-text-dim mb-4">استخدم هذا المفتاح لربط موقعك مع خدماتنا.</p>
            <div className="relative bg-background border border-border rounded-lg p-3 flex items-center justify-between">
              <code className="text-sm text-text-dim truncate">{siteApiKey}</code>
              <button onClick={handleCopy} className="text-primary hover:text-primary-light">
                {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiProvidersPage;
