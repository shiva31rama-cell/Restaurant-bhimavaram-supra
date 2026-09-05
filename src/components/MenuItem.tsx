import React from 'react';
import { ChevronRight, Sparkles, Star, UtensilsCrossed } from 'lucide-react';

import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';
import { getFoodImage } from '../data/foodImages';

interface MenuItemProps {
  item: MenuItemData;
  categoryName?: string;
  onClick: (item: MenuItemData) => void;
}

export const MenuItem: React.FC<MenuItemProps> = React.memo(({ item, categoryName = '', onClick }) => {
  const { currencySymbol } = RESTAURANT_INFO;
  const image = getFoodImage(item.name, categoryName, item.image);
  const hasFullHalfPrice = item.fullPrice !== undefined || item.halfPrice !== undefined;
  const hasSinglePrice = item.price !== undefined;
  const hasPriceLabel = typeof item.priceLabel === 'string' && item.priceLabel.trim().length > 0;

  const renderPrice = () => {
    if (hasPriceLabel) return <span className="truncate text-xs font-extrabold text-white">{item.priceLabel}</span>;
    if (hasFullHalfPrice) {
      return (
        <div className="flex flex-wrap items-center gap-1 text-[10px] font-bold leading-4 text-white">
          {item.fullPrice !== undefined && <span>Full {currencySymbol}{item.fullPrice}</span>}
          {item.fullPrice !== undefined && item.halfPrice !== undefined && <span className="text-zinc-700">•</span>}
          {item.halfPrice !== undefined && <span>Half {currencySymbol}{item.halfPrice}</span>}
        </div>
      );
    }
    if (hasSinglePrice) return <span className="text-sm font-black tracking-tight text-white">{currencySymbol}{item.price}</span>;
    return <span className="text-[9px] font-semibold text-zinc-600">Price unavailable</span>;
  };

  return (
    <article className={`group relative min-w-0 overflow-hidden rounded-2xl border bg-[var(--menu-card)] transition duration-200 ${item.isAvailable ? 'border-white/[0.075] hover:-translate-y-0.5 hover:border-brand-accent/25' : 'border-white/[0.04] opacity-50'}`}>
      <button
        type="button"
        disabled={!item.isAvailable}
        onClick={() => onClick(item)}
        aria-label={`View details for ${item.name}`}
        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/70"
      >
        <div className="relative aspect-[1.18/1] w-full overflow-hidden bg-[#1b1814]">
          <img
            src={image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            sizes="(max-width: 639px) 46vw, (max-width: 1023px) 31vw, 30vw"
            className={`absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.035] ${item.isAvailable ? '' : 'grayscale'}`}
            onError={(event) => {
              event.currentTarget.style.display = 'none';
              const fallback = event.currentTarget.nextElementSibling;
              if (fallback instanceof HTMLElement) fallback.classList.remove('hidden');
            }}
          />
          <div className="absolute inset-0 hidden items-center justify-center bg-gradient-to-br from-[#29231d] via-[#191713] to-[#11100d]" aria-hidden="true">
            <UtensilsCrossed className="h-7 w-7 text-zinc-700" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 to-transparent" />

          <span
            className={`absolute right-2.5 top-2.5 h-2 w-2 rounded-full border border-black/40 ${item.isAvailable ? item.isVeg ? 'bg-emerald-400' : 'bg-red-400' : 'bg-zinc-600'}`}
            aria-label={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
          />

          {item.isPopular && (
            <span className="absolute left-2.5 top-2 inline-flex items-center gap-1 rounded-full border border-brand-accent/20 bg-black/55 px-2 py-1 text-[7px] font-black uppercase tracking-wide text-brand-accent backdrop-blur-md">
              <Star className="h-2.5 w-2.5 fill-current" /> Popular
            </span>
          )}
          {!item.isPopular && item.isNew && (
            <span className="absolute left-2.5 top-2 inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/55 px-2 py-1 text-[7px] font-black uppercase tracking-wide text-brand-primary backdrop-blur-md">
              <Sparkles className="h-2.5 w-2.5" /> New
            </span>
          )}
        </div>

        <div className="p-3">
          <div className="mb-1.5 flex min-h-[14px] items-center gap-1.5">
            <span className={`flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border ${item.isVeg ? 'border-emerald-500/80' : 'border-red-500/80'}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${item.isVeg ? 'bg-emerald-500' : 'bg-red-500'}`} />
            </span>
            <span className="sr-only">{item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}</span>
            {item.badge && <span className="max-w-[72%] truncate rounded-full bg-brand-primary/[0.09] px-1.5 py-0.5 text-[6px] font-black uppercase tracking-wide text-brand-primary">{item.badge}</span>}
          </div>

          <h3 className="line-clamp-2 min-h-[34px] text-[12px] font-extrabold leading-[17px] tracking-tight text-zinc-100 sm:text-[13px]">{item.name}</h3>
          {item.description && <p className="mt-1 line-clamp-2 min-h-[24px] text-[8px] leading-[12px] text-zinc-500 sm:text-[9px]">{item.description}</p>}

          <div className="mt-3 flex min-h-[28px] items-center justify-between gap-2">
            <div className="min-w-0">{renderPrice()}</div>
            {item.isAvailable ? (
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-brand-primary/20 bg-brand-primary/[0.10] text-brand-primary transition group-hover:bg-brand-primary group-hover:text-white" aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            ) : (
              <span className="rounded-md bg-white/[0.05] px-1.5 py-1 text-[6px] font-black uppercase tracking-wide text-zinc-600">Unavailable</span>
            )}
          </div>
        </div>
      </button>
    </article>
  );
});
