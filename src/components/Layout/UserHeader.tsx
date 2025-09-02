import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from 'react-i18next';
import { Wallet, Bell } from 'lucide-react';
import LanguageSwitcher from '../Common/LanguageSwitcher';

const UserHeader: React.FC = () => {
    const { user } = useAuth();
    const { t } = useTranslation();

    return (
        <header className="bg-background-light border-b border-border p-4 flex justify-end items-center gap-6">
            <div className="flex items-center gap-2 bg-border/30 px-3 py-1.5 rounded-lg">
                <Wallet className="w-5 h-5 text-primary" />
                <span className="font-bold text-text">{user?.balance.toFixed(2)}</span>
                <span className="text-sm text-text-dim">{t('EGP')}</span>
            </div>
            <div className="relative">
                <Bell className="w-6 h-6 text-text-dim hover:text-text cursor-pointer" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
            </div>
            <LanguageSwitcher />
        </header>
    );
};

export default UserHeader;
