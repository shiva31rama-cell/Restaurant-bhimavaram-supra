import React from 'react';
import { Sparkles, Star } from 'lucide-react';
import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';

interface MenuItemProps { item: MenuItemData; categoryName?: string; onClick: (item: MenuItemData) => void; }

export const MenuItem: React.FC<MenuItemProps> = React.memo(({ item, onClick }) => {
  const { currencySymbol } = RESTAURANT_INFO;

  return (
    <article className={`group rounded-xl border border-[#eadfd7] bg-white px-3.5 py-3 transition hover:-translate-y-0.5 hover:border-[#d8b3a3] hover:shadow-[0_6px_18px_rgba(81,47,31,.07)] sm:px-4 ${item.isAvailable ? '' : 'opacity-50'}`}>
      <button type="button" disabled={!item.isAvailable} onClick={() => onClick(item)} className="flex w-full items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#bd3024] focus-visible:ring-offset-2">
        <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border-2 ${item.isVeg ? 'border-emerald-600' : 'border-[#d13a2b]'}`} aria-label={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}><span className={`h-1.5 w-1.5 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-[#d13a2b]'}`} /></span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-1.5">
            <span className="font-display text-[14px] font-bold leading-5 text-[#35251f] sm:text-[15px]">{item.name}</span>
            {item.isPopular && <span className="inline-flex items-center gap-1 rounded-full bg-[#fff3ed] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#b23822]"><Star className="h-2.5 w-2.5 fill-current" /> Popular</span>}
            {!item.isPopular && item.isNew && <span className="inline-flex items-center gap-1 rounded-full bg-[#fff3ed] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#b23822]"><Sparkles className="h-2.5 w-2.5" /> New</span>}
            {item.badge && <span className="rounded-full bg-[#f8eee8] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#9b7565]">{item.badge}</span>}
          </span>
        </span>

        {item.priceLabel ? (
          <span className="ml-2 max-w-[45%] shrink-0 text-right text-[9px] font-extrabold uppercase leading-4 text-[#bd3024] sm:text-[10px]">{item.priceLabel}</span>
        ) : item.fullPrice !== undefined || item.halfPrice !== undefined ? (
          <span className="ml-2 grid shrink-0 grid-cols-2 gap-x-3 text-right leading-tight">
            <span className="text-[7px] font-bold uppercase tracking-wide text-[#aa897b]">Full</span>
            <span className="text-[7px] font-bold uppercase tracking-wide text-[#aa897b]">1/2</span>
            <span className="text-[11px] font-extrabold text-[#bd3024]">{item.fullPrice !== undefined ? `${currencySymbol}${item.fullPrice}` : '—'}</span>
            <span className="text-[11px] font-extrabold text-[#bd3024]">{item.halfPrice !== undefined ? `${currencySymbol}${item.halfPrice}` : '—'}</span>
          </span>
        ) : (
          <span className="ml-2 shrink-0 text-[12px] font-extrabold text-[#bd3024] sm:text-[13px]">{item.price !== undefined ? `${currencySymbol}${item.price}` : '—'}</span>
        )}
      </button>
    </article>
  );
});
