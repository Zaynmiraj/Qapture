import { AppTheme } from '@/types';

export const lightTheme: AppTheme = {
  primary: '#3B82F6',
  secondary: '#8B5CF6',
  background: '#FFFFFF',
  surface: '#F8FAFC',
  text: '#1F2937',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
};

export const darkTheme: AppTheme = {
  primary: '#60A5FA',
  secondary: '#A78BFA',
  background: '#0F172A',
  surface: '#1E293B',
  text: '#F1F5F9',
  textSecondary: '#94A3B8',
  border: '#334155',
  success: '#34D399',
  warning: '#FBBF24',
  error: '#F87171',
};

export const getTheme = (mode: 'light' | 'dark'): AppTheme => {
  return mode === 'dark' ? darkTheme : lightTheme;
};