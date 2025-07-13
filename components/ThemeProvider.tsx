import React, { createContext, useContext, ReactNode } from 'react';
import { useAppStore } from '@/stores/useAppStore';
import { AppTheme } from '@/types';

const ThemeContext = createContext<AppTheme | null>(null);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const theme = useAppStore(state => state.theme);
  
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};