import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  ShoppingBag, 
  DollarSign, 
  TrendingUp,
  Package,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import StatsCard from '../../components/Dashboard/StatsCard';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { mockOrders, mockUsers } from '../../data/mockData';
import { useTranslation } from 'react-i18next';

const AdminDashboard: React.FC = () => {
  const { t } = useTranslation();
  const totalUsers = mockUsers.length + 2; 
  const totalOrders = mockOrders.length;
  const completedOrders = mockOrders.filter(order => order.status === 'completed').length;
  const pendingOrders = mockOrders.filter(order => order.status === 'pending').length;
  const totalRevenue = mockOrders
    .filter(order => order.status === 'completed')
    .reduce((sum, order) => sum + order.charge, 0);

  const chartData = [
    { name: 'يناير', orders: 65, revenue: 1200 },
    { name: 'فبراير', orders: 89, revenue: 1800 },
    { name: 'مارس', orders: 78, revenue: 1600 },
    { name: 'أبريل', orders: 125, revenue: 2400 },
    { name: 'مايو', orders: 145, revenue: 2800 },
    { name: 'يونيو', orders: 178, revenue: 3200 },
  ];

  const platformData = [
    { name: 'Instagram', value: 45 },
    { name: 'YouTube', value: 25 },
    { name: 'TikTok', value: 20 },
    { name: 'Facebook', value: 10 },
  ];

  return (
    <div className="p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-text mb-2">{t('Dashboard')}</h1>
        <p className="text-text-dim">مرحباً بك في لوحة تحكم Media Marketing</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard title="إجمالي المستخدمين" value={totalUsers} icon={Users} color="bg-blue-500" />
        <StatsCard title="إجمالي الطلبات" value={totalOrders} icon={ShoppingBag} color="bg-green-500" />
        <StatsCard title="الإيرادات" value={`${totalRevenue.toFixed(2)} ${t('EGP')}`} icon={DollarSign} color="bg-purple-500" />
        <StatsCard title="معدل النمو" value="24%" icon={TrendingUp} color="bg-orange-500" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatsCard title="طلبات مكتملة" value={completedOrders} icon={CheckCircle} color="bg-emerald-500" />
        <StatsCard title="طلبات قيد المعالجة" value={mockOrders.filter(o => o.status === 'inprogress').length} icon={Clock} color="bg-yellow-500" />
        <StatsCard title="طلبات معلقة" value={pendingOrders} icon={AlertCircle} color="bg-red-500" />
        <StatsCard title="إجمالي الخدمات" value="24" icon={Package} color="bg-indigo-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-background-light rounded-xl shadow-lg border border-border p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-4">الطلبات الشهرية</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-text-dim)" />
              <YAxis stroke="var(--color-text-dim)" />
              <Tooltip contentStyle={{ backgroundColor: 'var(--color-background-light)', border: '1px solid var(--color-border)' }} />
              <Line type="monotone" dataKey="orders" stroke="var(--color-primary)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-background-light rounded-xl shadow-lg border border-border p-6"
        >
          <h3 className="text-lg font-semibold text-text mb-4">الإيرادات الشهرية</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" stroke="var(--color-text-dim)" />
              <YAxis stroke="var(--color-text-dim)" />
              <Tooltip contentStyle={{ backgroundColor: 'var(--color-background-light)', border: '1px solid var(--color-border)' }} />
              <Area type="monotone" dataKey="revenue" stroke="var(--color-secondary)" fill="var(--color-secondary)" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
