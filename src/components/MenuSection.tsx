import React from 'react';
import { ArrowDownRight, UtensilsCrossed } from 'lucide-react';

import type { MenuCategory } from '../data/menu';
import { getCategoryImage } from '../data/foodImages';
import { MenuItem } from './MenuItem';

interface MenuSectionProps {
  category: MenuCategory;
  onItemClick: (item: MenuCategory['items'][number]) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = React.memo(({ category, onItemClick }) => {
  const categoryImage = getCategoryImage(category.name, category.items[0]?.image);

  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-heading`}
      className="menu-performance-section scroll-mt-[92px] px-3 py-7 sm:px-4 sm:py-9 md:px-6 md:py-11"
    >
      <div className="mx-auto max-w-6xl">
        <header className="relative mb-4 min-h-[150px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#151515]">
          <img
            src={categoryImage}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0b] via-[#0b0b0b]/80 to-[#0b0b0b]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b]/80 to-transparent" />

          <div className="relative flex min-h-[150px] items-end justify-between gap-4 p-5 sm:p-6">
            <div className="min-w-0">
              <div className="mb-2 flex items-center gap-2 text-brand-primary">
                <UtensilsCrossed className="h-4 w-4" />
                <span className="text-[8px] font-black uppercase tracking-[0.24em]">Menu category</span>
              </div>
              <div className="flex items-center gap-2.5">
                <h2 id={`${category.id}-heading`} className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {category.name}
                </h2>
                <span className="rounded-full border border-white/10 bg-black/35 px-2 py-1 text-[9px] font-black text-zinc-400 backdrop-blur-md">
                  {category.items.length}
                </span>
              </div>
            </div>
            <ArrowDownRight className="mb-1 hidden h-6 w-6 text-white/40 sm:block" aria-hidden="true" />
          </div>
        </header>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:gap-5">
          {category.items.map((item) => (
            <div key={item.id} className="menu-performance-item min-w-0">
              <MenuItem item={item} categoryName={category.name} onClick={onItemClick} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
