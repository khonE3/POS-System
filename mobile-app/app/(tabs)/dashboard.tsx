import React from 'react';
import { StyleSheet, ScrollView, View, SafeAreaView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { mockSalesData, mockStats, recentTransactions } from '@/constants/mock-data';

export default function DashboardScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const maxSale = Math.max(...mockSalesData.map(d => d.sales));

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedView style={styles.header}>
          <ThemedText type="title">Dashboard</ThemedText>
        </ThemedView>

        {/* Stats Cards */}
        <View style={styles.statsGrid}>
          {mockStats.map((stat) => (
            <View
              key={stat.label}
              style={[styles.statCard, {
                backgroundColor: isDark ? '#18181B' : '#fff',
                borderColor: isDark ? '#3F3F46' : '#E4E4E7',
              }]}
            >
              <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
              <View style={styles.statRow}>
                <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
                <ThemedText style={[
                  styles.statChange,
                  { color: stat.change.startsWith('+') ? '#10B981' : '#EF4444' }
                ]}>
                  {stat.change}
                </ThemedText>
              </View>
            </View>
          ))}
        </View>

        {/* Weekly Sales */}
        <View style={[styles.section, {
          backgroundColor: isDark ? '#18181B' : '#fff',
          borderColor: isDark ? '#3F3F46' : '#E4E4E7',
        }]}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Weekly Sales</ThemedText>
          <View style={styles.chartContainer}>
            {mockSalesData.map((day) => (
              <View key={day.name} style={styles.barWrapper}>
                <ThemedText style={styles.barValue}>฿{(day.sales / 1000).toFixed(1)}k</ThemedText>
                <View style={styles.barTrack}>
                  <View
                    style={[styles.bar, {
                      height: `${(day.sales / maxSale) * 100}%`,
                      backgroundColor: '#2563EB',
                    }]}
                  />
                </View>
                <ThemedText style={styles.barLabel}>{day.name}</ThemedText>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={[styles.section, {
          backgroundColor: isDark ? '#18181B' : '#fff',
          borderColor: isDark ? '#3F3F46' : '#E4E4E7',
        }]}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Recent Transactions</ThemedText>
          {recentTransactions.map((trx, idx) => (
            <View
              key={trx.id}
              style={[styles.trxRow, idx < recentTransactions.length - 1 && {
                borderBottomWidth: 1,
                borderBottomColor: isDark ? '#3F3F46' : '#F4F4F5',
              }]}
            >
              <View>
                <ThemedText style={styles.trxId}>{trx.id}</ThemedText>
                <ThemedText style={styles.trxTime}>{trx.time}</ThemedText>
              </View>
              <View style={styles.trxRight}>
                <ThemedText style={styles.trxTotal}>{trx.total}</ThemedText>
                <View style={[styles.statusBadge, {
                  backgroundColor: trx.status === 'Completed'
                    ? (isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5')
                    : (isDark ? 'rgba(239,68,68,0.15)' : '#FEF2F2'),
                }]}>
                  <ThemedText style={[styles.statusText, {
                    color: trx.status === 'Completed' ? '#10B981' : '#EF4444',
                  }]}>
                    {trx.status}
                  </ThemedText>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 32 },
  header: { marginBottom: 16 },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    width: '47%',
    flexGrow: 1,
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
  },
  statLabel: { fontSize: 13, color: '#71717A', marginBottom: 4 },
  statRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  statValue: { fontSize: 22, fontWeight: '700' },
  statChange: { fontSize: 13, fontWeight: '600' },
  section: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: { marginBottom: 16, fontSize: 17 },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 180,
  },
  barWrapper: { alignItems: 'center', flex: 1 },
  barTrack: {
    width: 28,
    height: 130,
    backgroundColor: 'rgba(37,99,235,0.08)',
    borderRadius: 6,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  bar: { width: '100%', borderRadius: 6 },
  barValue: { fontSize: 10, color: '#71717A', marginBottom: 4 },
  barLabel: { fontSize: 12, color: '#71717A', marginTop: 6 },
  trxRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  trxId: { fontSize: 14, fontWeight: '600' },
  trxTime: { fontSize: 12, color: '#71717A', marginTop: 2 },
  trxRight: { alignItems: 'flex-end' },
  trxTotal: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  statusBadge: { borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2 },
  statusText: { fontSize: 11, fontWeight: '600' },
});
