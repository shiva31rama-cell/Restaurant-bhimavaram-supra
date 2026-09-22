import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { CircleAlert, Leaf, Sparkles, Star, X } from "lucide-react";
import type { MenuItemData } from "../data/menu";
import { RESTAURANT_INFO } from "../config/restaurant";

interface Props {
  item: MenuItemData;
  onClose: () => void;
}

export const MenuItemDetails: React.FC<Props> = ({ item, onClose }) => {
  const {
    name,
    description,
    price,
    fullPrice,
    halfPrice,
    priceLabel,
    isVeg,
    isPopular,
    isNew,
    badge,
    isAvailable,
  } = item;
  const { currencySymbol, currencyCode } = RESTAURANT_INFO;
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    requestAnimationFrame(() => dialogRef.current?.focus());
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const prices =
    priceLabel ||
    (fullPrice !== undefined || halfPrice !== undefined
      ? [
          fullPrice !== undefined ? `Full ${currencySymbol}${fullPrice}` : "",
          halfPrice !== undefined ? `1/2 ${currencySymbol}${halfPrice}` : "",
        ]
          .filter(Boolean)
          .join("  ·  ")
      : price !== undefined
        ? `${currencySymbol}${price}`
        : "Price unavailable");

  const modal = (
    <div
      className="fixed inset-0 z-[9999] flex items-end justify-center bg-slate-950/35 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-item-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      style={{
        pointerEvents: "auto",
        touchAction: "auto",
        overscrollBehavior: "contain",
      }}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-xl overflow-hidden rounded-t-3xl border border-[#eadfd7] bg-[#fffaf5] p-5 shadow-[0_20px_70px_rgba(54,25,14,.30)] outline-none sm:rounded-3xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#bd3024] via-[#ef7b2b] to-[#f2c14e]"
          aria-hidden="true"
        />
        <div className="flex items-start justify-between gap-4 pt-1">
          <div className="min-w-0">
            <div className="flex flex-wrap gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${isVeg ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-red-200 bg-red-50 text-red-700"}`}
              >
                {isVeg ? (
                  <Leaf className="h-3 w-3" />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-red-600" />
                )}
                {isVeg ? "Vegetarian" : "Non-Vegetarian"}
              </span>
              {isPopular && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#fff0df] px-2.5 py-1 text-[10px] font-bold text-[#9a5427]">
                  <Star className="h-3 w-3 fill-current" /> Popular
                </span>
              )}
              {isNew && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#fff0df] px-2.5 py-1 text-[10px] font-bold text-[#9a5427]">
                  <Sparkles className="h-3 w-3" /> New
                </span>
              )}
              {badge && (
                <span className="rounded-full bg-[#f6e8de] px-2.5 py-1 text-[10px] font-bold text-[#73594d]">
                  {badge}
                </span>
              )}
            </div>
            <h2
              id="menu-item-title"
              className="mt-3 break-words font-display text-2xl font-black tracking-tight text-[#2f211c]"
            >
              {name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#e5d5ca] bg-white text-[#684b3e] shadow-sm"
            aria-label="Close food details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {description && (
          <p className="mt-3 text-sm leading-6 text-[#80695d]">{description}</p>
        )}
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#eadfd7] pt-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#a48678]">
              Price {currencyCode ? `· ${currencyCode}` : ""}
            </p>
            <p className="mt-1 text-xl font-black text-[#2f211c]">{prices}</p>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[10px] font-bold ${isAvailable ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}
          >
            {isAvailable ? (
              "Available"
            ) : (
              <>
                <CircleAlert className="h-3 w-3" /> Unavailable
              </>
            )}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 h-11 w-full rounded-xl bg-gradient-to-r from-[#bd3024] to-[#d94a27] text-sm font-bold text-white shadow-md shadow-[#bd3024]/20"
        >
          Close
        </button>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
};
