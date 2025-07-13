import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Scanner } from '@/components/Scanner';
import { useTheme } from '@/components/ThemeProvider';
import { useAppStore } from '@/stores/useAppStore';

export default function ScannerScreen() {
  const theme = useTheme();
  const { initialize, isLoading } = useAppStore();

  useEffect(() => {
    initialize();
  }, []);

  if (isLoading) {
    return <View style={[styles.container, { backgroundColor: theme.background }]} />;
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Scanner />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});