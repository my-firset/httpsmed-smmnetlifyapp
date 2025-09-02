import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { mockOrders } from '../../data/mockData';
import { Order } from '../../types';
import { Search, Copy, Check, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const OrderProgressBar: React.FC<{ order: Order }> = ({ order }) => {
    const { status, quantity, remains } = order;
    let progress = 0;
    
    if (status === 'completed') {
        progress = 100;
    } else if (status === 'inprogress' || status === 'partial') {
        progress = ((quantity - remains) / quantity) * 100;
    }

    let colorClass = 'bg-primary';
    if (status === 'completed') colorClass = 'bg-green-500';
    if (status === 'canceled') colorClass = 'bg-red-500';
    if (status === 'partial') colorClass = 'bg-orange-400';

    return (
        <div className="w-full bg-border rounded-full h-2.5">
            <div className={`${colorClass} h-2.5 rounded-full`} style={{ width: `${progress}%` }}></div>
        </div>
    );
};

const statusMapping: { [key in Order['status']]: { text: string; color: string } } = {
    pending: { text: 'معلق', color: 'text-yellow-400' },
    inprogress: { text: 'قيد التنفيذ', color: 'text-blue-400' },
    processing: { text: 'معالجة', color: 'text-blue-400' },
    completed: { text: 'مكتمل', color: 'text-green-400' },
    partial: { text: 'جزئي', color: 'text-orange-400' },
    canceled: { text: 'ملغي', color: 'text-red-500' },
};

const OrdersPage: React.FC = () => {
    const { t } = useTranslation();
    const [orders] = useState<Order[]>(mockOrders);
    const [filter, setFilter] = useState<string>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const handleCopy = async (id: string) => {
        if (!navigator.clipboard) {
          toast.error('متصفحك لا يدعم النسخ التلقائي.');
          return;
        }
        try {
          await navigator.clipboard.writeText(id);
          setCopiedId(id);
          toast.success(`تم نسخ رقم الطلب #${id}`);
          setTimeout(() => setCopiedId(null), 2000);
        } catch (err) {
          console.error('Failed to copy: ', err);
          toast.error('فشل النسخ. قد تكون هناك قيود على الأمان في متصفحك.');
        }
    };

    const filteredOrders = orders
        .filter(order => filter === 'all' || order.status === filter)
        .filter(order => 
            order.id.includes(searchTerm) || 
            order.link.toLowerCase().includes(searchTerm.toLowerCase())
        );

    const tabs: { key: string, label: string }[] = [
        { key: 'all', label: 'جميع الطلبات' },
        { key: 'inprogress', label: 'قيد التنفيذ' },
        { key: 'completed', label: 'مكتمل' },
        { key: 'pending', label: 'معلق' },
        { key: 'canceled', label: 'ملغي' },
    ];

    return (
        <div className="p-8">
            <motion.h1 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-text mb-6"
            >
                {t('Orders')}
            </motion.h1>

            <div className="bg-background-light rounded-xl shadow-lg border border-border p-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                    <div className="flex items-center gap-2 border-b border-border w-full md:w-auto overflow-x-auto scrollbar-hide">
                        {tabs.map(tab => (
                            <button
                                key={tab.key}
                                onClick={() => setFilter(tab.key)}
                                className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${filter === tab.key ? 'text-primary border-b-2 border-primary' : 'text-text-dim hover:text-text'}`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-dim w-5 h-5" />
                        <input
                            type="text"
                            placeholder="ابحث بالرابط أو رقم الطلب..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-border">
                        <thead className="bg-border/10">
                            <tr>
                                <th className="px-4 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">ID</th>
                                <th className="px-4 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">الخدمة</th>
                                <th className="px-4 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">البداية</th>
                                <th className="px-4 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">التقدم</th>
                                <th className="px-4 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">السعر</th>
                                <th className="px-4 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">التاريخ</th>
                                <th className="px-4 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">إجراءات</th>
                            </tr>
                        </thead>
                        <tbody className="bg-background-light divide-y divide-border">
                            {filteredOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-border/10">
                                    <td className="px-4 py-4 whitespace-nowrap text-sm">
                                        <div className="flex items-center gap-2 text-text-dim">
                                            <span>{order.id}</span>
                                            <button onClick={() => handleCopy(order.id)}>
                                                {copiedId === order.id ? <Check className="w-4 h-4 text-green-400"/> : <Copy className="w-4 h-4 hover:text-primary"/>}
                                            </button>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-text font-medium truncate max-w-xs">{order.link}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-text-dim">{order.startCount}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-text-dim w-48">
                                        <div className="flex flex-col">
                                            <OrderProgressBar order={order} />
                                            <div className="flex justify-between text-xs mt-1">
                                                <span>{order.quantity - order.remains} / {order.quantity}</span>
                                                <span className={statusMapping[order.status].color}>{statusMapping[order.status].text}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-text">{order.charge.toFixed(2)} {t('EGP')}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-text-dim">{new Date(order.createdAt).toLocaleDateString('ar-EG')}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm">
                                        <button className="text-primary hover:text-primary-light flex items-center gap-1">
                                            <RefreshCw className="w-4 h-4"/>
                                            {t('Reorder')}
                                        </button>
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

export default OrdersPage;
