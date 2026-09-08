import React, { useState } from 'react';
import { Plus, ShoppingCart, Sparkles, Star, X } from 'lucide-react';
import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';
import { useCart, type CartVariant } from '../context/CartContext';

interface MenuItemProps { item: MenuItemData; categoryName?: string; onClick: (item: MenuItemData) => void; }

export const MenuItem: React.FC<MenuItemProps> = React.memo(({ item, onClick }) => {
  const { currencySymbol } = RESTAURANT_INFO;
  const { lines, addItem } = useCart();
  const [choiceOpen, setChoiceOpen] = useState(false);
  const quantity = lines.filter((line) => line.item.id === item.id).reduce((sum, line) => sum + line.quantity, 0);
  const hasVariants = item.fullPrice !== undefined || item.halfPrice !== undefined;
  const chooseVariant = (variant: CartVariant) => { addItem(item, variant); setChoiceOpen(false); };

  const openDetails = () => { if (item.isAvailable) onClick(item); };
  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openDetails(); }
  };

  return (
    <>
      <article
        className={`group min-w-0 cursor-pointer self-start overflow-hidden rounded-lg border border-[#eadfd7] bg-white px-1.5 py-2 transition hover:-translate-y-0.5 hover:border-[#d8b3a3] hover:shadow-[0_4px_12px_rgba(81,47,31,.06)] sm:rounded-xl sm:px-3.5 sm:py-3 ${item.isAvailable ? '' : 'opacity-50 cursor-not-allowed'}`}
        onClick={openDetails}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={item.isAvailable ? 0 : -1}
        aria-label={`View details for ${item.name}`}
      >
        <div className="flex w-full min-w-0 items-start gap-x-1.5 sm:items-center sm:gap-x-2.5">
          <span className="mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[2px] border-2 sm:mt-0 sm:h-3.5 sm:w-3.5 sm:rounded-[3px]" aria-label={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}><span className={`h-1 w-1 rounded-full sm:h-1.5 sm:w-1.5 ${item.isVeg ? 'bg-emerald-600' : 'bg-[#d13a2b]'}`} /></span>
          <span className="menu-item-name min-w-0 flex-1 pr-0.5 font-display font-bold text-[#35251f]" style={{ overflowWrap: 'normal', wordBreak: 'normal', hyphens: 'none', whiteSpace: 'normal', fontSize: 'clamp(11px, 2.8vw, 13px)', lineHeight: 1.35 }}>{item.name}{item.isPopular && <span className="hidden items-center gap-0.5 rounded-full bg-[#fff3ed] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#b23822] sm:inline-flex"><Star className="h-2.5 w-2.5 fill-current" /> Popular</span>}{!item.isPopular && item.isNew && <span className="hidden items-center gap-0.5 rounded-full bg-[#fff3ed] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#b23822] sm:inline-flex"><Sparkles className="h-2.5 w-2.5" /> New</span>}{item.badge && <span className="hidden rounded-full bg-[#f8eee8] px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#9b7565] sm:inline">{item.badge}</span>}</span>

          <div className="flex shrink-0 items-center gap-1" onClick={(event) => event.stopPropagation()}>
            {item.priceLabel ? (
              <span className="w-[38px] min-w-[38px] shrink-0 self-start pt-0.5 text-right text-[7px] font-extrabold uppercase leading-3 text-[#bd3024] sm:w-auto sm:min-w-0 sm:text-[10px] sm:leading-4">{item.priceLabel}</span>
            ) : hasVariants ? (
              <span className="hidden shrink-0 whitespace-nowrap text-[8px] font-bold text-[#8c6d5f] sm:inline">Choose size</span>
            ) : (
              <span className="w-[38px] min-w-[38px] shrink-0 whitespace-nowrap pt-0.5 text-right text-[9px] font-extrabold text-[#bd3024] sm:w-auto sm:min-w-0 sm:text-[13px]">{item.price !== undefined ? `${currencySymbol}${item.price}` : '—'}</span>
            )}
            <button type="button" disabled={!item.isAvailable || (!hasVariants && item.price === undefined)} onClick={() => hasVariants ? setChoiceOpen(true) : addItem(item)} className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#fff3ed] text-[#bd3024] transition hover:bg-[#bd3024] hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:h-8 sm:w-auto sm:min-w-[62px] sm:px-2" aria-label={hasVariants ? `Choose size for ${item.name}` : `Add ${item.name} to cart`}>
              {quantity > 0 ? <span className="text-[10px] font-extrabold">+{quantity}</span> : <><Plus className="h-3.5 w-3.5 sm:hidden" /><span className="hidden items-center gap-1 text-[10px] font-extrabold sm:flex"><ShoppingCart className="h-3 w-3" /> Add</span></>}
            </button>
          </div>
        </div>
      </article>

      {choiceOpen && (
        <div className="fixed inset-0 z-[130] grid place-items-center bg-[#3a170d]/45 px-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`Choose size for ${item.name}`} onMouseDown={(e) => { if (e.currentTarget === e.target) setChoiceOpen(false); }}>
          <div className="w-full max-w-sm rounded-2xl bg-white p-4 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#bd3024]">Choose option</p>
                <h3 className="mt-1 break-words font-display text-lg font-bold text-[#35251f]">{item.name}</h3>
                <p className="mt-1 text-xs text-[#8c6d5f]">Choose Full or 1/2 before adding to your cart.</p>
              </div>
              <button type="button" onClick={() => setChoiceOpen(false)} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#fff7f2] text-[#6e5043]" aria-label="Close"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {item.fullPrice !== undefined && <button type="button" onClick={() => chooseVariant('full')} className="rounded-xl border-2 border-[#eadfd7] bg-[#fffaf7] p-3 text-left transition hover:border-[#bd3024]"><span className="block text-xs font-bold text-[#8c6d5f]">Full</span><span className="mt-1 block text-lg font-extrabold text-[#bd3024]">{currencySymbol}{item.fullPrice}</span><span className="mt-1 block text-[10px] text-[#8c6d5f]">Add Full to cart</span></button>}
              {item.halfPrice !== undefined && <button type="button" onClick={() => chooseVariant('half')} className="rounded-xl border-2 border-[#eadfd7] bg-[#fffaf7] p-3 text-left transition hover:border-[#bd3024]"><span className="block text-xs font-bold text-[#8c6d5f]">1/2</span><span className="mt-1 block text-lg font-extrabold text-[#bd3024]">{currencySymbol}{item.halfPrice}</span><span className="mt-1 block text-[10px] text-[#8c6d5f]">Add 1/2 to cart</span></button>}
            </div>
          </div>
        </div>
      )}
    </>
  );
});
