import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, total, increase, decrease, removeItem, clearCart } = useCart();
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/30" role="dialog" aria-modal="true" aria-label="Your order">
      <button type="button" className="absolute inset-0 h-full w-full cursor-default" aria-label="Close cart" onClick={onClose} />
      <section className="absolute bottom-0 left-1/2 flex max-h-[88vh] w-full max-w-2xl -translate-x-1/2 flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-[#eadfd7] px-5 py-4">
          <div><h2 className="text-xl font-bold text-[#3b2922]">Your Order</h2><p className="text-sm text-[#8c6d5f]">Review your selected items</p></div>
          <button type="button" onClick={onClose} className="rounded-full p-2 text-[#6f5448] hover:bg-[#fff7f2]" aria-label="Close cart"><X size={22} /></button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-3">
          {items.length === 0 ? <p className="py-12 text-center text-[#8c6d5f]">Your cart is empty.</p> : items.map(item => (
            <div key={item.id} className="flex items-center gap-3 border-b border-[#f0e7e1] py-4 last:border-0">
              <div className="min-w-0 flex-1"><h3 className="break-words font-semibold text-[#3b2922]">{item.name}</h3><p className="mt-1 text-sm text-[#8c6d5f]">₹{item.price.toFixed(0)} each</p></div>
              <div className="flex shrink-0 items-center gap-2 rounded-xl border border-[#eadfd7] p-1"><button type="button" onClick={() => decrease(item.id)} className="rounded-lg p-1.5 hover:bg-[#fff7f2]" aria-label={`Decrease ${item.name}`}><Minus size={16} /></button><span className="w-6 text-center font-semibold">{item.quantity}</span><button type="button" onClick={() => increase(item.id)} className="rounded-lg p-1.5 hover:bg-[#fff7f2]" aria-label={`Increase ${item.name}`}><Plus size={16} /></button></div>
              <strong className="w-20 shrink-0 text-right text-[#3b2922]">₹{(item.price * item.quantity).toFixed(0)}</strong>
              <button type="button" onClick={() => removeItem(item.id)} className="rounded-lg p-2 text-[#bd3024] hover:bg-[#fff7f2]" aria-label={`Remove ${item.name}`}><Trash2 size={17} /></button>
            </div>
          ))}
        </div>
        <footer className="border-t border-[#eadfd7] bg-white px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-4">
          <div className="mb-3 flex items-center justify-between"><span className="font-semibold text-[#3b2922]">Total</span><span className="text-2xl font-bold text-[#bd3024]">₹{total.toFixed(0)}</span></div>
          <div className="flex gap-2"><button type="button" onClick={onClose} className="flex-1 rounded-xl border border-[#eadfd7] px-4 py-3 font-semibold text-[#3b2922]">Continue Menu</button><button type="button" disabled={!items.length} className="flex-1 rounded-xl bg-[#bd3024] px-4 py-3 font-semibold text-white disabled:opacity-50">Place Order</button></div>
          {items.length > 0 && <button type="button" onClick={clearCart} className="mt-2 w-full py-2 text-sm font-medium text-[#8c6d5f]">Clear cart</button>}
        </footer>
      </section>
    </div>
  );
}
