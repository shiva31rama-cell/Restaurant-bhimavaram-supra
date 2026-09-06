import React from 'react';
import { ChevronRight, Sparkles, Star } from 'lucide-react';
import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';

interface MenuItemProps {
  item: MenuItemData;
  categoryName?: string;
  onClick: (item: MenuItemData) => void;
}

export const MenuItem: React.FC<MenuItemProps> = React.memo(({ item, onClick }) => {
  const { currencySymbol } = RESTAURANT_INFO;
  const renderPrice = () => {
    if (item.priceLabel) return item.priceLabel;
    if (item.fullPrice !== undefined || item.halfPrice !== undefined) {
      return [
        item.fullPrice !== undefined ? `Full ${currencySymbol}${item.fullPrice}` : null,
        item.halfPrice !== undefined ? `Half ${currencySymbol}${item.halfPrice}` : null,
      ].filter(Boolean).join('  ·  ');
    }
    return item.price !== undefined ? `${currencySymbol}${item.price}` : 'Price unavailable';
  };

  return (
    <article className={`border-b border-slate-200 py-4 ${item.isAvailable ? '' : 'opacity-50'}`}>
      <button type="button" disabled={!item.isAvailable} onClick={() => onClick(item)} className="group flex w-full items-start gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2">
        <span className={`mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-2 ${item.isVeg ? 'border-emerald-600' : 'border-red-600'}`} aria-label={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}>
          <span className={`h-1.5 w-1.5 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-[15px] font-bold leading-5 text-slate-900">{item.name}</span>
            {item.isPopular && <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-700"><Star className="h-2.5 w-2.5 fill-current" /> Popular</span>}
            {!item.isPopular && item.isNew && <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-700"><Sparkles className="h-2.5 w-2.5" /> New</span>}
            {item.badge && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-slate-600">{item.badge}</span>}
          </span>
          {item.description && <span className="mt-1 block max-w-2xl text-xs leading-5 text-slate-500">{item.description}</span>}
          <span className="mt-2 block text-sm font-extrabold text-slate-900">{renderPrice()}</span>
        </span>
        <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-400 transition group-hover:border-slate-900 group-hover:text-slate-900" aria-hidden="true"><ChevronRight className="h-4 w-4" /></span>
      </button>
    </article>
  );
});
