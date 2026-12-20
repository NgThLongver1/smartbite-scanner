import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useFoodStore } from '../store/useFoodStore';

const SAMPLE_BARCODES = [
  { label: 'Valio Skim Milk (Low Sugar)', code: '6408430000104' },
  { label: 'Nutella (High Sugar)', code: '3017620422003' },
  { label: 'Oat Drink (Low Sugar)', code: '7394376616228' },
];

export default function ScannerScreen({ navigation }) {
  const isFocused = useIsFocused();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [manualBarcode, setManualBarcode] = useState('');
  const [loading, setLoading] = useState(false);

  const savedCount = useFoodStore((state) => state.savedFoods.length);

  const fetchProductByBarcode = async (barcode) => {
    const cleanCode = barcode.trim();
    if (!cleanCode) {
      Alert.alert('Missing Barcode', 'Please scan or enter a valid barcode number.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://world.openfoodfacts.org/api/v2/product/${cleanCode}.json`,
        {
          headers: {
            'User-Agent': 'SmartBiteScanner - Android - Version 1.0',
          },
        }
      );
      const data = await response.json();

      if (data.status !== 1 || !data.product) {
        Alert.alert(
          'Product Not Found',
          `No nutritional record found for barcode ${cleanCode}.`
        );
        setScanned(false);
        return;
      }

      const p = data.product;
      const nutriments = p.nutriments || {};

      const calories =
        nutriments['energy-kcal_100g'] ??
        (nutriments.energy_100g ? Math.round(nutriments.energy_100g / 4.184) : null);

      const productData = {
        barcode: cleanCode,
        name: p.product_name || p.product_name_en || 'Unknown Product',
        brand: p.brands || 'Unknown Brand',
        image: p.image_front_small_url || p.image_url || null,
        calories: calories !== null ? Number(calories.toFixed(0)) : null,
        protein:
          nutriments.proteins_100g !== undefined
            ? Number(nutriments.proteins_100g.toFixed(1))
            : null,
        carbs:
          nutriments.carbohydrates_100g !== undefined
            ? Number(nutriments.carbohydrates_100g.toFixed(1))
            : null,
        sugars:
          nutriments.sugars_100g !== undefined
            ? Number(nutriments.sugars_100g.toFixed(1))
            : null,
      };

      navigation.navigate('Details', { product: productData });
    } catch (error) {
      Alert.alert('Network Error', 'Unable to connect to Open Food Facts API.');
    } finally {
      setLoading(false);
      setTimeout(() => setScanned(false), 1500);
    }
  };

  const handleBarCodeScanned = ({ data }) => {
    if (scanned || loading) return;
    setScanned(true);
    fetchProductByBarcode(data);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appTitle}>SmartBite</Text>
          <Text style={styles.appSubtitle}>Instant grocery nutrition check</Text>
        </View>
        <Pressable
          style={styles.savedButton}
          onPress={() => navigation.navigate('SavedFoods')}
        >
          <Text style={styles.savedButtonText}>Saved ★ ({savedCount})</Text>
        </Pressable>
      </View>

      {/* Camera Viewfinder */}
      <View style={styles.cameraCard}>
        {!permission ? (
          <View style={styles.permissionBox}>
            <ActivityIndicator color="#2563EB" />
          </View>
        ) : !permission.granted ? (
          <View style={styles.permissionBox}>
            <Text style={styles.permissionTitle}>Camera Access Needed</Text>
            <Text style={styles.permissionDesc}>
              Enable camera permission to scan food barcodes automatically, or use manual entry below.
            </Text>
            <Pressable style={styles.primaryBtn} onPress={requestPermission}>
              <Text style={styles.primaryBtnText}>Grant Camera Permission</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.cameraWrapper}>
            {isFocused && (
              <CameraView
                style={styles.camera}
                facing="back"
                barcodeScannerSettings={{
                  barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e', 'code128'],
                }}
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
              />
            )}
            <View style={styles.overlay}>
              <View style={styles.scanFrame} />
              <Text style={styles.scanHint}>Point camera at product barcode</Text>
            </View>
          </View>
        )}
      </View>

      {/* Manual Barcode Entry */}
      <View style={styles.inputCard}>
        <Text style={styles.label}>Or enter barcode manually:</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="e.g. 6408430000104"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            value={manualBarcode}
            onChangeText={setManualBarcode}
          />
          <Pressable
            style={[styles.searchBtn, loading && styles.disabledBtn]}
            disabled={loading}
            onPress={() => fetchProductByBarcode(manualBarcode)}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.searchBtnText}>Search</Text>
            )}
          </Pressable>
        </View>

        <Text style={styles.sampleHeader}>Quick test barcodes:</Text>
        <View style={styles.sampleWrap}>
          {SAMPLE_BARCODES.map((item) => (
            <Pressable
              key={item.code}
              style={styles.sampleChip}
              onPress={() => {
                setManualBarcode(item.code);
                fetchProductByBarcode(item.code);
              }}
            >
              <Text style={styles.sampleChipText}>{item.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.footerBadge}>
        <Text style={styles.footerText}>
          Hardware: expo-camera • API: Open Food Facts v2
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F8FAFC', padding: 20, paddingTop: 54 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  appTitle: { fontSize: 28, fontWeight: '800', color: '#0F172A' },
  appSubtitle: { fontSize: 13, color: '#64748B', marginTop: 2 },
  savedButton: {
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#F59E0B',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  savedButtonText: { color: '#B45309', fontWeight: '700', fontSize: 14 },
  cameraCard: {
    height: 260,
    width: '100%',
    backgroundColor: '#0F172A',
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 18,
  },
  cameraWrapper: {
    width: '100%',
    height: 260,
    position: 'relative',
  },
  camera: {
    width: '100%',
    height: 260,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.25)',
  },
  scanFrame: {
    width: 220,
    height: 115,
    borderWidth: 2,
    borderColor: '#38BDF8',
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  scanHint: { color: '#FFFFFF', fontSize: 13, fontWeight: '600', marginTop: 12 },
  permissionBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  permissionTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: '700', marginBottom: 6 },
  permissionDesc: {
    color: '#CBD5E1',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 14,
    lineHeight: 19,
  },
  primaryBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  primaryBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  inputCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 14,
  },
  label: { fontSize: 14, fontWeight: '700', color: '#1E293B', marginBottom: 10 },
  inputRow: { flexDirection: 'row', gap: 10 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },
  searchBtn: {
    backgroundColor: '#2563EB',
    borderRadius: 10,
    paddingHorizontal: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledBtn: { opacity: 0.7 },
  searchBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  sampleHeader: { fontSize: 12, color: '#64748B', marginTop: 14, marginBottom: 8 },
  sampleWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  sampleChip: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  sampleChipText: { color: '#1D4ED8', fontSize: 12, fontWeight: '600' },
  footerBadge: {
    backgroundColor: '#F1F5F9',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  footerText: { color: '#64748B', fontSize: 12 },
});