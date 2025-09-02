import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { mockUsers } from '../../data/mockData';
import { User } from '../../types';
import { Edit, Save, X, DollarSign, Plus, Minus } from 'lucide-react';
import toast from 'react-hot-toast';

const ManageUsersPage: React.FC = () => {
  const { t } = useTranslation();
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'المدير العام', email: 'admin@mediamarketing.com', balance: 0, role: 'admin', createdAt: new Date().toISOString() },
    { id: '2', name: 'عميل تجريبي', email: 'user@test.com', balance: 100.00, role: 'user', createdAt: new Date().toISOString() },
    ...mockUsers
  ]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [amount, setAmount] = useState(0);
  const [action, setAction] = useState<'add' | 'subtract'>('add');

  const openModal = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
    setAmount(0);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleUpdateBalance = () => {
    if (!selectedUser) return;

    setUsers(users.map(u => {
      if (u.id === selectedUser.id) {
        const newBalance = action === 'add' ? u.balance + amount : u.balance - amount;
        return { ...u, balance: Math.max(0, newBalance) };
      }
      return u;
    }));
    
    toast.success(`${t('Balance updated successfully for')} ${selectedUser.name}`);
    closeModal();
  };

  return (
    <div className="p-8">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold text-text mb-8"
      >
        {t('Manage Users')}
      </motion.h1>

      <div className="bg-background-light rounded-xl shadow-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border">
            <thead className="bg-border/20">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">{t('User')}</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">{t('Balance')}</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-text-dim uppercase tracking-wider">{t('Actions')}</th>
              </tr>
            </thead>
            <tbody className="bg-background-light divide-y divide-border">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-border/20">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img className="h-10 w-10 rounded-full" src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}`} alt={user.name} />
                      <div className="mr-4">
                        <div className="text-sm font-medium text-text">{user.name}</div>
                        <div className="text-sm text-text-dim">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text">
                    {user.balance.toFixed(2)} {t('EGP')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button onClick={() => openModal(user)} className="text-primary hover:text-primary-light flex items-center gap-1">
                      <Edit className="w-4 h-4" />
                      {t('Edit Balance')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-background-light rounded-2xl shadow-2xl max-w-md w-full p-6 border border-border"
          >
            <h3 className="text-xl font-bold text-text mb-4">{t('Edit Balance')} - {selectedUser.name}</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-text-dim mb-2">{t('Amount')}</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-dim w-5 h-5" />
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                  className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-3 focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-text-dim mb-2">{t('Action')}</label>
              <div className="flex gap-4">
                <button 
                  onClick={() => setAction('add')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border-2 ${action === 'add' ? 'border-primary bg-primary/20' : 'border-border hover:bg-border'}`}
                >
                  <Plus className="w-5 h-5" /> {t('Add')}
                </button>
                <button 
                  onClick={() => setAction('subtract')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg border-2 ${action === 'subtract' ? 'border-red-500 bg-red-500/20' : 'border-border hover:bg-border'}`}
                >
                  <Minus className="w-5 h-5" /> {t('Subtract')}
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={closeModal} className="flex-1 py-3 border border-border text-text-dim rounded-lg hover:bg-border transition-colors">
                {t('Cancel')}
              </button>
              <button onClick={handleUpdateBalance} className="flex-1 bg-primary text-background font-bold py-3 rounded-lg hover:brightness-110">
                {t('Update Balance')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ManageUsersPage;
