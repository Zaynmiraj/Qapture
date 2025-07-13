import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { useTheme } from '@/components/ThemeProvider';
import {
  Github,
  Mail,
  Globe,
  Heart,
  Star,
  Shield,
  FileText,
  CircleHelp as HelpCircle,
} from 'lucide-react-native';

export default function AboutScreen() {
  const theme = useTheme();

  const handleLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      Alert.alert('Error', 'Could not open link');
    }
  };

  const InfoCard = ({
    icon,
    title,
    subtitle,
    onPress,
  }: {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    onPress?: () => void;
  }) => (
    <TouchableOpacity
      style={[styles.infoCard, { backgroundColor: theme.surface }]}
      onPress={onPress}
      disabled={!onPress}
    >
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: theme.primary + '20' },
        ]}
      >
        {icon}
      </View>
      <View style={styles.cardContent}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>{title}</Text>
        <Text style={[styles.cardSubtitle, { color: theme.textSecondary }]}>
          {subtitle}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>About</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.appInfo}>
          <View style={[styles.appIcon, { backgroundColor: theme.primary }]}>
            <Text style={styles.appIconText}>QR</Text>
          </View>
          <Text style={[styles.appName, { color: theme.text }]}>
            QR Scanner Pro
          </Text>
          <Text style={[styles.appVersion, { color: theme.textSecondary }]}>
            Version 1.0.0
          </Text>
          <Text style={[styles.appDescription, { color: theme.textSecondary }]}>
            A powerful QR code scanner with advanced features including WiFi
            connection, contact parsing, and comprehensive scan history
            management.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            FEATURES
          </Text>
          <InfoCard
            icon={<Star size={20} color={theme.primary} />}
            title="Multi-format Support"
            subtitle="Scan WiFi, URLs, contacts, and text QR codes"
          />
          <InfoCard
            icon={<Shield size={20} color={theme.primary} />}
            title="Privacy First"
            subtitle="All data is stored locally on your device"
          />
          <InfoCard
            icon={<Heart size={20} color={theme.primary} />}
            title="Open Source"
            subtitle="Built for Android and IOS"
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            SUPPORT
          </Text>

          <InfoCard
            icon={<Mail size={20} color={theme.primary} />}
            title="Contact Support"
            subtitle="Get in touch for technical support"
            onPress={() => handleLink('mailto:zayn.miraj@gmail.com')}
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            CONNECT
          </Text>
          <InfoCard
            icon={<Github size={20} color={theme.primary} />}
            title="GitHub"
            subtitle="View source code and contribute"
            onPress={() => handleLink('https://github.com/zaynmiraj/Qapture')}
          />
          <InfoCard
            icon={<Globe size={20} color={theme.primary} />}
            title="Website"
            subtitle="Visit our official website"
            onPress={() => handleLink('https://zaynmiraj.com')}
          />
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: theme.textSecondary }]}>
            Made with ❤️ by ZaYn Miraj
          </Text>
          <Text style={[styles.footerText, { color: theme.textSecondary }]}>
            © 2025 ScanConnect. All rights reserved.
          </Text>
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
  appInfo: {
    alignItems: 'center',
    padding: 40,
  },
  appIcon: {
    width: 80,
    height: 80,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  appIconText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  appVersion: {
    fontSize: 16,
    marginBottom: 16,
  },
  appDescription: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  section: {
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  cardSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  footer: {
    alignItems: 'center',
    padding: 40,
    paddingBottom: 60,
  },
  footerText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 4,
  },
});
