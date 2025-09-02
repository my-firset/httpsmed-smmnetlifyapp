import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useSettings } from './SettingsContext';

export type Theme = 'obsidian-gold' | 'cosmic-purple' | 'emerald-night';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { settings, setSettings, isLoading: isSettingsLoading } = useSettings();
  
  // Use a local state for the theme that is controlled by the settings context
  const [theme, setThemeState] = useState<Theme>('obsidian-gold');

  useEffect(() => {
    if (!isSettingsLoading) {
      const activeTheme = settings.activeTheme || 'obsidian-gold';
      setThemeState(activeTheme);
      
      const root = window.document.documentElement;
      root.setAttribute('data-theme', activeTheme);
      root.classList.add('dark');
    }
  }, [settings.activeTheme, isSettingsLoading]);

  const setTheme = (newTheme: Theme) => {
    // Update the theme in the settings context, which will trigger the useEffect above
    setSettings({ ...settings, activeTheme: newTheme });
  };
  
  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
