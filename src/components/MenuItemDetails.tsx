import React, { useEffect, useRef } from 'react';
import { CircleAlert, Leaf, Sparkles, Star, X } from 'lucide-react';
import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';

interface Props { item: MenuItemData; onClose: () => void; }

export const MenuItemDetails: React.FC<Props> = ({ item, onClose }) => {
  const { name, description, price, fullPrice, halfPrice, priceLabel, isVeg, isPopular, isNew, badge, isAvailable } = item;
  const { currencySymbol, currencyCode } = RESTAURANT_INFO;
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => dialogRef.current?.focus());
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = oldOverflow;
    };
  }, [onClose]);

  const prices = priceLabel || (fullPrice !== undefined || halfPrice !== undefined
    ? [fullPrice !== undefined ? `Full ${currencySymbol}${fullPrice}` : '', halfPrice !== undefined ? `Half ${currencySymbol}${halfPrice}` : ''].filter(Boolean).join('  ·  ')
    : price !== undefined ? `${currencySymbol}${price}` : 'Price unavailable');

  const handleBackdropPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-900/20 p-0 pointer-events-auto sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-item-title"
      onPointerDown={handleBackdropPointerDown}
    >
      <div ref={dialogRef} tabIndex={-1} className="pointer-events-auto w-full max-w-xl rounded-t-3xl border border-slate-200 bg-white p-5 shadow-2xl outline-none sm:rounded-3xl sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0"><div className="flex flex-wrap gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${isVeg ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-red-200 bg-red-50 text-red-700'}`}>{isVeg ? <Leaf className="h-3 w-3" /> : <span className="h-2 w-2 rounded-full bg-red-600" />}{isVeg ? 'Vegetarian' : 'Non-Vegetarian'}</span>
            {isPopular && <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold"><Star className="h-3 w-3 fill-current" /> Popular</span>}
            {isNew && <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold"><Sparkles className="h-3 w-3" /> New</span>}
            {badge && <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold">{badge}</span>}
          </div><h2 id="menu-item-title" className="mt-3 break-words text-2xl font-black tracking-tight text-slate-950">{name}</h2></div>
          <button type="button" onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-600" aria-label="Close food details"><X className="h-5 w-5" /></button>
        </div>
        {description && <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>}
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-200 pt-4"><div><p className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">Price {currencyCode ? `· ${currencyCode}` : ''}</p><p className="mt-1 text-xl font-black text-slate-950">{prices}</p></div><span className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[10px] font-bold ${isAvailable ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{isAvailable ? 'Available' : <><CircleAlert className="h-3 w-3" /> Unavailable</>}</span></div>
        <button type="button" onClick={onClose} className="mt-5 h-11 w-full rounded-xl bg-slate-900 text-sm font-bold text-white">Close</button>
      </div>
    </div>
  );
};
