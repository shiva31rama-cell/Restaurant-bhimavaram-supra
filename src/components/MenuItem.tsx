import React, { useState } from 'react';
import { Plus, Sparkles, Star, X } from 'lucide-react';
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

  const price = item.priceLabel
    ? item.priceLabel
    : hasVariants
      ? `${item.fullPrice !== undefined ? `${currencySymbol}${item.fullPrice}` : ''}${item.fullPrice !== undefined && item.halfPrice !== undefined ? ' / ' : ''}${item.halfPrice !== undefined ? `${currencySymbol}${item.halfPrice}` : ''}`
      : item.price !== undefined ? `${currencySymbol}${item.price}` : '—';

  const openDetails = () => { if (item.isAvailable) onClick(item); };
  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openDetails(); }
  };

  return (
    <>
      <article
        className={`pdf-menu-item cursor-pointer ${item.isAvailable ? '' : 'opacity-50 cursor-not-allowed'}`}
        onClick={openDetails}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={item.isAvailable ? 0 : -1}
        aria-label={`View details for ${item.name}`}
      >
        <div className="pdf-menu-item-main">
          <span className={`pdf-veg ${item.isVeg ? 'pdf-veg--yes' : 'pdf-veg--no'}`} aria-hidden="true"><span /></span>
          <span className="pdf-menu-item-name">{item.name}</span>
          {item.isPopular && <Star className="pdf-menu-badge" aria-label="Popular" />}
          {!item.isPopular && item.isNew && <Sparkles className="pdf-menu-badge" aria-label="New" />}
        </div>
        <span className="pdf-menu-price">{price}</span>
        <button type="button" disabled={!item.isAvailable || (!hasVariants && item.price === undefined && !item.priceLabel)} onClick={(event) => { event.stopPropagation(); if (hasVariants) setChoiceOpen(true); else addItem(item); }} className="pdf-add-button" aria-label={hasVariants ? `Choose size for ${item.name}` : `Add ${item.name} to cart`} title={hasVariants ? 'Choose size' : 'Add to cart'}>
          {quantity > 0 ? <span className="pdf-add-count">{quantity}</span> : <Plus className="h-3 w-3" />}
        </button>
      </article>

      {choiceOpen && (
        <div className="fixed inset-0 z-[130] grid place-items-center bg-[#21130f]/60 px-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`Choose size for ${item.name}`} onMouseDown={(e) => { if (e.currentTarget === e.target) setChoiceOpen(false); }}>
          <div className="w-full max-w-sm rounded-2xl bg-[#fffaf5] p-4 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#b83a25]">Choose option</p><h3 className="mt-1 break-words font-display text-lg font-bold text-[#35251f]">{item.name}</h3><p className="mt-1 text-xs text-[#8c6d5f]">Choose Full or 1/2 before adding to your cart.</p></div>
              <button type="button" onClick={() => setChoiceOpen(false)} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f5e5d8] text-[#6e5043]" aria-label="Close"><X className="h-4 w-4" /></button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {item.fullPrice !== undefined && <button type="button" onClick={() => chooseVariant('full')} className="rounded-xl border-2 border-[#e2c9b8] bg-white p-3 text-left transition hover:border-[#bd3024]"><span className="block text-xs font-bold text-[#8c6d5f]">Full</span><span className="mt-1 block text-lg font-extrabold text-[#bd3024]">{currencySymbol}{item.fullPrice}</span></button>}
              {item.halfPrice !== undefined && <button type="button" onClick={() => chooseVariant('half')} className="rounded-xl border-2 border-[#e2c9b8] bg-white p-3 text-left transition hover:border-[#bd3024]"><span className="block text-xs font-bold text-[#8c6d5f]">1/2</span><span className="mt-1 block text-lg font-extrabold text-[#bd3024]">{currencySymbol}{item.halfPrice}</span></button>}
            </div>
          </div>
        </div>
      )}
    </>
  );
});
