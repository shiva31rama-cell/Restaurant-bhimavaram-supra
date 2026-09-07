import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { MenuItemData } from '../data/menu';

export interface CartLine {
  item: MenuItemData;
  quantity: number;
}

interface CartContextValue {
  lines: CartLine[];
  itemCount: number;
  total: number;
  addItem: (item: MenuItemData) => void;
  decreaseItem: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'suprabhath-cart-v1';

export const CartProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [lines, setLines] = useState<CartLine[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lines)); } catch { /* storage is optional */ }
  }, [lines]);

  const addItem = useCallback((item: MenuItemData) => {
    if (!item.isAvailable) return;
    setLines((current) => {
      const found = current.find((line) => line.item.id === item.id);
      if (found) return current.map((line) => line.item.id === item.id ? { ...line, quantity: line.quantity + 1 } : line);
      return [...current, { item, quantity: 1 }];
    });
  }, []);

  const decreaseItem = useCallback((itemId: string) => {
    setLines((current) => current.flatMap((line) => {
      if (line.item.id !== itemId) return [line];
      return line.quantity > 1 ? [{ ...line, quantity: line.quantity - 1 }] : [];
    }));
  }, []);

  const removeItem = useCallback((itemId: string) => setLines((current) => current.filter((line) => line.item.id !== itemId)), []);
  const clearCart = useCallback(() => setLines([]), []);

  const value = useMemo(() => ({
    lines,
    itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
    total: lines.reduce((sum, line) => sum + ((line.item.price ?? 0) * line.quantity), 0),
    addItem, decreaseItem, removeItem, clearCart,
  }), [lines, addItem, decreaseItem, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
};
