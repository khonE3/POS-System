import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Product } from '@/constants/mock-data';

interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
}

export function ProductCard({ product, onPress }: ProductCardProps) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  
  // Dynamic background based on stock level
  const isLowStock = product.stock < 20;

  return (
    <TouchableOpacity 
      style={[
        styles.card, 
        { backgroundColor: theme.background, borderColor: colorScheme === 'dark' ? '#3F3F46' : '#E4E4E7' }
      ]}
      onPress={() => onPress(product)}
    >
      <View style={[styles.imagePlaceholder, { backgroundColor: colorScheme === 'dark' ? '#27272A' : '#F4F4F5' }]}>
        <ThemedText style={styles.categoryBadge}>{product.category[0]}</ThemedText>
      </View>
      
      <View style={styles.content}>
        <ThemedText type="defaultSemiBold" style={styles.name} numberOfLines={1}>
          {product.name}
        </ThemedText>
        
        <View style={styles.row}>
          <ThemedText style={{ fontWeight: 'bold', color: theme.tint }}>฿{product.price}</ThemedText>
          <ThemedText style={[styles.stock, isLowStock && styles.lowStock]}>
            {product.stock} left
          </ThemedText>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 12,
    marginHorizontal: 6,
  },
  imagePlaceholder: {
    height: 100,
    backgroundColor: '#F4F4F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryBadge: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#D4D4D8',
  },
  content: {
    padding: 12,
  },
  name: {
    marginBottom: 4,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontWeight: 'bold',
    color: '#2563EB', // Blue-600
  },
  stock: {
    fontSize: 12,
    color: '#71717A',
  },
  lowStock: {
    color: '#DC2626', // Red-600
  },
});
