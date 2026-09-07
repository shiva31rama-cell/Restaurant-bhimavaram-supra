import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function CartButton({ onClick }: { onClick: () => void }) {
  const { itemCount, total } = useCart();
  if (!itemCount) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open cart with ${itemCount} items`}
      className="fixed bottom-4 left-1/2 z-50 flex w-[calc(100%-24px)] max-w-md -translate-x-1/2 items-center justify-between rounded-2xl bg-[#bd3024] px-4 py-3 text-white shadow-xl ring-1 ring-black/10 transition-transform active:scale-[.98]"
    >
      <span className="flex items-center gap-2 font-semibold"><ShoppingCart size={20} /> {itemCount} {itemCount === 1 ? 'Item' : 'Items'}</span>
      <span className="font-bold">₹{total.toFixed(0)} <span aria-hidden="true">→</span></span>
    </button>
  );
}
