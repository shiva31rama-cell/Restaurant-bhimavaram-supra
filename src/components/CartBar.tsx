import React from 'react';
import { ShoppingCart, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RESTAURANT_INFO } from '../config/restaurant';

interface CartBarProps { onOpen: () => void; }

export const CartBar: React.FC<CartBarProps> = ({ onOpen }) => {
  const { itemCount, total } = useCart();
  if (!itemCount) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={onOpen}
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-[var(--color-primary)] text-white shadow-[0_8px_24px_rgba(81,47,31,.28)] ring-2 ring-white/90 transition duration-200 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(81,47,31,.32)] active:scale-95"
        aria-label={`Open cart with ${itemCount} ${itemCount === 1 ? 'item' : 'items'}, total ${RESTAURANT_INFO.currencySymbol}${total}`}
      >
        <ShoppingCart className="h-6 w-6 transition-transform duration-200 group-hover:scale-110" />

        <span className="absolute -right-1 -top-1 grid min-h-6 min-w-6 place-items-center rounded-full bg-white px-1.5 text-[10px] font-black text-[var(--color-primary)] shadow-md ring-2 ring-[var(--color-primary)]">
          {itemCount}
        </span>

        <span className="absolute -left-2 -top-3 whitespace-nowrap rounded-full border border-white/80 bg-white px-2.5 py-1 text-[10px] font-extrabold text-[var(--color-primary)] shadow-md">
          {RESTAURANT_INFO.currencySymbol}{total}
        </span>

        <span className="pointer-events-none absolute inset-0 rounded-full bg-white/0 transition group-hover:bg-white/10" />
      </button>
    </div>
  );
};
