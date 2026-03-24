import { create } from "zustand";

const useCartStore = create((set, get) => ({
  // State
  cartItems: [],

  // Actions
  addToCart: (product) => {
    set((state) => {
      const exists = state.cartItems.find((item) => item.id === product.id);
      if (exists) {
        return {
          cartItems: state.cartItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        cartItems: [...state.cartItems, { ...product, quantity: 1 }],
      };
    });
  },

  removeFromCart: (productId) => {
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.id !== productId),
    }));
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set((state) => ({
      cartItems: state.cartItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      ),
    }));
  },

  isInCart: (productId) => {
    return get().cartItems.some((item) => item.id === productId);
  },

  getCartTotal: () => {
    return get().cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  },

  getCartCount: () => {
    return get().cartItems.reduce((count, item) => count + item.quantity, 0);
  },

  clearCart: () => {
    set({ cartItems: [] });
  },
}));

export default useCartStore;
