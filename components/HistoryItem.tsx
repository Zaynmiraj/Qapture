import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Share,
} from 'react-native';
import { QRScanResult } from '@/types';
import { useTheme } from '@/components/ThemeProvider';
import { useAppStore } from '@/stores/useAppStore';
import { formatDistanceToNow } from 'date-fns';
import {
  Wifi,
  Globe,
  User,
  Phone,
  Mail,
  FileText,
  Trash2,
  Share2,
} from 'lucide-react-native';

interface HistoryItemProps {
  item: QRScanResult;
}

export const HistoryItem: React.FC<HistoryItemProps> = ({ item }) => {
  const theme = useTheme();
  const { deleteScanResult } = useAppStore();

  const getIcon = () => {
    switch (item.type) {
      case 'WiFi':
        return <Wifi size={20} color={theme.primary} />;
      case 'URL':
        return <Globe size={20} color={theme.primary} />;
      case 'Contact':
        return <User size={20} color={theme.primary} />;
      case 'Phone':
        return <Phone size={20} color={theme.primary} />;
      case 'Email':
        return <Mail size={20} color={theme.primary} />;
      default:
        return <FileText size={20} color={theme.primary} />;
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Scan',
      'Are you sure you want to delete this scan result?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteScanResult(item.id),
        },
      ]
    );
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: item.data,
        title: `QR Code: ${item.type}`,
      });
    } catch (error) {
      Alert.alert('Error', 'Could not share QR code');
    }
  };

  const truncateData = (data: string, maxLength: number = 50) => {
    return data.length > maxLength
      ? `${data.substring(0, maxLength)}...`
      : data;
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.surface, borderColor: theme.border },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.typeInfo}>
          {getIcon()}
          <View style={styles.typeText}>
            <Text style={[styles.type, { color: theme.text }]}>
              {item.type}
            </Text>
            <Text style={[styles.timestamp, { color: theme.textSecondary }]}>
              {formatDistanceToNows(item.timestamp, { addSuffix: true })}
            </Text>
          </View>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity onPress={handleShare} style={styles.actionButton}>
            <Share2 size={18} color={theme.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} style={styles.actionButton}>
            <Trash2 size={18} color={theme.error} />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={[styles.data, { color: theme.textSecondary }]}>
        {truncateData(item.data)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  typeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  typeText: {
    marginLeft: 12,
    flex: 1,
  },
  type: {
    fontSize: 16,
    fontWeight: '600',
  },
  timestamp: {
    fontSize: 12,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    padding: 8,
  },
  data: {
    fontSize: 14,
    lineHeight: 20,
  },
});

// Helper function for date formatting
const formatDistanceToNows = (date: Date, options: { addSuffix: boolean }) => {
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInMinutes < 1) {
    return options.addSuffix ? 'just now' : 'now';
  } else if (diffInMinutes < 60) {
    return options.addSuffix
      ? `${diffInMinutes} minutes ago`
      : `${diffInMinutes}m`;
  } else if (diffInHours < 24) {
    return options.addSuffix ? `${diffInHours} hours ago` : `${diffInHours}h`;
  } else {
    return options.addSuffix ? `${diffInDays} days ago` : `${diffInDays}d`;
  }
};
