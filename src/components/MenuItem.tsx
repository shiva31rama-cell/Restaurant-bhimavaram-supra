import React from 'react';
import { Plus, ShoppingCart, Sparkles, Star } from 'lucide-react';
import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';
import { useCart } from '../context/CartContext';

interface MenuItemProps { item: MenuItemData; categoryName?: string; onClick: (item: MenuItemData) => void; }

export const MenuItem: React.FC<MenuItemProps> = React.memo(({ item, onClick }) => {
  const { currencySymbol } = RESTAURANT_INFO;
  const { lines, addItem } = useCart();
  const quantity = lines.find((line) => line.item.id === item.id)?.quantity ?? 0;

  return (
    <article className={`group min-w-0 self-start overflow-hidden rounded-lg border border-[#eadfd7] bg-white px-1.5 py-2 transition hover:-translate-y-0.5 hover:border-[#d8b3a3] hover:shadow-[0_4px_12px_rgba(81,47,31,.06)] sm:rounded-xl sm:px-3.5 sm:py-3 ${item.isAvailable ? '' : 'opacity-50'}`}>
      <div className="flex w-full min-w-0 items-start gap-x-1.5 sm:items-center sm:gap-x-2.5">
        <button type="button" disabled={!item.isAvailable} onClick={() => onClick(item)} className="flex min-w-0 flex-1 items-start gap-x-1.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#bd3024] focus-visible:ring-offset-1 sm:items-center sm:gap-x-2.5">
          <span className="mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[2px] border-2 sm:mt-0 sm:h-3.5 sm:w-3.5 sm:rounded-[3px]" aria-label={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}><span className={`h-1 w-1 rounded-full sm:h-1.5 sm:w-1.5 ${item.isVeg ? 'bg-emerald-600' : 'bg-[#d13a2b]'}`} /></span>
          <span className="menu-item-name min-w-0 flex-1 pr-0.5 font-display font-bold text-[#35251f]" style={{ overflowWrap: 'normal', wordBreak: 'normal', hyphens: 'none', whiteSpace: 'normal', fontSize: 'clamp(11px, 2.8vw, 13px)', lineHeight: 1.35 }}>
            {item.name}
            {item.isPopular && <span className="hidden items-center gap-0.5 rounded-full bg-[#fff3ed] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#b23822] sm:inline-flex"><Star className="h-2.5 w-2.5 fill-current" /> Popular</span>}
            {!item.isPopular && item.isNew && <span className="hidden items-center gap-0.5 rounded-full bg-[#fff3ed] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#b23822] sm:inline-flex"><Sparkles className="h-2.5 w-2.5" /> New</span>}
            {item.badge && <span className="hidden rounded-full bg-[#f8eee8] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#9b7565] sm:inline">{item.badge}</span>}
          </span>
        </button>
        <div className="flex shrink-0 items-start gap-1">
          {item.priceLabel ? <span className="w-[38px] min-w-[38px] shrink-0 self-start pt-0.5 text-right text-[7px] font-extrabold uppercase leading-3 text-[#bd3024] sm:w-auto sm:min-w-0 sm:text-[10px] sm:leading-4">{item.priceLabel}</span> : item.fullPrice !== undefined || item.halfPrice !== undefined ? <span className="flex w-[42px] min-w-[42px] shrink-0 items-start justify-end gap-0 sm:w-auto sm:min-w-0 sm:gap-0.5">{item.fullPrice !== undefined && <span className="flex min-w-[19px] flex-col items-center leading-none sm:min-w-[30px]"><span className="text-[5.5px] font-bold uppercase tracking-wide text-[#aa897b] sm:text-[7px]">Full</span><span className="mt-0.5 whitespace-nowrap text-[8px] font-extrabold text-[#bd3024] sm:text-[11px]">{currencySymbol}{item.fullPrice}</span></span>}{item.halfPrice !== undefined && <span className="flex min-w-[19px] flex-col items-center leading-none sm:min-w-[30px]"><span className="text-[5.5px] font-bold uppercase tracking-wide text-[#aa897b] sm:text-[7px]">1/2</span><span className="mt-0.5 whitespace-nowrap text-[8px] font-extrabold text-[#bd3024] sm:text-[11px]">{currencySymbol}{item.halfPrice}</span></span>}</span> : <span className="w-[38px] min-w-[38px] shrink-0 whitespace-nowrap pt-0.5 text-right text-[9px] font-extrabold text-[#bd3024] sm:w-auto sm:min-w-0 sm:text-[13px]">{item.price !== undefined ? `${currencySymbol}${item.price}` : '—'}</span>}
          <button type="button" disabled={!item.isAvailable} onClick={() => addItem(item)} className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#fff3ed] text-[#bd3024] transition hover:bg-[#bd3024] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:h-8 sm:w-auto sm:min-w-[62px] sm:px-2" aria-label={`Add ${item.name} to cart`}>{quantity > 0 ? <span className="text-[10px] font-extrabold">+{quantity}</span> : <><Plus className="h-3.5 w-3.5 sm:hidden" /><span className="hidden items-center gap-1 text-[10px] font-extrabold sm:flex"><ShoppingCart className="h-3 w-3" /> Add</span></>}</button>
        </div>
      </div>
    </article>
  );
});
