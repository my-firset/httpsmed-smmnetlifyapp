import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateBalance: (amount: number, action: 'add' | 'subtract') => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (undefined === context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    let loggedInUser: User | null = null;

    if (email === 'admin@mediamarketing.com' && password === 'admin123') {
      loggedInUser = {
        id: '1',
        name: 'المدير العام',
        email: 'admin@mediamarketing.com',
        balance: 0,
        role: 'admin',
        avatar: 'https://ui-avatars.com/api/?name=Admin&background=3b82f6&color=fff&size=128',
        createdAt: new Date().toISOString()
      };
    } else if (email === 'user@test.com' && password === 'user123') {
      loggedInUser = {
        id: '2',
        name: 'عميل تجريبي',
        email: 'user@test.com',
        balance: 100.00,
        role: 'user',
        avatar: 'https://ui-avatars.com/api/?name=User&background=10b981&color=fff&size=128',
        createdAt: new Date().toISOString()
      };
    }

    if (loggedInUser) {
      setUser(loggedInUser);
      localStorage.setItem('user', JSON.stringify(loggedInUser));
      localStorage.setItem('hasLoggedIn', 'true');
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateBalance = (amount: number, action: 'add' | 'subtract') => {
    setUser(currentUser => {
      if (!currentUser) return null;
      const newBalance = action === 'add' 
        ? currentUser.balance + amount 
        : currentUser.balance - amount;
      
      const updatedUser = { ...currentUser, balance: Math.max(0, newBalance) };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return updatedUser;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateBalance, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
