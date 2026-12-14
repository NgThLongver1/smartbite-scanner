import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const useFoodStore = create(
  persist(
    (set, get) => ({
      savedFoods: [],
      saveFood: (product) => {
        const exists = get().savedFoods.some((item) => item.barcode === product.barcode);
        if (exists) return;
        set((state) => ({
          savedFoods: [product, ...state.savedFoods],
        }));
      },
      removeFood: (barcode) =>
        set((state) => ({
          savedFoods: state.savedFoods.filter((item) => item.barcode !== barcode),
        })),
      isFoodSaved: (barcode) =>
        get().savedFoods.some((item) => item.barcode === barcode),
    }),
    {
      name: 'smartbite-safe-foods',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ savedFoods: state.savedFoods }),
    }
  )
);