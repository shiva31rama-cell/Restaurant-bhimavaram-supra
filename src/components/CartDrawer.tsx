import React, { useEffect } from "react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { RESTAURANT_INFO } from "../config/restaurant";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ open, onClose }) => {
  const { lines, total, addItem, decreaseItem, removeItem, clearCart } =
    useCart();

  useEffect(() => {
    if (!open) return;
    const oldOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const variantLabel = (variant: string) =>
    variant === "full" ? "Full" : variant === "half" ? "1/2" : "";

  return (
    <div
      className="fixed inset-0 z-[120] bg-[#3a170d]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Your cart"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose();
      }}
    >
      <div className="absolute inset-x-0 bottom-0 mx-auto flex max-h-[88vh] max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:inset-y-0 sm:right-0 sm:left-auto sm:w-full sm:max-w-md sm:rounded-none sm:rounded-l-3xl">
        <header className="flex items-center justify-between border-b border-[#eadfd7] px-5 py-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#35251f]">
              Your Order
            </h2>
            <p className="mt-0.5 text-xs text-[#8c6d5f]">
              Review your selected dishes
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full bg-[#fff7f2] text-[#6e5043]"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3">
          {lines.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#8c6d5f]">
              Your cart is empty.
            </p>
          ) : (
            <div className="space-y-2">
              {lines.map(({ item, quantity, variant, unitPrice }) => {
                const label = variantLabel(variant);
                const lineKey = `${item.id}:${variant}`;
                const displayName = label
                  ? `${item.name} — ${label}`
                  : item.name;
                return (
                  <div
                    key={lineKey}
                    className="rounded-xl border border-[#eadfd7] bg-[#fffdfb] p-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="break-words font-bold text-[#35251f]">
                          {item.name}
                        </p>
                        {label && (
                          <span className="mt-1 inline-flex rounded-full bg-[#fff3ed] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#bd3024]">
                            {label}
                          </span>
                        )}
                        <p className="mt-1 text-xs text-[#8c6d5f]">
                          {RESTAURANT_INFO.currencySymbol}
                          {unitPrice} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id, variant)}
                        className="shrink-0 p-1 text-[#a87868]"
                        aria-label={`Remove ${displayName}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <div className="flex items-center overflow-hidden rounded-lg border border-[#eadfd7] bg-white">
                        <button
                          type="button"
                          onClick={() => decreaseItem(item.id, variant)}
                          className="grid h-8 w-8 place-items-center text-[#bd3024]"
                          aria-label={`Decrease ${displayName}`}
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-extrabold">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => addItem(item, variant)}
                          className="grid h-8 w-8 place-items-center text-[#bd3024]"
                          aria-label={`Increase ${displayName}`}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <span className="shrink-0 text-sm font-extrabold text-[#bd3024]">
                        {RESTAURANT_INFO.currencySymbol}
                        {unitPrice * quantity}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {lines.length > 0 && (
          <footer className="border-t border-[#eadfd7] bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#6e5043]">Total</span>
              <span className="text-xl font-extrabold text-[#bd3024]">
                {RESTAURANT_INFO.currencySymbol}
                {total}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#8c6d5f]">
              Calculated from the selected menu prices.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-3 w-full rounded-xl border border-[#d8b3a3] px-3 py-3 text-sm font-bold text-[#6e5043]"
            >
              Continue Menu
            </button>
            <button
              type="button"
              onClick={clearCart}
              className="mt-2 w-full text-xs font-bold text-[#9b7565]"
            >
              Clear cart
            </button>
          </footer>
        )}
      </div>
    </div>
  );
};
