import React, { useState } from 'react';
import {
  StyleSheet, ScrollView, View, SafeAreaView,
  TextInput, TouchableOpacity, Alert,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [storeProfile, setStoreProfile] = useState({
    name: 'My Awesome Coffee Shop',
    address: '123 Main St, Bangkok, Thailand',
    phone: '02-123-4567',
    email: 'contact@coffeeshop.com',
  });

  const [currency, setCurrency] = useState('THB');
  const [language, setLanguage] = useState('en');
  const [themeChoice, setThemeChoice] = useState<'light' | 'dark' | 'system'>('system');

  const cardStyle = [styles.section, {
    backgroundColor: isDark ? '#18181B' : '#fff',
    borderColor: isDark ? '#3F3F46' : '#E4E4E7',
  }];

  const inputStyle = [styles.input, {
    backgroundColor: isDark ? '#27272A' : '#F4F4F5',
    color: isDark ? '#fff' : '#000',
    borderColor: isDark ? '#3F3F46' : '#E4E4E7',
  }];

  const handleSave = () => {
    Alert.alert('Success', 'Settings saved successfully! (Mock)');
  };

  const currencyOptions = ['THB', 'USD', 'EUR'];
  const languageOptions = [
    { value: 'en', label: 'English' },
    { value: 'th', label: 'Thai' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedView style={styles.header}>
          <ThemedText type="title">Settings</ThemedText>
        </ThemedView>

        {/* Store Profile */}
        <View style={cardStyle}>
          <View style={styles.sectionHeader}>
            <View style={[styles.iconBg, { backgroundColor: isDark ? 'rgba(37,99,235,0.15)' : '#EFF6FF' }]}>
              <ThemedText style={{ fontSize: 18 }}>🏪</ThemedText>
            </View>
            <View>
              <ThemedText type="defaultSemiBold" style={styles.sectionTitleText}>Store Profile</ThemedText>
              <ThemedText style={styles.sectionSubtitle}>Manage your business details.</ThemedText>
            </View>
          </View>

          <ThemedText style={styles.label}>Store Name</ThemedText>
          <TextInput style={inputStyle} value={storeProfile.name}
            onChangeText={(v) => setStoreProfile({ ...storeProfile, name: v })} placeholderTextColor="#71717A" />

          <ThemedText style={styles.label}>Address</ThemedText>
          <TextInput style={[...inputStyle, { height: 70, textAlignVertical: 'top' }]} value={storeProfile.address}
            onChangeText={(v) => setStoreProfile({ ...storeProfile, address: v })} multiline placeholderTextColor="#71717A" />

          <View style={styles.row}>
            <View style={styles.halfCol}>
              <ThemedText style={styles.label}>Phone</ThemedText>
              <TextInput style={inputStyle} value={storeProfile.phone}
                onChangeText={(v) => setStoreProfile({ ...storeProfile, phone: v })} placeholderTextColor="#71717A" />
            </View>
            <View style={styles.halfCol}>
              <ThemedText style={styles.label}>Email</ThemedText>
              <TextInput style={inputStyle} value={storeProfile.email}
                onChangeText={(v) => setStoreProfile({ ...storeProfile, email: v })} keyboardType="email-address" placeholderTextColor="#71717A" />
            </View>
          </View>
        </View>

        {/* General Settings */}
        <View style={cardStyle}>
          <View style={styles.sectionHeader}>
            <View style={[styles.iconBg, { backgroundColor: isDark ? 'rgba(16,185,129,0.15)' : '#ECFDF5' }]}>
              <ThemedText style={{ fontSize: 18 }}>🌐</ThemedText>
            </View>
            <View>
              <ThemedText type="defaultSemiBold" style={styles.sectionTitleText}>General</ThemedText>
              <ThemedText style={styles.sectionSubtitle}>Currency and language preferences.</ThemedText>
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfCol}>
              <ThemedText style={styles.label}>Currency</ThemedText>
              <View style={styles.optionRow}>
                {currencyOptions.map((opt) => (
                  <TouchableOpacity
                    key={opt}
                    style={[styles.optionBtn, currency === opt && styles.optionBtnActive,
                      { borderColor: currency === opt ? '#2563EB' : (isDark ? '#3F3F46' : '#E4E4E7') }]}
                    onPress={() => setCurrency(opt)}
                  >
                    <ThemedText style={[styles.optionText, currency === opt && { color: '#2563EB' }]}>{opt}</ThemedText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <View style={styles.halfCol}>
              <ThemedText style={styles.label}>Language</ThemedText>
              <View style={styles.optionRow}>
                {languageOptions.map((opt) => (
                  <TouchableOpacity
                    key={opt.value}
                    style={[styles.optionBtn, language === opt.value && styles.optionBtnActive,
                      { borderColor: language === opt.value ? '#2563EB' : (isDark ? '#3F3F46' : '#E4E4E7') }]}
                    onPress={() => setLanguage(opt.value)}
                  >
                    <ThemedText style={[styles.optionText, language === opt.value && { color: '#2563EB' }]}>{opt.label}</ThemedText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Appearance */}
        <View style={cardStyle}>
          <View style={styles.sectionHeader}>
            <View style={[styles.iconBg, { backgroundColor: isDark ? 'rgba(139,92,246,0.15)' : '#F5F3FF' }]}>
              <ThemedText style={{ fontSize: 18 }}>🎨</ThemedText>
            </View>
            <View>
              <ThemedText type="defaultSemiBold" style={styles.sectionTitleText}>Appearance</ThemedText>
              <ThemedText style={styles.sectionSubtitle}>Customize the look and feel.</ThemedText>
            </View>
          </View>

          <ThemedText style={styles.label}>Theme</ThemedText>
          <View style={styles.themeRow}>
            {(['light', 'dark', 'system'] as const).map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.themeBtn, themeChoice === t && styles.themeBtnActive,
                  { borderColor: themeChoice === t ? '#2563EB' : (isDark ? '#3F3F46' : '#E4E4E7'),
                    backgroundColor: themeChoice === t ? (isDark ? 'rgba(37,99,235,0.15)' : '#EFF6FF') : 'transparent' }]}
                onPress={() => setThemeChoice(t)}
              >
                <ThemedText style={{ fontSize: 20, marginBottom: 4 }}>
                  {t === 'light' ? '☀️' : t === 'dark' ? '🌙' : '📱'}
                </ThemedText>
                <ThemedText style={[styles.themeBtnText, themeChoice === t && { color: '#2563EB', fontWeight: '600' }]}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </ThemedText>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <ThemedText style={styles.saveBtnText}>💾  Save Changes</ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 40 },
  header: { marginBottom: 16 },
  section: {
    borderRadius: 12, borderWidth: 1, padding: 16, marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderBottomWidth: 1, borderBottomColor: '#F4F4F5',
    paddingBottom: 12, marginBottom: 12,
  },
  iconBg: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  sectionTitleText: { fontSize: 16 },
  sectionSubtitle: { fontSize: 12, color: '#71717A', marginTop: 1 },
  label: { fontSize: 13, fontWeight: '600', color: '#71717A', marginTop: 12, marginBottom: 6 },
  input: {
    borderRadius: 10, borderWidth: 1,
    paddingHorizontal: 12, paddingVertical: 10, fontSize: 14,
  },
  row: { flexDirection: 'row', gap: 12 },
  halfCol: { flex: 1 },
  optionRow: { flexDirection: 'row', gap: 8 },
  optionBtn: {
    borderRadius: 8, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 8,
  },
  optionBtnActive: { borderColor: '#2563EB' },
  optionText: { fontSize: 13, fontWeight: '500' },
  themeRow: { flexDirection: 'row', gap: 12 },
  themeBtn: {
    flex: 1, borderRadius: 10, borderWidth: 1,
    paddingVertical: 16, alignItems: 'center',
  },
  themeBtnActive: {},
  themeBtnText: { fontSize: 13 },
  saveBtn: {
    backgroundColor: '#2563EB', borderRadius: 10,
    paddingVertical: 14, alignItems: 'center', marginTop: 8,
  },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
