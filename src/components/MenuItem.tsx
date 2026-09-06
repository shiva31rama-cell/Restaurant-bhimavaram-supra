import React from 'react';
import { Sparkles, Star } from 'lucide-react';
import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';

interface MenuItemProps { item: MenuItemData; categoryName?: string; onClick: (item: MenuItemData) => void; }

export const MenuItem: React.FC<MenuItemProps> = React.memo(({ item, onClick }) => {
  const { currencySymbol } = RESTAURANT_INFO;
  const renderPrice = () => {
    if (item.priceLabel) return item.priceLabel;
    if (item.fullPrice !== undefined || item.halfPrice !== undefined) {
      return [item.halfPrice !== undefined ? `Half ${currencySymbol}${item.halfPrice}` : null, item.fullPrice !== undefined ? `Full ${currencySymbol}${item.fullPrice}` : null].filter(Boolean).join(' | ');
    }
    return item.price !== undefined ? `${currencySymbol}${item.price}` : 'Price unavailable';
  };

  return (
    <article className={`rounded-lg border border-[#eee3dc] bg-white px-3.5 py-3 shadow-[0_1px_7px_rgba(81,47,31,.025)] transition hover:border-[#e4c4b5] hover:shadow-[0_4px_14px_rgba(81,47,31,.07)] sm:px-4 ${item.isAvailable ? '' : 'opacity-50'}`}>
      <button type="button" disabled={!item.isAvailable} onClick={() => onClick(item)} className="group flex w-full items-start gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c23a25] focus-visible:ring-offset-2">
        <span className={`mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border-2 ${item.isVeg ? 'border-emerald-600' : 'border-[#d13a2b]'}`} aria-label={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}><span className={`h-1.5 w-1.5 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-[#d13a2b]'}`} /></span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-display text-[15px] font-bold leading-5 text-[#3a2720] sm:text-[16px]">{item.name}</span>
            {item.isPopular && <span className="inline-flex items-center gap-1 rounded-full bg-[#fff0e6] px-2 py-0.5 text-[8px] font-bold uppercase tracking-wide text-[#b23822]"><Star className="h-2.5 w-2.5 fill-current" /> Popular</span>}
            {!item.isPopular && item.isNew && <span className="inline-flex items-center gap-1 rounded-full bg-[#fff0e6] px-2 py-0.5 text-[8px] font-bold uppercase tracking-wide text-[#b23822]"><Sparkles className="h-2.5 w-2.5" /> New</span>}
            {item.badge && <span className="rounded-full bg-[#f8eee8] px-2 py-0.5 text-[8px] font-bold uppercase tracking-wide text-[#9b7565]">{item.badge}</span>}
          </span>
          {item.description && <span className="mt-0.5 block max-w-3xl text-[11px] leading-4 text-[#9a7768]">{item.description}</span>}
        </span>
        <span className="ml-2 max-w-[46%] shrink-0 pt-0.5 text-right text-[11px] font-extrabold leading-4 text-[#b52d20] sm:text-xs">{renderPrice()}</span>
      </button>
    </article>
  );
});
