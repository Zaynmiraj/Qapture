import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { QRScanResult, AppSettings, AppTheme } from '@/types';
import { getTheme } from '@/utils/themes';

interface AppState {
  // Theme
  theme: AppTheme;
  themeMode: 'light' | 'dark' | 'auto';
  setThemeMode: (mode: 'light' | 'dark' | 'auto') => void;
  
  // Settings
  settings: AppSettings;
  updateSettings: (settings: Partial<AppSettings>) => void;
  
  // Scan History
  scanHistory: QRScanResult[];
  addScanResult: (result: Omit<QRScanResult, 'id' | 'timestamp'>) => void;
  deleteScanResult: (id: string) => void;
  clearScanHistory: () => void;
  
  // Loading states
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  
  // Initialize
  initialize: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  theme: getTheme('light'),
  themeMode: 'auto',
  settings: {
    theme: 'auto',
    saveHistory: true,
    autoShare: false,
    vibrationEnabled: true,
    soundEnabled: true,
  },
  scanHistory: [],
  isLoading: true,

  setThemeMode: async (mode) => {
    const theme = getTheme(mode === 'auto' ? 'light' : mode);
    set({ themeMode: mode, theme });
    await AsyncStorage.setItem('themeMode', mode);
  },

  updateSettings: async (newSettings) => {
    const settings = { ...get().settings, ...newSettings };
    set({ settings });
    await AsyncStorage.setItem('settings', JSON.stringify(settings));
  },

  addScanResult: async (result) => {
    const { settings, scanHistory } = get();
    if (!settings.saveHistory) return;

    const newResult: QRScanResult = {
      ...result,
      id: Date.now().toString(),
      timestamp: new Date(),
    };

    const updatedHistory = [newResult, ...scanHistory].slice(0, 100); // Keep only last 100
    set({ scanHistory: updatedHistory });
    await AsyncStorage.setItem('scanHistory', JSON.stringify(updatedHistory));
  },

  deleteScanResult: async (id) => {
    const scanHistory = get().scanHistory.filter(item => item.id !== id);
    set({ scanHistory });
    await AsyncStorage.setItem('scanHistory', JSON.stringify(scanHistory));
  },

  clearScanHistory: async () => {
    set({ scanHistory: [] });
    await AsyncStorage.removeItem('scanHistory');
  },

  setIsLoading: (loading) => set({ isLoading: loading }),

  initialize: async () => {
    try {
      // Load theme
      const themeMode = await AsyncStorage.getItem('themeMode') as 'light' | 'dark' | 'auto' || 'auto';
      const theme = getTheme(themeMode === 'auto' ? 'light' : themeMode);
      
      // Load settings
      const settingsData = await AsyncStorage.getItem('settings');
      const settings = settingsData ? JSON.parse(settingsData) : get().settings;
      
      // Load history
      const historyData = await AsyncStorage.getItem('scanHistory');
      const scanHistory = historyData ? JSON.parse(historyData).map((item: any) => ({
        ...item,
        timestamp: new Date(item.timestamp)
      })) : [];

      set({ 
        themeMode, 
        theme, 
        settings, 
        scanHistory,
        isLoading: false 
      });
    } catch (error) {
      console.error('Failed to load app data:', error);
      set({ isLoading: false });
    }
  },
}));