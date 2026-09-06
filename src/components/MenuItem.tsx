import React from 'react';
import { Sparkles, Star } from 'lucide-react';
import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';

interface MenuItemProps { item: MenuItemData; categoryName?: string; onClick: (item: MenuItemData) => void; }

export const MenuItem: React.FC<MenuItemProps> = React.memo(({ item, onClick }) => {
  const { currencySymbol } = RESTAURANT_INFO;

  return (
    <article className={`group min-w-0 overflow-hidden rounded-lg border border-[#eadfd7] bg-white px-2.5 py-2.5 transition hover:-translate-y-0.5 hover:border-[#d8b3a3] hover:shadow-[0_4px_12px_rgba(81,47,31,.06)] sm:rounded-xl sm:px-3.5 sm:py-3 ${item.isAvailable ? '' : 'opacity-50'}`}>
      <button
        type="button"
        disabled={!item.isAvailable}
        onClick={() => onClick(item)}
        className="flex w-full min-w-0 flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#bd3024] focus-visible:ring-offset-1 sm:grid sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-2.5"
      >
        {/* Mobile: keep the name in its own full-width row so pricing can never collide with it. */}
        <span className="flex min-w-0 items-start gap-2 sm:contents">
          <span className={`mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[2px] border-2 sm:mt-0 sm:h-3.5 sm:w-3.5 sm:rounded-[3px] ${item.isVeg ? 'border-emerald-600' : 'border-[#d13a2b]'}`} aria-label={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}>
            <span className={`h-1 w-1 rounded-full sm:h-1.5 sm:w-1.5 ${item.isVeg ? 'bg-emerald-600' : 'bg-[#d13a2b]'}`} />
          </span>

          <span className="min-w-0 flex-1 overflow-hidden sm:min-w-0 sm:col-start-2">
            <span className="block min-w-0">
              <span className="font-display block min-w-0 break-words text-[11px] font-bold leading-[1.15rem] text-[#35251f] [overflow-wrap:anywhere] sm:text-[14px] sm:leading-5">
                {item.name}
              </span>
              {item.isPopular && <span className="hidden items-center gap-0.5 rounded-full bg-[#fff3ed] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#b23822] sm:inline-flex"><Star className="h-2.5 w-2.5 fill-current" /> Popular</span>}
              {!item.isPopular && item.isNew && <span className="hidden items-center gap-0.5 rounded-full bg-[#fff3ed] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#b23822] sm:inline-flex"><Sparkles className="h-2.5 w-2.5" /> New</span>}
              {item.badge && <span className="hidden rounded-full bg-[#f8eee8] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#9b7565] sm:inline">{item.badge}</span>}
            </span>
          </span>
        </span>

        {/* Mobile: pricing is a separate row. Desktop keeps the original right-hand price column. */}
        {item.priceLabel ? (
          <span className="mt-2 flex w-full min-w-0 items-center justify-end border-t border-[#f1e7e1] pt-1.5 text-right text-[8px] font-extrabold uppercase leading-3 text-[#bd3024] sm:mt-0 sm:w-auto sm:min-w-0 sm:border-0 sm:pt-0 sm:self-center sm:text-[10px] sm:leading-4">
            {item.priceLabel}
          </span>
        ) : item.fullPrice !== undefined || item.halfPrice !== undefined ? (
          <span className="mt-2 flex w-full min-w-0 items-end justify-end gap-3 border-t border-[#f1e7e1] pt-1.5 sm:mt-0 sm:w-auto sm:min-w-0 sm:gap-0 sm:border-0 sm:pt-0 sm:self-center">
            {item.fullPrice !== undefined && (
              <span className="flex min-w-[30px] flex-col items-center leading-none">
                <span className="text-[6px] font-bold uppercase tracking-wide text-[#aa897b] sm:text-[7px]">Full</span>
                <span className="mt-0.5 whitespace-nowrap text-[10px] font-extrabold text-[#bd3024] sm:text-[11px]">{currencySymbol}{item.fullPrice}</span>
              </span>
            )}
            {item.halfPrice !== undefined && (
              <span className="flex min-w-[30px] flex-col items-center leading-none">
                <span className="text-[6px] font-bold uppercase tracking-wide text-[#aa897b] sm:text-[7px]">1/2</span>
                <span className="mt-0.5 whitespace-nowrap text-[10px] font-extrabold text-[#bd3024] sm:text-[11px]">{currencySymbol}{item.halfPrice}</span>
              </span>
            )}
          </span>
        ) : (
          <span className="mt-2 flex w-full min-w-0 justify-end border-t border-[#f1e7e1] pt-1.5 text-[10px] font-extrabold text-[#bd3024] whitespace-nowrap sm:mt-0 sm:w-auto sm:min-w-0 sm:border-0 sm:pt-0 sm:self-center sm:text-[13px]">
            {item.price !== undefined ? `${currencySymbol}${item.price}` : '—'}
          </span>
        )}
      </button>
    </article>
  );
});
