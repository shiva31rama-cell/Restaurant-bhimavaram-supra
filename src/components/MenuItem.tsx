import React from 'react';
import { Sparkles, Star } from 'lucide-react';
import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';

interface MenuItemProps { item: MenuItemData; categoryName?: string; onClick: (item: MenuItemData) => void; }

export const MenuItem: React.FC<MenuItemProps> = React.memo(({ item, onClick }) => {
  const { currencySymbol } = RESTAURANT_INFO;

  return (
    <article className={`group min-w-0 rounded-lg border border-[#eadfd7] bg-white px-2.5 py-2.5 transition hover:-translate-y-0.5 hover:border-[#d8b3a3] hover:shadow-[0_4px_12px_rgba(81,47,31,.06)] sm:rounded-xl sm:px-3.5 sm:py-3 ${item.isAvailable ? '' : 'opacity-50'}`}>
      <button
        type="button"
        disabled={!item.isAvailable}
        onClick={() => onClick(item)}
        className="flex w-full min-w-0 items-start gap-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#bd3024] focus-visible:ring-offset-1 sm:grid sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-2.5"
      >
        <span className={`mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[2px] border-2 sm:mt-0 sm:h-3.5 sm:w-3.5 sm:rounded-[3px] ${item.isVeg ? 'border-emerald-600' : 'border-[#d13a2b]'}`} aria-label={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}>
          <span className={`h-1 w-1 rounded-full sm:h-1.5 sm:w-1.5 ${item.isVeg ? 'bg-emerald-600' : 'bg-[#d13a2b]'}`} />
        </span>

        <span className="min-w-0 flex-1 overflow-hidden">
          <span className="block min-w-0">
            <span className="font-display block min-w-0 break-words text-[11px] font-bold leading-[1.15rem] text-[#35251f] [overflow-wrap:anywhere] sm:text-[14px] sm:leading-5">
              {item.name}
            </span>
            {item.isPopular && <span className="hidden items-center gap-0.5 rounded-full bg-[#fff3ed] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#b23822] sm:inline-flex"><Star className="h-2.5 w-2.5 fill-current" /> Popular</span>}
            {!item.isPopular && item.isNew && <span className="hidden items-center gap-0.5 rounded-full bg-[#fff3ed] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#b23822] sm:inline-flex"><Sparkles className="h-2.5 w-2.5" /> New</span>}
            {item.badge && <span className="hidden rounded-full bg-[#f8eee8] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#9b7565] sm:inline">{item.badge}</span>}
          </span>
        </span>

        {item.priceLabel ? (
          <span className="flex w-[54px] min-w-[54px] shrink-0 items-center justify-center self-stretch text-center text-[7px] font-extrabold uppercase leading-[0.7rem] text-[#bd3024] sm:ml-2 sm:w-auto sm:min-w-0 sm:self-center sm:text-[10px] sm:leading-4">
            {item.priceLabel}
          </span>
        ) : item.fullPrice !== undefined || item.halfPrice !== undefined ? (
          <span className="flex w-[54px] min-w-[54px] shrink-0 flex-col items-end justify-center gap-0.5 self-stretch leading-none sm:ml-2 sm:w-auto sm:min-w-0 sm:items-end sm:self-center sm:gap-0">
            {item.fullPrice !== undefined && (
              <span className="flex items-baseline gap-1 whitespace-nowrap">
                <span className="text-[5.5px] font-bold uppercase tracking-wide text-[#aa897b] sm:text-[7px]">Full</span>
                <span className="text-[9px] font-extrabold text-[#bd3024] sm:text-[11px]">{currencySymbol}{item.fullPrice}</span>
              </span>
            )}
            {item.halfPrice !== undefined && (
              <span className="flex items-baseline gap-1 whitespace-nowrap">
                <span className="text-[5.5px] font-bold uppercase tracking-wide text-[#aa897b] sm:text-[7px]">1/2</span>
                <span className="text-[9px] font-extrabold text-[#bd3024] sm:text-[11px]">{currencySymbol}{item.halfPrice}</span>
              </span>
            )}
          </span>
        ) : (
          <span className="w-[54px] min-w-[54px] shrink-0 self-center text-right text-[10px] font-extrabold text-[#bd3024] whitespace-nowrap sm:ml-2 sm:w-auto sm:min-w-0 sm:text-[13px]">
            {item.price !== undefined ? `${currencySymbol}${item.price}` : '—'}
          </span>
        )}
      </button>
    </article>
  );
});
