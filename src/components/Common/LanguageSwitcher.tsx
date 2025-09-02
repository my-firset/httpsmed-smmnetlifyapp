import React from 'react';
import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: 'ar' | 'en') => {
    i18n.changeLanguage(lng);
    document.documentElement.lang = lng;
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
  };

  const currentLanguage = i18n.language;

  return (
    <div className="relative">
      <button className="flex items-center gap-2 text-text-dim hover:text-text transition-colors">
        <Languages className="w-5 h-5" />
        <span className="uppercase">{currentLanguage}</span>
      </button>
      <div className="absolute bottom-full mb-2 right-0 bg-background-light border border-border rounded-lg shadow-lg p-2 flex gap-2">
        <button 
          onClick={() => changeLanguage('ar')} 
          className={`px-3 py-1 rounded ${currentLanguage === 'ar' ? 'bg-primary text-background' : 'hover:bg-border'}`}
        >
          AR
        </button>
        <button 
          onClick={() => changeLanguage('en')} 
          className={`px-3 py-1 rounded ${currentLanguage === 'en' ? 'bg-primary text-background' : 'hover:bg-border'}`}
        >
          EN
        </button>
      </div>
    </div>
  );
};

export default LanguageSwitcher;
