import { fetchProducts, type Product } from '../api/productsApi';
import { create } from 'zustand';

export interface ProductsState {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  loadProducts: () => Promise<void>;
}

export const useProductsStore = create<ProductsState>()((set) => {
  return {
    products: [],
    isLoading: false,
    error: null,
    loadProducts: async () => {
      set({ isLoading: true, error: null });
      try {
        const result = await fetchProducts();
        set({ products: result, isLoading: false });
      } catch (err) {
        const localError = 'Something wrong';
        const curError = err instanceof Error ? err.message : localError;
        set({ error: curError, isLoading: false });
      }
    },
  };
});
