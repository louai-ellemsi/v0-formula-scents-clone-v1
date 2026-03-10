import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, CartItem, WishlistItem } from "./types";

// Cart Store
interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
  getSubtotal: () => number;
  getFreeShippingProgress: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product: Product, quantity: number = 1) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product.id === product.id
          );
          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
              isOpen: true,
            };
          }
          return {
            items: [...state.items, { product, quantity }],
            isOpen: true,
          };
        });
      },

      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      getTotal: () => {
        const state = get();
        return state.items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      getItemCount: () => {
        const state = get();
        return state.items.reduce((count, item) => count + item.quantity, 0);
      },

      getSubtotal: () => {
        const state = get();
        return state.items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      getFreeShippingProgress: () => {
        const FREE_SHIPPING_THRESHOLD = 30;
        const subtotal = get().getSubtotal();
        return Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
      },
    }),
    {
      name: "formula-scents-cart",
    }
  )
);

// Wishlist Store
interface WishlistState {
  items: WishlistItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toggleItem: (product: Product) => void;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product: Product) => {
        set((state) => ({
          items: [
            ...state.items,
            { product, addedAt: new Date().toISOString() },
          ],
        }));
      },

      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },

      isInWishlist: (productId: string) => {
        return get().items.some((item) => item.product.id === productId);
      },

      toggleItem: (product: Product) => {
        const state = get();
        if (state.isInWishlist(product.id)) {
          state.removeItem(product.id);
        } else {
          state.addItem(product);
        }
      },

      clearWishlist: () => set({ items: [] }),
    }),
    {
      name: "formula-scents-wishlist",
    }
  )
);

// Search Store
interface SearchState {
  isOpen: boolean;
  query: string;
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
  setQuery: (query: string) => void;
}

export const useSearchStore = create<SearchState>()((set) => ({
  isOpen: false,
  query: "",
  openSearch: () => set({ isOpen: true }),
  closeSearch: () => set({ isOpen: false, query: "" }),
  toggleSearch: () => set((state) => ({ isOpen: !state.isOpen })),
  setQuery: (query: string) => set({ query }),
}));

// Auth Store (Mock)
interface AuthState {
  user: { id: string; email: string; name: string } | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (
    email: string,
    password: string,
    name: string
  ) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, _password: string) => {
        // Mock login - in real app, this would call an API
        await new Promise((resolve) => setTimeout(resolve, 1000));
        set({
          user: {
            id: "1",
            email,
            name: email.split("@")[0],
          },
          isAuthenticated: true,
        });
        return true;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      register: async (email: string, _password: string, name: string) => {
        // Mock register - in real app, this would call an API
        await new Promise((resolve) => setTimeout(resolve, 1000));
        set({
          user: { id: "1", email, name },
          isAuthenticated: true,
        });
        return true;
      },
    }),
    {
      name: "formula-scents-auth",
    }
  )
);
