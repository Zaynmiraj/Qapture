import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  Share,
} from 'react-native';
import { useTheme } from '@/components/ThemeProvider';
import { useAppStore } from '@/stores/useAppStore';
import { HistoryItem } from '@/components/HistoryItem';
import { Trash2, Share2, FileDown } from 'lucide-react-native';

export default function HistoryScreen() {
  const theme = useTheme();
  const { scanHistory, clearScanHistory } = useAppStore();

  const handleClearAll = () => {
    Alert.alert(
      'Clear All History',
      'Are you sure you want to delete all scan history? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear All', style: 'destructive', onPress: clearScanHistory },
      ]
    );
  };

  const handleExportHistory = async () => {
    try {
      const historyData = scanHistory.map(item => ({
        type: item.type,
        data: item.data,
        timestamp: item.timestamp.toISOString(),
      }));

      await Share.share({
        message: JSON.stringify(historyData, null, 2),
        title: 'QR Scan History Export',
      });
    } catch (error) {
      Alert.alert('Error', 'Could not export history');
    }
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={[styles.emptyTitle, { color: theme.text }]}>No Scans Yet</Text>
      <Text style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
        Start scanning QR codes to see your history here
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Text style={[styles.title, { color: theme.text }]}>Scan History</Text>
        {scanHistory.length > 0 && (
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={handleExportHistory} style={styles.headerButton}>
              <FileDown size={20} color={theme.textSecondary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleClearAll} style={styles.headerButton}>
              <Trash2 size={20} color={theme.error} />
            </TouchableOpacity>
          </View>
        )}
      </View>

      <FlatList
        data={scanHistory}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <HistoryItem item={item} />}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    padding: 8,
  },
  listContent: {
    padding: 20,
    flexGrow: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});