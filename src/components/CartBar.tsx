import React from 'react';
import { ShoppingCart, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../config/restaurant';

interface CartBarProps { onOpen: () => void; }

export const CartBar: React.FC<CartBarProps> = ({ onOpen }) => {
  const { itemCount, total } = useCart();
  if (!itemCount) return null;
  return (
    <button type="button" onClick={onOpen} className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-lg items-center justify-between rounded-2xl bg-[var(--color-primary)] px-4 py-3 text-white shadow-[0_8px_30px_rgba(81,47,31,.22)] transition hover:-translate-y-0.5 sm:bottom-5" aria-label={`Open cart with ${itemCount} items`}>
      <span className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15"><ShoppingCart className="h-5 w-5" /></span><span className="text-left"><span className="block text-[10px] font-bold uppercase tracking-wider opacity-80">Your cart</span><span className="block text-sm font-extrabold">{itemCount} {itemCount === 1 ? 'item' : 'items'}</span></span></span>
      <span className="flex items-center gap-1 text-sm font-extrabold">{RESTAURANT_INFO.currencySymbol}{total}<ChevronRight className="h-5 w-5" /></span>
    </button>
  );
};
