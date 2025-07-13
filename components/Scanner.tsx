import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, Vibration } from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { BarCodeScanningResult } from 'expo-camera';
import { useTheme } from '@/components/ThemeProvider';
import { useAppStore } from '@/stores/useAppStore';
import { getQRType } from '@/utils/qrParser';
import { ScanOverlay } from '@/components/ScanOverlay';
import { QRResultModal } from '@/components/QRResultModal';

export const Scanner: React.FC = () => {
  const theme = useTheme();
  const { addScanResult, settings } = useAppStore();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [scanResult, setScanResult] = useState<BarCodeScanningResult | null>(null);

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission]);

  const handleBarCodeScanned = (result: BarCodeScanningResult) => {
    if (scanned) return;
    
    setScanned(true);
    setScanResult(result);
    
    if (settings.vibrationEnabled) {
      Vibration.vibrate(100);
    }

    const qrType = getQRType(result.data);
    addScanResult({
      type: qrType,
      data: result.data,
      format: result.type,
    });
  };

  const resetScanner = () => {
    setScanned(false);
    setScanResult(null);
  };

  if (!permission) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.message, { color: theme.text }]}>
          Loading camera...
        </Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.message, { color: theme.text }]}>
          Camera permission is required to scan QR codes
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
      >
        <ScanOverlay />
      </CameraView>
      
      {scanResult && (
        <QRResultModal
          result={scanResult}
          onClose={resetScanner}
          onScanAgain={resetScanner}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  message: {
    textAlign: 'center',
    paddingHorizontal: 20,
    fontSize: 16,
  },
});