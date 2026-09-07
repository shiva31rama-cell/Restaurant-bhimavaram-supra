import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  isVeg?: boolean;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  total: number;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  increase: (id: string) => void;
  decrease: (id: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'suprabhath-cart-v1';

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); } catch { /* storage unavailable */ }
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    const addItem = (item: Omit<CartItem, 'quantity'>) => setItems(current => {
      const existing = current.find(x => x.id === item.id);
      return existing
        ? current.map(x => x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x)
        : [...current, { ...item, quantity: 1 }];
    });
    const increase = (id: string) => setItems(current => current.map(x => x.id === id ? { ...x, quantity: x.quantity + 1 } : x));
    const decrease = (id: string) => setItems(current => current.flatMap(x => x.id !== id ? [x] : x.quantity > 1 ? [{ ...x, quantity: x.quantity - 1 }] : []));
    const removeItem = (id: string) => setItems(current => current.filter(x => x.id !== id));
    const clearCart = () => setItems([]);
    return {
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      addItem, increase, decrease, removeItem, clearCart,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
