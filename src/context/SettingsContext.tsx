import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteSettings } from '../types';

const defaultSettings: SiteSettings = {
  siteName: 'Media Marketing',
  logo: null,
  domain: 'mediamarketing.com',
  activeLandingPage: 'default',
  activeTheme: 'obsidian-gold', // Set the desired default theme here
  landingPageContent: {
    headline: 'أطلق العنان لقوة وصولك الاجتماعي',
    subheadline: 'منصتك المتكاملة لجميع خدمات التسويق عبر وسائل التواصل الاجتماعي. نمو سريع، جودة عالية، ونتائج مضمونة.'
  },
  paymentMethods: [
    { id: '1', name: 'فودافون كاش', details: '01080236940', enabled: true, type: 'manual' },
    { id: '2', name: 'باي بال', details: 'paypal@example.com', enabled: false, type: 'manual' },
    { id: '3', name: 'إنستا باي', details: 'username@instapay', enabled: true, type: 'manual' },
  ],
  customPages: [],
};

interface SettingsContextType {
  settings: SiteSettings;
  setSettings: (settings: SiteSettings) => void;
  isLoading: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (undefined === context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettingsState] = useState<SiteSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem('siteSettings');
      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings);
        setSettingsState({ ...defaultSettings, ...parsedSettings });
      } else {
        setSettingsState(defaultSettings);
      }
    } catch (error) {
      console.error("Failed to parse settings from localStorage", error);
      setSettingsState(defaultSettings);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const setSettings = (newSettings: SiteSettings) => {
    setSettingsState(newSettings);
    try {
      const storableSettings = { ...newSettings };
      if (storableSettings.logo && storableSettings.logo.length > 200000) {
        storableSettings.logo = null;
        console.warn("Logo size is too large for localStorage. Not saving logo.");
      }
      localStorage.setItem('siteSettings', JSON.stringify(storableSettings));
    } catch (error) {
      console.error("Failed to save settings to localStorage", error);
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, setSettings, isLoading }}>
      {children}
    </SettingsContext.Provider>
  );
};
