import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFoodStore } from '../store/useFoodStore';

function getDietaryBadges(product) {
  const badges = [];
  if (product.protein !== null && product.protein >= 10) {
    badges.push({ label: '✓ High Protein', bg: '#DCFCE7', border: '#22C55E', text: '#15803D' });
  }
  if (product.sugars !== null && product.sugars <= 5) {
    badges.push({ label: '✓ Low Sugar', bg: '#DBEAFE', border: '#3B82F6', text: '#1D4ED8' });
  }
  if (product.sugars !== null && product.sugars > 15) {
    badges.push({ label: '! High Sugar', bg: '#FEE2E2', border: '#EF4444', text: '#B91C1C' });
  }
  if (product.calories !== null && product.calories <= 100) {
    badges.push({ label: '✓ Low Calorie', bg: '#CCFBF1', border: '#14B8A6', text: '#0F766E' });
  }
  if (product.calories !== null && product.calories >= 400) {
    badges.push({ label: '! High Calorie', bg: '#FEF3C7', border: '#F59E0B', text: '#B45309' });
  }
  if (badges.length === 0) {
    badges.push({ label: 'Balanced Macros', bg: '#F1F5F9', border: '#94A3B8', text: '#475569' });
  }
  return badges;
}

export default function ProductDetailsScreen({ route, navigation }) {
  const { product } = route.params;
  const saveFood = useFoodStore((state) => state.saveFood);
  const saved = useFoodStore((state) => state.isFoodSaved(product.barcode));

  const badges = getDietaryBadges(product);

  const formatMetric = (val, unit) => (val !== null && val !== undefined ? `${val} ${unit}` : 'N/A');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Nutrition Info</Text>
        <Pressable onPress={() => navigation.navigate('SavedFoods')}>
          <Text style={styles.savedLink}>Saved ★</Text>
        </Pressable>
      </View>

      {/* Product Card */}
      <View style={styles.productCard}>
        {product.image ? (
          <Image source={{ uri: product.image }} style={styles.productImage} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Text style={styles.placeholderText}>FOOD</Text>
          </View>
        )}
        <View style={styles.productMeta}>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productBrand}>
            {product.brand} • Barcode: {product.barcode}
          </Text>
        </View>
      </View>

      {/* Smart Nutritional Badges */}
      <View style={styles.badgeRow}>
        {badges.map((b, idx) => (
          <View
            key={idx}
            style={[styles.badge, { backgroundColor: b.bg, borderColor: b.border }]}
          >
            <Text style={[styles.badgeText, { color: b.text }]}>{b.label}</Text>
          </View>
        ))}
      </View>

      {/* 2x2 Nutrition Grid */}
      <Text style={styles.sectionTitle}>Nutrition Facts (per 100g):</Text>
      <View style={styles.grid}>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Calories</Text>
          <Text style={styles.metricValue}>{formatMetric(product.calories, 'kcal')}</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Protein</Text>
          <Text style={[styles.metricValue, { color: '#16A34A' }]}>
            {formatMetric(product.protein, 'g')}
          </Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Carbs</Text>
          <Text style={styles.metricValue}>{formatMetric(product.carbs, 'g')}</Text>
        </View>
        <View style={styles.metricBox}>
          <Text style={styles.metricLabel}>Sugars</Text>
          <Text style={[styles.metricValue, { color: '#2563EB' }]}>
            {formatMetric(product.sugars, 'g')}
          </Text>
        </View>
      </View>

      {/* Save Button */}
      <Pressable
        style={[styles.saveBtn, saved && styles.savedDoneBtn]}
        onPress={() => saveFood(product)}
      >
        <Text style={styles.saveBtnText}>
          {saved ? '✓ Saved in Safe Foods' : '★ Save to Safe Foods'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F8FAFC', padding: 20, paddingTop: 54 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  backText: { color: '#2563EB', fontSize: 16, fontWeight: '700' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  savedLink: { color: '#B45309', fontSize: 15, fontWeight: '700' },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  productImage: { width: 64, height: 64, borderRadius: 10, backgroundColor: '#F1F5F9' },
  imagePlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: { color: '#64748B', fontWeight: '700', fontSize: 12 },
  productMeta: { flex: 1, marginLeft: 14 },
  productName: { fontSize: 18, fontWeight: '800', color: '#0F172A', marginBottom: 4 },
  productBrand: { fontSize: 13, color: '#64748B' },
  badgeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 },
  badge: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: { fontSize: 13, fontWeight: '700' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#1E293B', marginBottom: 12 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 24,
  },
  metricBox: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  metricLabel: { fontSize: 13, color: '#64748B', marginBottom: 6 },
  metricValue: { fontSize: 22, fontWeight: '800', color: '#0F172A' },
  saveBtn: {
    backgroundColor: '#2563EB',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  savedDoneBtn: { backgroundColor: '#16A34A' },
  saveBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
});