import type { Product } from '../api/productsApi';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
  updateQuantity: (productId: number, quantity: number) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => {
      return {
        items: [],
        addItem: (product: Product) => {
          set((state) => {
            const findItem = state.items.find((item) => item.product.id === product.id);
            if (!findItem) return { items: [...state.items, { product, quantity: 1 }] };
            return {
              items: state.items.map((item) => {
                if (item.product.id === product.id) {
                  return { ...item, quantity: item.quantity + 1 };
                } else {
                  return item;
                }
              }),
            };
          });
        },
        removeItem: (productId) => {
          set((state) => {
            return { items: state.items.filter((item) => item.product.id !== productId) };
          });
        },
        clearCart: () => {
          set({ items: [] });
        },
        updateQuantity: (productId, quantity) => {
          set((state) => {
            if (quantity <= 0)
              return { items: state.items.filter((item) => item.product.id !== productId) };
            return {
              items: state.items.map((item) => {
                if (item.product.id === productId) {
                  return { ...item, quantity };
                } else {
                  return item;
                }
              }),
            };
          });
        },
      };
    },
    { name: 'cart-storage' },
  ),
);
