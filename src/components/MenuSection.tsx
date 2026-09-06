import React from 'react';
import type { MenuCategory } from '../data/menu';
import { getCategoryImage } from '../data/categoryImages';
import { MenuItem } from './MenuItem';

interface MenuSectionProps { category: MenuCategory; onItemClick: (item: MenuCategory['items'][number]) => void; }

export const MenuSection: React.FC<MenuSectionProps> = React.memo(({ category, onItemClick }) => {
  const categoryImage = getCategoryImage(category.name);
  return (
    <section id={category.id} aria-labelledby={`${category.id}-heading`} className="menu-performance-section scroll-mt-[112px] bg-white px-2 py-2 sm:px-4 sm:py-6">
      <div className="mx-auto max-w-5xl">
        <header className="mb-2 flex items-center justify-between gap-2 border-b border-[#eadfd7] pb-1.5 sm:mb-4 sm:pb-3">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <span className="h-5 w-1 shrink-0 rounded-full bg-[#bd3024] sm:h-8" />
            <div className="min-w-0">
              <p className="mb-0 text-[6px] font-bold uppercase tracking-[.2em] text-[#b38a79] sm:text-[9px]">Suprabhath</p>
              <h2 id={`${category.id}-heading`} className="font-display truncate text-[17px] font-bold leading-tight tracking-tight text-[#bd3024] sm:text-[30px]">{category.name}</h2>
            </div>
          </div>
          <span className="hidden shrink-0 text-[9px] font-semibold uppercase tracking-[.16em] text-[#aa897b] sm:block">Multi Cuisine</span>
        </header>

        {/* Mobile: keep the category image independent so it never steals width from the 2-column item grid. */}
        <div className="mb-2 flex justify-center sm:hidden">
          <div className="h-[150px] w-[108px] overflow-hidden rounded-lg border border-[#eadfd7] bg-white shadow-[0_3px_10px_rgba(81,47,31,.045)]">
            <div className="relative h-full w-full overflow-hidden">
              <img src={categoryImage} alt={`${category.name} at Suprabhath`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-1 pb-1 pt-4">
                <span className="block truncate text-[6px] font-bold uppercase tracking-[.12em] text-white">{category.name}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop/tablet keeps the original side image layout. Mobile item cards remain untouched and full-width. */}
        <div className="hidden sm:grid sm:grid-cols-[clamp(120px,36vw,150px)_minmax(0,1fr)] sm:items-start sm:gap-4 lg:grid-cols-[150px_minmax(0,1fr)]">
          <div className="overflow-hidden rounded-xl border border-[#eadfd7] bg-white shadow-[0_3px_10px_rgba(81,47,31,.045)] lg:sticky lg:top-[118px]">
            <div className="relative aspect-[3/4] overflow-hidden lg:aspect-[3/4]">
              <img src={categoryImage} alt={`${category.name} at Suprabhath`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-3 pb-2 pt-5">
                <span className="block truncate text-[9px] font-bold uppercase tracking-[.16em] text-white">{category.name}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-3">
            {category.items.map((item) => <MenuItem key={item.id} item={item} categoryName={category.name} onClick={onItemClick} />)}
          </div>
        </div>

        {/* Mobile: this is the existing two-column item grid; do not alter its card dimensions. */}
        <div className="grid grid-cols-2 gap-1 sm:hidden">
          {category.items.map((item) => <MenuItem key={item.id} item={item} categoryName={category.name} onClick={onItemClick} />)}
        </div>
      </div>
    </section>
  );
});
