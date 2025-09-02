import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, 
  DollarSign, 
  Clock, 
  CheckCircle,
  TrendingUp,
  Package,
  Plus
} from 'lucide-react';
import StatsCard from '../../components/Dashboard/StatsCard';
import { useAuth } from '../../context/AuthContext';
import { mockOrders } from '../../data/mockData';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const userOrders = mockOrders.filter(order => order.userId === user?.id);
  const completedOrders = userOrders.filter(order => order.status === 'completed').length;
  const pendingOrders = userOrders.filter(order => order.status === 'pending').length;
  const totalSpent = userOrders.reduce((sum, order) => sum + order.charge, 0);

  const handleAddBalance = (amount?: number) => {
    navigate('/dashboard/balance', { state: { amount } });
  };

  const statusMapping: { [key: string]: string } = {
    completed: t('Completed'),
    pending: t('Pending'),
    inprogress: t('In Progress'),
    processing: t('Processing'),
  };

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-text mb-2">
          {t('Welcome')}, {user?.name}
        </h1>
        <p className="text-text-dim">إليك نظرة عامة على نشاطك</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="relative">
          <StatsCard
            title={t('Current Balance')}
            value={`${user?.balance?.toFixed(2) || '0.00'} ${t('EGP')}`}
            icon={DollarSign}
            color="bg-primary"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleAddBalance()}
            className="absolute top-4 left-4 bg-primary/80 text-white p-2 rounded-full hover:bg-primary transition-colors"
            title={t('Add Balance')}
          >
            <Plus className="w-4 h-4" />
          </motion.button>
        </div>
        
        <StatsCard title={t('Total Orders')} value={userOrders.length} icon={ShoppingBag} color="bg-secondary" />
        <StatsCard title={t('Completed Orders')} value={completedOrders} icon={CheckCircle} color="bg-green-500" />
        <StatsCard title={t('Pending Orders')} value={pendingOrders} icon={Clock} color="bg-yellow-500" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <StatsCard title={t('Total Spent')} value={`${totalSpent.toFixed(2)} ${t('EGP')}`} icon={TrendingUp} color="bg-purple-500" />
        <StatsCard title={t('Used Services')} value={new Set(userOrders.map(o => o.serviceId)).size} icon={Package} color="bg-indigo-500" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-r from-primary to-secondary rounded-xl p-6 text-background mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-2">{t('Quick Balance Top-up')}</h3>
            <p className="opacity-90">{t('Top-up your balance easily via Vodafone Cash')}</p>
          </div>
          <div className="flex gap-2">
            {[50, 100, 200, 500].map((amount) => (
              <button
                key={amount}
                onClick={() => handleAddBalance(amount)}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all backdrop-blur-sm"
              >
                {amount} {t('EGP')}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-background-light rounded-xl shadow-lg border border-border p-6"
      >
        <h3 className="text-lg font-semibold text-text mb-4">{t('Latest Orders')}</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border">
            <thead className="bg-border/20">
              <tr>
                {['Order ID', 'Link', 'Quantity', 'Charge', 'Status'].map(header => (
                  <th key={header} className="px-6 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">{t(header)}</th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-background-light divide-y divide-border">
              {userOrders.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-border/20">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-text">#{order.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-dim">{order.link.substring(0, 30)}...</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-dim">{order.quantity.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-dim">{order.charge.toFixed(2)} {t('EGP')}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      order.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                      order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                      order.status === 'inprogress' ? 'bg-blue-500/20 text-blue-400' : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {statusMapping[order.status] || order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default UserDashboard;
