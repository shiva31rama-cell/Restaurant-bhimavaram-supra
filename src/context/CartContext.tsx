import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { MenuItemData } from '../data/menu';

export type CartVariant = 'regular' | 'full' | 'half';
export interface CartLine { item: MenuItemData; quantity: number; variant: CartVariant; unitPrice: number; }
interface CartContextValue { lines: CartLine[]; itemCount: number; total: number; addItem: (item: MenuItemData, variant?: CartVariant) => void; decreaseItem: (itemId: string, variant?: CartVariant) => void; removeItem: (itemId: string, variant?: CartVariant) => void; clearCart: () => void; }
const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'suprabhath-cart-v2';
const priceFor = (item: MenuItemData, variant: CartVariant) => variant === 'full' ? item.fullPrice : variant === 'half' ? item.halfPrice : item.price;
const keyFor = (id: string, variant: CartVariant) => `${id}:${variant}`;

export const CartProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [lines, setLines] = useState<CartLine[]>(() => { try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : []; } catch { return []; } });
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(lines)); } catch {} }, [lines]);
  const addItem = useCallback((item: MenuItemData, variant: CartVariant = 'regular') => {
    const unitPrice = priceFor(item, variant);
    if (!item.isAvailable || unitPrice === undefined) return;
    setLines((current) => { const found = current.find((line) => keyFor(line.item.id, line.variant) === keyFor(item.id, variant)); if (found) return current.map((line) => keyFor(line.item.id, line.variant) === keyFor(item.id, variant) ? { ...line, quantity: line.quantity + 1 } : line); return [...current, { item, quantity: 1, variant, unitPrice }]; });
  }, []);
  const decreaseItem = useCallback((itemId: string, variant: CartVariant = 'regular') => setLines((current) => current.flatMap((line) => keyFor(line.item.id, line.variant) !== keyFor(itemId, variant) ? [line] : line.quantity > 1 ? [{ ...line, quantity: line.quantity - 1 }] : [])), []);
  const removeItem = useCallback((itemId: string, variant: CartVariant = 'regular') => setLines((current) => current.filter((line) => keyFor(line.item.id, line.variant) !== keyFor(itemId, variant))), []);
  const clearCart = useCallback(() => setLines([]), []);
  const value = useMemo(() => ({ lines, itemCount: lines.reduce((s, l) => s + l.quantity, 0), total: lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0), addItem, decreaseItem, removeItem, clearCart }), [lines, addItem, decreaseItem, removeItem, clearCart]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
export const useCart = () => { const context = useContext(CartContext); if (!context) throw new Error('useCart must be used inside CartProvider'); return context; };
