import React, { useState } from "react";
import { createPortal } from "react-dom";
import { Plus, Sparkles, Star, X, Check } from "lucide-react";
import type { MenuItemData } from "../data/menu";
import { RESTAURANT_INFO } from "../config/restaurant";
import { useCart, type CartVariant } from "../context/CartContext";

interface MenuItemProps {
  item: MenuItemData;
  categoryName?: string;
  onClick: (item: MenuItemData) => void;
}

export const MenuItem: React.FC<MenuItemProps> = React.memo(
  ({ item, onClick }) => {
    const { currencySymbol } = RESTAURANT_INFO;
    const { lines, addItem } = useCart();
    const [choiceOpen, setChoiceOpen] = useState(false);

    const fullQuantity = lines
      .filter((line) => line.item.id === item.id && line.variant === "full")
      .reduce((sum, line) => sum + line.quantity, 0);
    const halfQuantity = lines
      .filter((line) => line.item.id === item.id && line.variant === "half")
      .reduce((sum, line) => sum + line.quantity, 0);
    const regularQuantity = lines
      .filter((line) => line.item.id === item.id && line.variant === "regular")
      .reduce((sum, line) => sum + line.quantity, 0);
    const quantity = fullQuantity + halfQuantity + regularQuantity;

    const hasFull = item.fullPrice !== undefined;
    const hasHalf = item.halfPrice !== undefined;
    const hasBothSizes = hasFull && hasHalf;
    const hasOneSize = hasFull !== hasHalf;

    const chooseVariant = (variant: CartVariant) => {
      addItem(item, variant);
      setChoiceOpen(false);
    };

    const addFromButton = () => {
      if (!item.isAvailable) return;
      if (hasBothSizes) {
        setChoiceOpen(true);
        return;
      }
      if (hasFull) addItem(item, "full");
      else if (hasHalf) addItem(item, "half");
      else addItem(item, "regular");
    };

    const price = item.priceLabel
      ? item.priceLabel
      : hasBothSizes
        ? `${currencySymbol}${item.fullPrice} / ${currencySymbol}${item.halfPrice}`
        : hasFull
          ? `${currencySymbol}${item.fullPrice} Full`
          : hasHalf
            ? `${currencySymbol}${item.halfPrice} 1/2`
            : item.price !== undefined
              ? `${currencySymbol}${item.price}`
              : "—";

    const openDetails = () => {
      if (item.isAvailable) onClick(item);
    };
    const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDetails();
      }
    };

    // Render the portion picker at document level. The menu itself contains
    // clipped/animated sections, so a portal keeps the dialog above every
    // decorative layer and prevents the old black-blur/clipping bug.
    const portionDialog =
      choiceOpen && hasBothSizes && typeof document !== "undefined"
        ? createPortal(
            <div
              className="fixed inset-0 z-[99999] flex min-h-dvh items-center justify-center bg-slate-950/55 p-4"
              role="dialog"
              aria-modal="true"
              aria-label={`Choose portion size for ${item.name}`}
              style={{
                pointerEvents: "auto",
                touchAction: "none",
                overscrollBehavior: "contain",
              }}
              onPointerDown={(event) => {
                if (event.currentTarget === event.target) setChoiceOpen(false);
              }}
            >
              <div
                className="relative w-full max-w-[360px] overflow-hidden rounded-[24px] border border-[#eadfd7] bg-[#fffaf5] shadow-[0_24px_80px_rgba(45,18,10,.45)]"
                onPointerDown={(event) => event.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-3 border-b border-[#eadfd7] px-4 py-4">
                  <div className="min-w-0 pr-1">
                    <p className="text-[9px] font-extrabold uppercase tracking-[.18em] text-[#bd3024]">
                      Add to cart · choose portion
                    </p>
                    <h3 className="mt-1 break-words font-display text-xl font-bold leading-tight text-[#35251f]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#8c6d5f]">
                      Choose one portion before adding this dish to your cart.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setChoiceOpen(false)}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#eadfd7] bg-white text-[#6e5043] shadow-sm"
                    aria-label="Close portion selector"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 p-4">
                  <button
                    type="button"
                    onClick={() => chooseVariant("full")}
                    className="group min-w-0 rounded-2xl border border-[#e2c9b8] bg-white p-4 text-left shadow-sm transition active:scale-[.98] hover:-translate-y-0.5 hover:border-[#bd3024] hover:shadow-md"
                  >
                    <span className="flex items-center justify-between gap-2 text-xs font-extrabold uppercase tracking-wide text-[#76574b]">
                      Full{" "}
                      <Check className="h-4 w-4 shrink-0 text-[#bd3024] opacity-0 transition group-hover:opacity-100" />
                    </span>
                    <span className="mt-2 block text-2xl font-black text-[#bd3024]">
                      {currencySymbol}
                      {item.fullPrice}
                    </span>
                    <span className="mt-1 block text-[10px] font-semibold text-[#9b7c6e]">
                      Full portion
                      {fullQuantity > 0 ? ` · ${fullQuantity} in cart` : ""}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => chooseVariant("half")}
                    className="group min-w-0 rounded-2xl border border-[#e2c9b8] bg-white p-4 text-left shadow-sm transition active:scale-[.98] hover:-translate-y-0.5 hover:border-[#bd3024] hover:shadow-md"
                  >
                    <span className="flex items-center justify-between gap-2 text-xs font-extrabold uppercase tracking-wide text-[#76574b]">
                      Half (1/2){" "}
                      <Check className="h-4 w-4 shrink-0 text-[#bd3024] opacity-0 transition group-hover:opacity-100" />
                    </span>
                    <span className="mt-2 block text-2xl font-black text-[#bd3024]">
                      {currencySymbol}
                      {item.halfPrice}
                    </span>
                    <span className="mt-1 block text-[10px] font-semibold text-[#9b7c6e]">
                      Half portion
                      {halfQuantity > 0 ? ` · ${halfQuantity} in cart` : ""}
                    </span>
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null;

    return (
      <>
        <article
          className={`pdf-menu-item cursor-pointer ${item.isAvailable ? "" : "opacity-50 cursor-not-allowed"}`}
          onClick={openDetails}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={item.isAvailable ? 0 : -1}
          aria-label={`View details for ${item.name}`}
        >
          <div className="pdf-menu-item-main">
            <span
              className={`pdf-veg ${item.isVeg ? "pdf-veg--yes" : "pdf-veg--no"}`}
              aria-hidden="true"
            >
              <span />
            </span>
            <span className="pdf-menu-item-name">{item.name}</span>
            {item.isPopular && (
              <Star className="pdf-menu-badge" aria-label="Popular" />
            )}
            {!item.isPopular && item.isNew && (
              <Sparkles className="pdf-menu-badge" aria-label="New" />
            )}
          </div>
          <span className="pdf-menu-price">{price}</span>
          <button
            type="button"
            disabled={
              !item.isAvailable ||
              (!hasOneSize &&
                !hasBothSizes &&
                item.price === undefined &&
                !item.priceLabel)
            }
            onClick={(event) => {
              event.stopPropagation();
              addFromButton();
            }}
            className="pdf-add-button"
            aria-label={
              hasBothSizes
                ? `Choose Full or 1/2 for ${item.name}`
                : `Add ${item.name} to cart`
            }
            title={hasBothSizes ? "Choose Full or 1/2" : "Add to cart"}
          >
            {quantity > 0 ? (
              <span className="pdf-add-count">{quantity}</span>
            ) : (
              <Plus className="h-3 w-3" />
            )}
          </button>
        </article>

        {portionDialog}
      </>
    );
  },
);
