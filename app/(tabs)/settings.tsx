import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { useTheme } from '@/components/ThemeProvider';
import { useAppStore } from '@/stores/useAppStore';
import { 
  Moon, 
  Sun, 
  Smartphone, 
  Save, 
  Share2, 
  Vibrate, 
  Volume2,
  ChevronRight 
} from 'lucide-react-native';

export default function SettingsScreen() {
  const theme = useTheme();
  const { settings, updateSettings, themeMode, setThemeMode } = useAppStore();

  const handleThemeChange = () => {
    Alert.alert(
      'Select Theme',
      'Choose your preferred theme',
      [
        { text: 'Light', onPress: () => setThemeMode('light') },
        { text: 'Dark', onPress: () => setThemeMode('dark') },
        { text: 'Auto', onPress: () => setThemeMode('auto') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    value, 
    onValueChange, 
    showChevron = false 
  }: {
    icon: React.ReactNode;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    value?: boolean;
    onValueChange?: (value: boolean) => void;
    showChevron?: boolean;
  }) => (
    <TouchableOpacity
      style={[styles.settingItem, { backgroundColor: theme.surface }]}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.settingLeft}>
        <View style={[styles.iconContainer, { backgroundColor: theme.primary + '20' }]}>
          {icon}
        </View>
        <View style={styles.settingText}>
          <Text style={[styles.settingTitle, { color: theme.text }]}>{title}</Text>
          {subtitle && (
            <Text style={[styles.settingSubtitle, { color: theme.textSecondary }]}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      <View style={styles.settingRight}>
        {value !== undefined && onValueChange && (
          <Switch
            value={value}
            onValueChange={onValueChange}
            trackColor={{ false: theme.border, true: theme.primary }}
            thumbColor={value ? 'white' : theme.textSecondary}
          />
        )}
        {showChevron && (
          <ChevronRight size={20} color={theme.textSecondary} />
        )}
      </View>
    </TouchableOpacity>
  );

  const getThemeIcon = () => {
    switch (themeMode) {
      case 'light': return <Sun size={20} color={theme.primary} />;
      case 'dark': return <Moon size={20} color={theme.primary} />;
      default: return <Smartphone size={20} color={theme.primary} />;
    }
  };

  const getThemeText = () => {
    switch (themeMode) {
      case 'light': return 'Light';
      case 'dark': return 'Dark';
      default: return 'Auto';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>Settings</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            APPEARANCE
          </Text>
          <SettingItem
            icon={getThemeIcon()}
            title="Theme"
            subtitle={`Current: ${getThemeText()}`}
            onPress={handleThemeChange}
            showChevron
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            SCANNING
          </Text>
          <SettingItem
            icon={<Save size={20} color={theme.primary} />}
            title="Save Scan History"
            subtitle="Automatically save scanned QR codes"
            value={settings.saveHistory}
            onValueChange={(value) => updateSettings({ saveHistory: value })}
          />
          <SettingItem
            icon={<Vibrate size={20} color={theme.primary} />}
            title="Vibration"
            subtitle="Vibrate when QR code is detected"
            value={settings.vibrationEnabled}
            onValueChange={(value) => updateSettings({ vibrationEnabled: value })}
          />
          <SettingItem
            icon={<Volume2 size={20} color={theme.primary} />}
            title="Sound"
            subtitle="Play sound when QR code is detected"
            value={settings.soundEnabled}
            onValueChange={(value) => updateSettings({ soundEnabled: value })}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            SHARING
          </Text>
          <SettingItem
            icon={<Share2 size={20} color={theme.primary} />}
            title="Auto Share"
            subtitle="Automatically open share dialog after scanning"
            value={settings.autoShare}
            onValueChange={(value) => updateSettings({ autoShare: value })}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  section: {
    marginTop: 32,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  settingSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  settingRight: {
    alignItems: 'center',
  },
});