import React, { useEffect, useRef } from 'react';
import {
  X,
  Sparkles,
  Star,
  UtensilsCrossed,
  Leaf,
  CircleAlert,
} from 'lucide-react';

import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';
import { getFoodImage } from '../data/foodImages';

interface MenuItemDetailsProps {
  item: MenuItemData;
  onClose: () => void;
}

export const MenuItemDetails: React.FC<MenuItemDetailsProps> = ({ item, onClose }) => {
  const {
    name,
    description,
    price,
    fullPrice,
    halfPrice,
    priceLabel,
    image,
    isVeg,
    isPopular,
    isNew,
    badge,
    isAvailable,
  } = item;

  const { currencySymbol, currencyCode } = RESTAURANT_INFO;
  const dialogRef = useRef<HTMLDivElement>(null);
  const resolvedImage = getFoodImage(name, '', image);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, []);

  useEffect(() => {
    const previousActiveElement = document.activeElement;
    window.requestAnimationFrame(() => dialogRef.current?.focus());

    return () => {
      if (previousActiveElement instanceof HTMLElement) previousActiveElement.focus();
    };
  }, []);

  const hasFullHalfPrice = fullPrice !== undefined || halfPrice !== undefined;
  const hasSinglePrice = price !== undefined;
  const hasPriceLabel = priceLabel !== undefined && priceLabel.trim() !== '';

  const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.style.display = 'none';
    const fallback = event.currentTarget.nextElementSibling;
    if (fallback instanceof HTMLElement) fallback.classList.remove('hidden');
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/78 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-item-title"
      aria-describedby={description ? 'menu-item-description' : undefined}
      onMouseDown={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[1.5rem] border border-white/[0.09] bg-[var(--menu-surface)] shadow-[0_25px_80px_rgba(0,0,0,0.60)] outline-none sm:max-w-xl sm:rounded-[1.5rem] lg:max-w-2xl"
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-px bg-gradient-to-r from-transparent via-brand-accent to-transparent" aria-hidden="true" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close food details"
          className="absolute right-3 top-3 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-black/55 text-zinc-300 backdrop-blur-md transition hover:bg-black/75 hover:text-white active:scale-95 focus:outline-none focus:ring-2 focus:ring-brand-primary"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative h-[235px] w-full shrink-0 overflow-hidden bg-[#181511] sm:h-[300px] md:h-[330px]">
          {resolvedImage ? (
            <img
              src={resolvedImage}
              alt={name}
              decoding="async"
              className={`h-full w-full object-cover ${isAvailable ? '' : 'grayscale'}`}
              onError={handleImageError}
            />
          ) : null}

          <div className={`absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#25211c] via-[#181612] to-[#10100d] ${resolvedImage ? 'hidden' : ''}`} aria-hidden="true">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.035] text-zinc-600">
              <UtensilsCrossed className="h-7 w-7 stroke-[1.3]" />
            </div>
            <span className="mt-3 text-[8px] font-black uppercase tracking-[0.18em] text-zinc-700">Food image</span>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[var(--menu-surface)] via-[var(--menu-surface)]/50 to-transparent" aria-hidden="true" />

          {(isPopular || isNew || badge) && (
            <div className="absolute left-3 top-3 z-20 flex max-w-[calc(100%-4.5rem)] flex-wrap gap-1.5">
              {isPopular && (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-accent px-2.5 py-1 text-[7px] font-black uppercase tracking-wide text-black">
                  <Star className="h-2.5 w-2.5 fill-current" /> Popular
                </span>
              )}
              {isNew && (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary px-2.5 py-1 text-[7px] font-black uppercase tracking-wide text-white">
                  <Sparkles className="h-2.5 w-2.5" /> New
                </span>
              )}
              {badge && (
                <span className="inline-flex max-w-[160px] items-center truncate rounded-full border border-white/[0.12] bg-black/55 px-2.5 py-1 text-[7px] font-black uppercase tracking-wide text-white backdrop-blur-md">
                  {badge}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="px-4 pb-5 pt-4 sm:px-6 sm:pb-6">
            <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[7px] font-black uppercase tracking-[0.10em] ${isVeg ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-red-500/20 bg-red-500/10 text-red-400'}`}>
                {isVeg ? <Leaf className="h-2.5 w-2.5" /> : <span className="h-2 w-2 rounded-full bg-red-500" />}
                {isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
              </span>
              {isAvailable ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/15 bg-emerald-500/[0.06] px-2 py-1 text-[7px] font-black uppercase tracking-[0.10em] text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Available
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/15 bg-red-500/[0.06] px-2 py-1 text-[7px] font-black uppercase tracking-[0.10em] text-red-400">
                  <CircleAlert className="h-2.5 w-2.5" /> Unavailable
                </span>
              )}
            </div>

            <h2 id="menu-item-title" className="max-w-xl text-[1.55rem] font-black leading-[1.12] tracking-[-0.035em] text-white sm:text-[1.8rem]">{name}</h2>

            {description && (
              <p id="menu-item-description" className="mt-2.5 max-w-xl text-[12px] leading-5 text-zinc-400 sm:text-[13px] sm:leading-[21px]">{description}</p>
            )}

            <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-4">
              <div className="min-w-0">
                <p className="text-[7px] font-black uppercase tracking-[0.16em] text-zinc-600">Price{currencyCode ? ` · ${currencyCode}` : ''}</p>
                {hasPriceLabel && <p className="mt-1 text-xl font-black tracking-tight text-white">{priceLabel}</p>}
                {!hasPriceLabel && hasFullHalfPrice && (
                  <div className="mt-1 flex items-center gap-3">
                    {fullPrice !== undefined && <div><span className="text-[7px] font-black uppercase tracking-wide text-zinc-600">Full</span><p className="text-xl font-black tracking-tight text-white">{currencySymbol}{fullPrice}</p></div>}
                    {halfPrice !== undefined && <div><span className="text-[7px] font-black uppercase tracking-wide text-zinc-600">Half</span><p className="text-xl font-black tracking-tight text-white">{currencySymbol}{halfPrice}</p></div>}
                  </div>
                )}
                {!hasPriceLabel && !hasFullHalfPrice && hasSinglePrice && <p className="mt-1 text-xl font-black tracking-tight text-white">{currencySymbol}{price}</p>}
              </div>
              <span className={`shrink-0 rounded-full px-3 py-1.5 text-[7px] font-black uppercase tracking-[0.12em] ${isAvailable ? 'bg-brand-primary/[0.12] text-brand-primary' : 'bg-white/[0.05] text-zinc-600'}`}>
                {isAvailable ? 'Ready to order' : 'Unavailable'}
              </span>
            </div>

            <button type="button" onClick={onClose} className="mt-5 flex h-11 w-full items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.025] text-sm font-semibold text-zinc-300 transition hover:bg-white/[0.06] hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
