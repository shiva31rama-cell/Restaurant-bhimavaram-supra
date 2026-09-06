import React from 'react';
import type { MenuCategory } from '../data/menu';
import { getCategoryImage } from '../data/categoryImages';
import { MenuItem } from './MenuItem';

interface MenuSectionProps { category: MenuCategory; onItemClick: (item: MenuCategory['items'][number]) => void; }

export const MenuSection: React.FC<MenuSectionProps> = React.memo(({ category, onItemClick }) => {
  const categoryImage = getCategoryImage(category.name);
  return (
    <section id={category.id} aria-labelledby={`${category.id}-heading`} className="menu-performance-section scroll-mt-[128px] bg-white px-3 py-5 sm:px-5 sm:py-9">
      <div className="mx-auto max-w-5xl">
        <header className="mb-4 flex items-end justify-between gap-3 border-b border-[#eadfd7] pb-3 sm:mb-5">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="h-7 w-1 shrink-0 rounded-full bg-[#bd3024] sm:h-8" />
            <div className="min-w-0">
              <p className="mb-0.5 text-[8px] font-bold uppercase tracking-[.22em] text-[#b38a79] sm:text-[9px]">Suprabhath</p>
              <h2 id={`${category.id}-heading`} className="font-display text-[22px] font-bold leading-tight tracking-tight text-[#bd3024] sm:text-[30px]">{category.name}</h2>
            </div>
          </div>
          <span className="hidden shrink-0 text-[9px] font-semibold uppercase tracking-[.16em] text-[#aa897b] sm:block">Multi Cuisine</span>
        </header>

        <div className="grid gap-3 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:items-start">
          <div className="overflow-hidden rounded-xl border border-[#eadfd7] bg-white shadow-[0_4px_16px_rgba(81,47,31,.05)] lg:sticky lg:top-[140px]">
            <div className="relative aspect-[3/1] overflow-hidden sm:aspect-[16/9] lg:aspect-[4/3]">
              <img src={categoryImage} alt={`${category.name} at Suprabhath`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/40 to-transparent px-3 pb-2 pt-6 sm:px-4 sm:pb-3 sm:pt-8">
                <span className="text-[8px] font-bold uppercase tracking-[.18em] text-white sm:text-[10px]">{category.name}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 sm:gap-2.5">
            {category.items.map((item) => <MenuItem key={item.id} item={item} categoryName={category.name} onClick={onItemClick} />)}
          </div>
        </div>
      </div>
    </section>
  );
});
