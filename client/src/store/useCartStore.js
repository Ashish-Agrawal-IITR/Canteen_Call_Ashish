import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],
  canteenId: null,

  addItem: (item, canteenId) => {
    const { items, canteenId: currentCanteenId } = get();

    // If switching canteens, clear cart
    if (currentCanteenId && currentCanteenId !== canteenId) {
      set({ items: [{ ...item, quantity: 1 }], canteenId });
      return;
    }

    const existingItem = items.find(i => i.id === item.id);

    if (existingItem) {
      set({
        items: items.map(i =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      });
    } else {
      set({ items: [...items, { ...item, quantity: 1 }], canteenId });
    }
  },

  removeItem: (itemId) => {
    set({ items: get().items.filter(i => i.id !== itemId) });
  },

  updateQuantity: (itemId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(itemId);
      return;
    }

    set({
      items: get().items.map(i =>
        i.id === itemId ? { ...i, quantity } : i
      )
    });
  },

  clearCart: () => set({ items: [], canteenId: null }),

  getTotal: () => {
    return get().items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  getItemCount: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  }
}));