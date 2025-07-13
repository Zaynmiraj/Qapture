import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Alert,
  Linking,
  ScrollView,
  Share,
} from 'react-native';
import { BarCodeScanningResult } from 'expo-camera';
import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import QRCode from 'react-native-qrcode-svg';
import { useTheme } from '@/components/ThemeProvider';
import { getQRType, parseWiFiQR, parseVCard, isValidURL } from '@/utils/qrParser';
import { X, Copy, Share2, Download, Wifi, Globe, User, Phone, Mail } from 'lucide-react-native';

interface QRResultModalProps {
  result: BarCodeScanningResult;
  onClose: () => void;
  onScanAgain: () => void;
}

export const QRResultModal: React.FC<QRResultModalProps> = ({
  result,
  onClose,
  onScanAgain,
}) => {
  const theme = useTheme();
  const [isSaving, setIsSaving] = useState(false);
  const qrType = getQRType(result.data);

  const handleAction = async () => {
    try {
      if (qrType === 'URL') {
        await Linking.openURL(result.data);
      } else if (qrType === 'Email') {
        await Linking.openURL(result.data);
      } else if (qrType === 'Phone') {
        await Linking.openURL(result.data);
      } else if (qrType === 'WiFi') {
        const wifiData = parseWiFiQR(result.data);
        if (wifiData) {
          Alert.alert(
            'WiFi Network',
            `Network: ${wifiData.ssid}\nPassword: ${wifiData.password}\n\nPlease manually connect to this network in your device settings.`,
            [{ text: 'OK' }]
          );
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Could not perform action');
    }
  };

  const handleCopy = async () => {
    // For web compatibility, we'll use Share API as fallback
    try {
      await Share.share({ message: result.data });
    } catch (error) {
      Alert.alert('Error', 'Could not copy data');
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: result.data,
        title: `QR Code: ${qrType}`,
      });
    } catch (error) {
      Alert.alert('Error', 'Could not share QR code');
    }
  };

  const handleSaveImage = async () => {
    try {
      setIsSaving(true);
      
      // Request permissions
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Storage permission is required to save QR codes');
        return;
      }

      // Create QR code SVG and save
      Alert.alert('Feature Coming Soon', 'QR code image saving will be available in the next update');
    } catch (error) {
      Alert.alert('Error', 'Could not save QR code image');
    } finally {
      setIsSaving(false);
    }
  };

  const renderQRContent = () => {
    if (qrType === 'WiFi') {
      const wifiData = parseWiFiQR(result.data);
      if (wifiData) {
        return (
          <View style={styles.contentCard}>
            <View style={[styles.typeHeader, { backgroundColor: theme.primary }]}>
              <Wifi size={20} color="white" />
              <Text style={styles.typeText}>WiFi Network</Text>
            </View>
            <View style={styles.cardContent}>
              <Text style={[styles.label, { color: theme.textSecondary }]}>Network Name</Text>
              <Text style={[styles.value, { color: theme.text }]}>{wifiData.ssid}</Text>
              <Text style={[styles.label, { color: theme.textSecondary }]}>Password</Text>
              <Text style={[styles.value, { color: theme.text }]}>{wifiData.password}</Text>
              <Text style={[styles.label, { color: theme.textSecondary }]}>Security</Text>
              <Text style={[styles.value, { color: theme.text }]}>{wifiData.security}</Text>
            </View>
          </View>
        );
      }
    }

    if (qrType === 'Contact') {
      const vcard = parseVCard(result.data);
      if (vcard) {
        return (
          <View style={styles.contentCard}>
            <View style={[styles.typeHeader, { backgroundColor: theme.secondary }]}>
              <User size={20} color="white" />
              <Text style={styles.typeText}>Contact</Text>
            </View>
            <View style={styles.cardContent}>
              {vcard.name && (
                <>
                  <Text style={[styles.label, { color: theme.textSecondary }]}>Name</Text>
                  <Text style={[styles.value, { color: theme.text }]}>{vcard.name}</Text>
                </>
              )}
              {vcard.phone && (
                <>
                  <Text style={[styles.label, { color: theme.textSecondary }]}>Phone</Text>
                  <Text style={[styles.value, { color: theme.text }]}>{vcard.phone}</Text>
                </>
              )}
              {vcard.email && (
                <>
                  <Text style={[styles.label, { color: theme.textSecondary }]}>Email</Text>
                  <Text style={[styles.value, { color: theme.text }]}>{vcard.email}</Text>
                </>
              )}
              {vcard.organization && (
                <>
                  <Text style={[styles.label, { color: theme.textSecondary }]}>Organization</Text>
                  <Text style={[styles.value, { color: theme.text }]}>{vcard.organization}</Text>
                </>
              )}
            </View>
          </View>
        );
      }
    }

    return (
      <View style={styles.contentCard}>
        <View style={[styles.typeHeader, { backgroundColor: theme.primary }]}>
          {qrType === 'URL' && <Globe size={20} color="white" />}
          {qrType === 'Phone' && <Phone size={20} color="white" />}
          {qrType === 'Email' && <Mail size={20} color="white" />}
          <Text style={styles.typeText}>{qrType}</Text>
        </View>
        <View style={styles.cardContent}>
          <Text style={[styles.dataText, { color: theme.text }]}>{result.data}</Text>
        </View>
      </View>
    );
  };

  return (
    <Modal visible transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={[styles.modalContent, { backgroundColor: theme.background }]}>
          <View style={[styles.header, { borderBottomColor: theme.border }]}>
            <Text style={[styles.title, { color: theme.text }]}>QR Code Scanned</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={24} color={theme.text} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.scrollContent}>
            <View style={styles.qrPreview}>
              <QRCode
                value={result.data}
                size={120}
                backgroundColor={theme.background}
                color={theme.text}
              />
            </View>

            {renderQRContent()}

            <View style={styles.actions}>
              {(qrType === 'URL' || qrType === 'Email' || qrType === 'Phone' || qrType === 'WiFi') && (
                <TouchableOpacity
                  style={[styles.actionButton, { backgroundColor: theme.primary }]}
                  onPress={handleAction}
                >
                  <Text style={styles.actionButtonText}>
                    {qrType === 'URL' ? 'Open URL' : 
                     qrType === 'Email' ? 'Send Email' :
                     qrType === 'Phone' ? 'Call' :
                     qrType === 'WiFi' ? 'View Details' : 'Open'}
                  </Text>
                </TouchableOpacity>
              )}

              <View style={styles.secondaryActions}>
                <TouchableOpacity
                  style={[styles.secondaryButton, { backgroundColor: theme.surface }]}
                  onPress={handleCopy}
                >
                  <Copy size={20} color={theme.text} />
                  <Text style={[styles.secondaryButtonText, { color: theme.text }]}>Copy</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.secondaryButton, { backgroundColor: theme.surface }]}
                  onPress={handleShare}
                >
                  <Share2 size={20} color={theme.text} />
                  <Text style={[styles.secondaryButtonText, { color: theme.text }]}>Share</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.secondaryButton, { backgroundColor: theme.surface }]}
                  onPress={handleSaveImage}
                  disabled={isSaving}
                >
                  <Download size={20} color={theme.text} />
                  <Text style={[styles.secondaryButtonText, { color: theme.text }]}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>

          <TouchableOpacity
            style={[styles.scanAgainButton, { backgroundColor: theme.secondary }]}
            onPress={onScanAgain}
          >
            <Text style={styles.scanAgainText}>Scan Again</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '85%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 5,
  },
  scrollContent: {
    padding: 20,
  },
  qrPreview: {
    alignItems: 'center',
    marginBottom: 20,
  },
  contentCard: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
  },
  typeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    gap: 10,
  },
  typeText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  cardContent: {
    padding: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    textTransform: 'uppercase',
    marginTop: 10,
    marginBottom: 5,
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
  },
  dataText: {
    fontSize: 16,
    lineHeight: 24,
  },
  actions: {
    gap: 15,
  },
  actionButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryActions: {
    flexDirection: 'row',
    gap: 10,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 12,
    gap: 8,
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '500',
  },
  scanAgainButton: {
    margin: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  scanAgainText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});