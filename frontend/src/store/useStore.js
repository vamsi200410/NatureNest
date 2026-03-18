import { create } from 'zustand';

export const useStore = create((set) => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    cart: JSON.parse(localStorage.getItem('cart')) || [],

    login: (userData, token) => {
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', token);
        set({ user: userData, token });
    },

    logout: () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        set({ user: null, token: null });
    },

    addToCart: (product, quantity = 1) => set((state) => {
        const existing = state.cart.find(item => item.id === product.id);
        let newCart;
        if (existing) {
            newCart = state.cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
        } else {
            newCart = [...state.cart, { ...product, quantity }];
        }
        localStorage.setItem('cart', JSON.stringify(newCart));
        return { cart: newCart };
    }),

    removeFromCart: (productId) => set((state) => {
        const newCart = state.cart.filter(item => item.id !== productId);
        localStorage.setItem('cart', JSON.stringify(newCart));
        return { cart: newCart };
    }),

    updateCartQuantity: (productId, quantity) => set((state) => {
        const newCart = state.cart.map(item => item.id === productId ? { ...item, quantity } : item);
        localStorage.setItem('cart', JSON.stringify(newCart));
        return { cart: newCart };
    }),

    clearCart: () => {
        localStorage.removeItem('cart');
        set({ cart: [] });
    }
}));
