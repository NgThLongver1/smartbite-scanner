import React from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFoodStore } from '../store/useFoodStore';

export default function SavedFoodsScreen({ navigation }) {
  const savedFoods = useFoodStore((state) => state.savedFoods);
  const removeFood = useFoodStore((state) => state.removeFood);

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.navigate('Scanner')}>
          <Text style={styles.backText}>← Scanner</Text>
        </Pressable>
        <Text style={styles.headerTitle}>My Safe Foods ({savedFoods.length})</Text>
        <View style={{ width: 65 }} />
      </View>

      <FlatList
        data={savedFoods}
        keyExtractor={(item) => item.barcode}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No saved products yet</Text>
            <Text style={styles.emptySubtitle}>
              Scan or search a product and tap "Save to Safe Foods" to store it here offline.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => navigation.navigate('Details', { product: item })}
          >
            {item.image ? (
              <Image source={{ uri: item.image }} style={styles.thumb} />
            ) : (
              <View style={styles.thumbPlaceholder}>
                <Text style={styles.thumbText}>IMG</Text>
              </View>
            )}
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.macros}>
                {item.calories ?? '?'} kcal • {item.protein ?? '?'}g Protein •{' '}
                {item.sugars ?? '?'}g Sugar
              </Text>
            </View>
            <Pressable
              style={styles.deleteBtn}
              onPress={() => removeFood(item.barcode)}
            >
              <Text style={styles.deleteText}>✕</Text>
            </Pressable>
          </Pressable>
        )}
      />

      <View style={styles.persistFooter}>
        <Text style={styles.persistTitle}>Saved locally via Zustand + AsyncStorage</Text>
        <Text style={styles.persistSub}>Tap any card to re-open full nutrition details</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC', padding: 20, paddingTop: 54 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  backText: { color: '#2563EB', fontSize: 16, fontWeight: '700' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  listContent: { flexGrow: 1, gap: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  thumb: { width: 48, height: 48, borderRadius: 8, backgroundColor: '#F1F5F9' },
  thumbPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbText: { color: '#64748B', fontSize: 11, fontWeight: '700' },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: '700', color: '#0F172A', marginBottom: 3 },
  macros: { fontSize: 13, color: '#16A34A', fontWeight: '600' },
  deleteBtn: { padding: 8 },
  deleteText: { color: '#94A3B8', fontSize: 16, fontWeight: '700' },
  emptyBox: {
    marginTop: 60,
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyTitle: { fontSize: 17, fontWeight: '700', color: '#0F172A', marginBottom: 6 },
  emptySubtitle: { fontSize: 13, color: '#64748B', textAlign: 'center', lineHeight: 19 },
  persistFooter: {
    marginTop: 14,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
    alignItems: 'center',
  },
  persistTitle: { fontSize: 13, fontWeight: '700', color: '#475569' },
  persistSub: { fontSize: 12, color: '#94A3B8', marginTop: 2 },
});