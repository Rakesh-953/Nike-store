import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useWishlistStore = create()(
  persist(
    (set, get) => ({
      items: [],
      
      toggleItem: (product) => {
        const { items } = get();
        const existingItem = items.find((item) => item.id === product.id);

        if (existingItem) {
          // Remove if it exists
          set({
            items: items.filter((item) => item.id !== product.id),
          });
        } else {
          // Add if it doesn't exist
          set({ items: [...items, product] });
        }
      },

      removeItem: (id) => {
        set({
          items: get().items.filter((item) => item.id !== id),
        });
      },

      isInWishlist: (id) => {
        return get().items.some((item) => item.id === id);
      },

      clearWishlist: () => set({ items: [] }),

      getItemCount: () => {
        return get().items.length;
      },
    }),
    {
      name: 'wishlist-storage',
    }
  )
);
