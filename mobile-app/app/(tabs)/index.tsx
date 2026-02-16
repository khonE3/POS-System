import React, { useState, useCallback } from 'react';
import {
  StyleSheet, FlatList, View, SafeAreaView,
  TouchableOpacity, Alert, ScrollView,
} from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ProductCard } from '@/components/ProductCard';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { mockInventory, Product, CartItem } from '@/constants/mock-data';

export default function POSScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing && existing.quantity > 1) {
        return prev.map(item =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prev.filter(item => item.id !== productId);
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your order first.');
      return;
    }
    Alert.alert(
      'Confirm Order',
      `Total: ฿${totalPrice.toLocaleString()}\n${totalItems} items`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Confirm', onPress: () => {
          Alert.alert('Success', 'Order placed successfully! (Mock)');
          clearCart();
        }},
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">POS</ThemedText>
        <ThemedText style={styles.subtitle}>Select products to add to order</ThemedText>
      </ThemedView>

      {/* Product Grid */}
      <FlatList
        data={mockInventory}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }: { item: Product }) => (
          <View style={styles.columnWrapper}>
            <ProductCard product={item} onPress={addToCart} />
          </View>
        )}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.row}
      />

      {/* Cart Summary */}
      {cart.length > 0 && (
        <View style={[styles.cartPanel, { backgroundColor: isDark ? '#18181B' : '#fff', borderColor: isDark ? '#3F3F46' : '#E4E4E7' }]}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cartItems}>
            {cart.map(item => (
              <View key={item.id} style={[styles.cartChip, { backgroundColor: isDark ? '#27272A' : '#F4F4F5' }]}>
                <ThemedText style={styles.cartChipName}>{item.name}</ThemedText>
                <View style={styles.cartChipQty}>
                  <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.qtyBtn}>
                    <ThemedText style={styles.qtyBtnText}>−</ThemedText>
                  </TouchableOpacity>
                  <ThemedText style={styles.cartChipCount}>{item.quantity}</ThemedText>
                  <TouchableOpacity onPress={() => addToCart(item)} style={styles.qtyBtn}>
                    <ThemedText style={styles.qtyBtnText}>+</ThemedText>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
          <View style={styles.cartFooter}>
            <View>
              <ThemedText style={styles.cartTotal}>฿{totalPrice.toLocaleString()}</ThemedText>
              <ThemedText style={styles.cartCount}>{totalItems} items</ThemedText>
            </View>
            <View style={styles.cartActions}>
              <TouchableOpacity style={styles.clearBtn} onPress={clearCart}>
                <ThemedText style={{ color: '#EF4444', fontWeight: '600', fontSize: 13 }}>Clear</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
                <ThemedText style={styles.checkoutBtnText}>Checkout</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16, paddingTop: 8 },
  subtitle: { fontSize: 14, color: '#71717A', marginTop: 4 },
  listContent: { padding: 8 },
  row: { justifyContent: 'space-between' },
  columnWrapper: { flex: 0.5 },
  cartPanel: {
    borderTopWidth: 1, borderTopLeftRadius: 20, borderTopRightRadius: 20,
    paddingHorizontal: 16, paddingTop: 12, paddingBottom: 20,
  },
  cartItems: { marginBottom: 12 },
  cartChip: {
    borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8,
    marginRight: 8, flexDirection: 'row', alignItems: 'center', gap: 8,
  },
  cartChipName: { fontSize: 13, fontWeight: '600' },
  cartChipQty: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  qtyBtn: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: 'rgba(37,99,235,0.12)',
    alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnText: { color: '#2563EB', fontSize: 16, fontWeight: '700', lineHeight: 18 },
  cartChipCount: { fontSize: 14, fontWeight: '700', minWidth: 16, textAlign: 'center' },
  cartFooter: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  cartTotal: { fontSize: 22, fontWeight: '800' },
  cartCount: { fontSize: 12, color: '#71717A' },
  cartActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  clearBtn: {
    borderRadius: 8, borderWidth: 1, borderColor: '#FECACA',
    paddingHorizontal: 14, paddingVertical: 8,
  },
  checkoutBtn: {
    backgroundColor: '#2563EB', borderRadius: 10,
    paddingHorizontal: 24, paddingVertical: 10,
  },
  checkoutBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
