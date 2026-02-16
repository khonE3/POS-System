import React, { useState } from 'react';
import {
  StyleSheet, FlatList, View, SafeAreaView,
  TextInput, TouchableOpacity, Alert, Modal as RNModal,
  ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { mockInventory as initialInventory, Product } from '@/constants/mock-data';

export default function InventoryScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [inventory, setInventory] = useState<Product[]>(initialInventory);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form state
  const [formName, setFormName] = useState('');
  const [formSku, setFormSku] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formStock, setFormStock] = useState('');
  const [formCategory, setFormCategory] = useState('');

  const filteredInventory = inventory.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setEditingProduct(null);
    setFormName('');
    setFormSku('');
    setFormPrice('');
    setFormStock('');
    setFormCategory('');
    setModalVisible(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormSku(product.sku);
    setFormPrice(String(product.price));
    setFormStock(String(product.stock));
    setFormCategory(product.category);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!formName.trim() || !formSku.trim()) {
      Alert.alert('Error', 'Name and SKU are required.');
      return;
    }
    if (editingProduct) {
      setInventory(inventory.map(item =>
        item.id === editingProduct.id
          ? { ...item, name: formName, sku: formSku, price: Number(formPrice) || 0, stock: Number(formStock) || 0, category: formCategory }
          : item
      ));
    } else {
      const newProduct: Product = {
        id: Math.max(0, ...inventory.map(i => i.id)) + 1,
        name: formName,
        sku: formSku,
        price: Number(formPrice) || 0,
        stock: Number(formStock) || 0,
        category: formCategory,
      };
      setInventory([...inventory, newProduct]);
    }
    setModalVisible(false);
  };

  const handleDelete = (id: number) => {
    Alert.alert('Delete Product', 'Are you sure you want to delete this product?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => setInventory(inventory.filter(i => i.id !== id)) },
    ]);
  };

  const renderItem = ({ item }: { item: Product }) => {
    const isLow = item.stock < 20;
    return (
      <View style={[styles.itemRow, { borderBottomColor: isDark ? '#3F3F46' : '#F4F4F5' }]}>
        <View style={styles.itemInfo}>
          <ThemedText style={styles.itemSku}>{item.sku}</ThemedText>
          <ThemedText style={styles.itemName}>{item.name}</ThemedText>
          <View style={styles.itemMeta}>
            <View style={[styles.categoryBadge, { backgroundColor: isDark ? '#27272A' : '#F4F4F5' }]}>
              <ThemedText style={styles.categoryText}>{item.category}</ThemedText>
            </View>
            <ThemedText style={styles.itemPrice}>฿{item.price}</ThemedText>
            <ThemedText style={[styles.itemStock, isLow && { color: '#EF4444' }]}>
              {item.stock} units
            </ThemedText>
          </View>
        </View>
        <View style={styles.itemActions}>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: isDark ? '#27272A' : '#F4F4F5' }]} onPress={() => openEditModal(item)}>
            <ThemedText style={{ color: '#2563EB', fontSize: 13, fontWeight: '600' }}>Edit</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: isDark ? '#27272A' : '#F4F4F5' }]} onPress={() => handleDelete(item.id)}>
            <ThemedText style={{ color: '#EF4444', fontSize: 13, fontWeight: '600' }}>Del</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Inventory</ThemedText>
        <TouchableOpacity style={styles.addBtn} onPress={openAddModal}>
          <ThemedText style={styles.addBtnText}>+ Add</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          style={[styles.searchInput, {
            backgroundColor: isDark ? '#27272A' : '#F4F4F5',
            color: isDark ? '#fff' : '#000',
            borderColor: isDark ? '#3F3F46' : '#E4E4E7',
          }]}
          placeholder="Search products..."
          placeholderTextColor="#71717A"
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
      </View>

      {/* Product List */}
      <FlatList
        data={filteredInventory}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <ThemedText style={{ color: '#71717A' }}>No products found.</ThemedText>
          </View>
        }
      />

      {/* Add/Edit Modal */}
      <RNModal visible={modalVisible} animationType="slide" transparent>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: isDark ? '#18181B' : '#fff' }]}>
            <ScrollView>
              <ThemedText type="subtitle" style={styles.modalTitle}>
                {editingProduct ? 'Edit Product' : 'Add Product'}
              </ThemedText>

              <ThemedText style={styles.label}>Name *</ThemedText>
              <TextInput style={[styles.input, { backgroundColor: isDark ? '#27272A' : '#F4F4F5', color: isDark ? '#fff' : '#000' }]}
                value={formName} onChangeText={setFormName} placeholder="Product name" placeholderTextColor="#71717A" />

              <ThemedText style={styles.label}>SKU *</ThemedText>
              <TextInput style={[styles.input, { backgroundColor: isDark ? '#27272A' : '#F4F4F5', color: isDark ? '#fff' : '#000' }]}
                value={formSku} onChangeText={setFormSku} placeholder="e.g. CF-001" placeholderTextColor="#71717A" />

              <ThemedText style={styles.label}>Price</ThemedText>
              <TextInput style={[styles.input, { backgroundColor: isDark ? '#27272A' : '#F4F4F5', color: isDark ? '#fff' : '#000' }]}
                value={formPrice} onChangeText={setFormPrice} placeholder="0" keyboardType="numeric" placeholderTextColor="#71717A" />

              <ThemedText style={styles.label}>Stock</ThemedText>
              <TextInput style={[styles.input, { backgroundColor: isDark ? '#27272A' : '#F4F4F5', color: isDark ? '#fff' : '#000' }]}
                value={formStock} onChangeText={setFormStock} placeholder="0" keyboardType="numeric" placeholderTextColor="#71717A" />

              <ThemedText style={styles.label}>Category</ThemedText>
              <TextInput style={[styles.input, { backgroundColor: isDark ? '#27272A' : '#F4F4F5', color: isDark ? '#fff' : '#000' }]}
                value={formCategory} onChangeText={setFormCategory} placeholder="e.g. Coffee" placeholderTextColor="#71717A" />

              <View style={styles.modalActions}>
                <TouchableOpacity style={[styles.modalBtn, styles.cancelBtn]} onPress={() => setModalVisible(false)}>
                  <ThemedText style={{ fontWeight: '600' }}>Cancel</ThemedText>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.modalBtn, styles.saveBtn]} onPress={handleSave}>
                  <ThemedText style={{ color: '#fff', fontWeight: '600' }}>Save</ThemedText>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </RNModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 16, paddingTop: 8,
  },
  addBtn: {
    backgroundColor: '#2563EB', borderRadius: 8,
    paddingHorizontal: 16, paddingVertical: 8,
  },
  addBtnText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  searchContainer: { paddingHorizontal: 16, marginBottom: 8 },
  searchInput: {
    borderRadius: 10, borderWidth: 1,
    paddingHorizontal: 14, paddingVertical: 10, fontSize: 14,
  },
  itemRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1,
  },
  itemInfo: { flex: 1, marginRight: 8 },
  itemSku: { fontSize: 12, color: '#71717A', fontFamily: 'monospace' },
  itemName: { fontSize: 15, fontWeight: '600', marginVertical: 2 },
  itemMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  categoryBadge: { borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2 },
  categoryText: { fontSize: 11, fontWeight: '500' },
  itemPrice: { fontSize: 13, color: '#71717A' },
  itemStock: { fontSize: 13, color: '#10B981', fontWeight: '600' },
  itemActions: { flexDirection: 'row', gap: 6 },
  actionBtn: { borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  emptyState: { padding: 32, alignItems: 'center' },
  modalOverlay: {
    flex: 1, justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    borderTopLeftRadius: 20, borderTopRightRadius: 20,
    padding: 24, maxHeight: '80%',
  },
  modalTitle: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: '600', color: '#71717A', marginTop: 12, marginBottom: 4 },
  input: {
    borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, fontSize: 14,
  },
  modalActions: { flexDirection: 'row', gap: 12, marginTop: 24, marginBottom: 12 },
  modalBtn: { flex: 1, borderRadius: 10, paddingVertical: 12, alignItems: 'center' },
  cancelBtn: { backgroundColor: '#E4E4E7' },
  saveBtn: { backgroundColor: '#2563EB' },
});
