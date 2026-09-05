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
      className="menu-performance-section scroll-mt-[92px] px-3 py-6 sm:px-4 sm:py-8 md:px-6 md:py-10"
    >
      <div className="mx-auto max-w-6xl">
        <header className="relative mb-4 min-h-[142px] overflow-hidden rounded-[1.4rem] border border-brand-accent/10 bg-[var(--menu-surface)] shadow-[0_14px_45px_rgba(0,0,0,0.18)] sm:min-h-[150px]">
          <img
            src={categoryImage}
            alt=""
            loading="lazy"
            decoding="async"
            sizes="(max-width: 639px) 94vw, 1152px"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090806] via-[#090806]/82 to-[#090806]/28" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090806]/85 via-transparent to-transparent" />
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/45 to-transparent" aria-hidden="true" />

          <div className="relative flex min-h-[142px] items-end justify-between gap-4 p-5 sm:min-h-[150px] sm:p-6">
            <div className="min-w-0">
              <div className="mb-2 flex items-center gap-2 text-brand-accent">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                <span className="text-[8px] font-black uppercase tracking-[0.24em]">Menu category</span>
              </div>
              <div className="flex items-center gap-2.5">
                <h2 id={`${category.id}-heading`} className="text-[1.35rem] font-black tracking-[-0.025em] text-white sm:text-2xl md:text-3xl">
                  {category.name}
                </h2>
                <span className="rounded-full border border-brand-accent/15 bg-black/35 px-2 py-1 text-[9px] font-black text-zinc-400 backdrop-blur-md">
                  {category.items.length}
                </span>
              </div>
            </div>
            <ArrowDownRight className="mb-1 hidden h-5 w-5 text-brand-accent/45 sm:block" aria-hidden="true" />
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
