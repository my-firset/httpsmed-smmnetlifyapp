import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../../context/SettingsContext';
import { PaymentMethod } from '../../types';
import { Plus, Trash2, Save, CreditCard, Edit, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const ManagePaymentMethodsPage: React.FC = () => {
    const { t } = useTranslation();
    const { settings, setSettings } = useSettings();
    const [localMethods, setLocalMethods] = useState<PaymentMethod[]>(settings.paymentMethods);
    const [editingId, setEditingId] = useState<string | null>(null);

    const handleMethodChange = (id: string, field: keyof PaymentMethod, value: string | boolean) => {
        setLocalMethods(prev => prev.map(m => m.id === id ? { ...m, [field]: value } : m));
    };

    const addMethod = () => {
        const newMethod: PaymentMethod = {
            id: Date.now().toString(),
            name: 'طريقة دفع جديدة',
            details: '',
            enabled: false,
            type: 'manual',
        };
        setLocalMethods(prev => [...prev, newMethod]);
        setEditingId(newMethod.id);
    };

    const removeMethod = (id: string) => {
        setLocalMethods(prev => prev.filter(m => m.id !== id));
    };

    const handleSave = () => {
        setSettings({ ...settings, paymentMethods: localMethods });
        toast.success('تم حفظ طرق الدفع بنجاح!');
        setEditingId(null);
    };

    return (
        <div className="p-8">
            <motion.h1 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-text mb-8"
            >
                إدارة طرق الدفع
            </motion.h1>

            <div className="bg-background-light rounded-xl shadow-lg border border-border p-6">
                <div className="space-y-4 mb-6">
                    {localMethods.map(method => (
                        <div key={method.id} className="bg-background p-4 rounded-lg border border-border">
                            {editingId === method.id ? (
                                <div className="space-y-3">
                                    <input 
                                        type="text" 
                                        value={method.name} 
                                        onChange={(e) => handleMethodChange(method.id, 'name', e.target.value)}
                                        className="w-full bg-background-light border border-border rounded-lg p-2 font-semibold text-text text-lg"
                                    />
                                    <textarea 
                                        value={method.details}
                                        onChange={(e) => handleMethodChange(method.id, 'details', e.target.value)}
                                        placeholder="تفاصيل طريقة الدفع (مثال: رقم المحفظة، تعليمات التحويل)"
                                        className="w-full bg-background-light border border-border rounded-lg p-2 mt-2 text-sm"
                                        rows={2}
                                    />
                                    <div className="flex justify-end">
                                        <button onClick={() => setEditingId(null)} className="flex items-center gap-1 text-primary hover:text-primary-light">
                                            <Check className="w-5 h-5" /> حفظ
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold text-text text-lg">{method.name}</h3>
                                        <p className="text-sm text-text-dim">{method.details}</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <label className="flex items-center cursor-pointer">
                                            <input type="checkbox" checked={method.enabled} onChange={(e) => handleMethodChange(method.id, 'enabled', e.target.checked)} className="sr-only peer" />
                                            <div className="relative w-11 h-6 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                                        </label>
                                        <button onClick={() => setEditingId(method.id)} className="text-text-dim hover:text-primary"><Edit className="w-5 h-5"/></button>
                                        <button onClick={() => removeMethod(method.id)} className="text-red-500 hover:text-red-400"><Trash2 className="w-5 h-5"/></button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                
                <button onClick={addMethod} className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-border text-text-dim py-3 rounded-lg hover:border-primary hover:text-primary mb-6">
                    <Plus /> إضافة طريقة دفع يدوية
                </button>

                <button onClick={handleSave} className="w-full flex items-center justify-center gap-2 bg-primary text-background font-bold py-3 rounded-lg hover:brightness-110 text-lg">
                    <Save className="w-6 h-6" />
                    حفظ جميع التغييرات
                </button>
            </div>
        </div>
    );
};

export default ManagePaymentMethodsPage;
