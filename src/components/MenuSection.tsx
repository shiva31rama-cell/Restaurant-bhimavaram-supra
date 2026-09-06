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
  const categoryImage = getCategoryImage(category.name);

  return (
    <section id={category.id} aria-labelledby={`${category.id}-heading`} className="menu-performance-section scroll-mt-[78px] px-3 py-5 sm:px-5 sm:py-7 lg:px-6">
      <div className="mx-auto max-w-5xl">
        <header className="relative mb-2 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="h-24 sm:h-28">
            <img src={categoryImage} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
          <div className="absolute inset-0 flex items-end justify-between p-4 sm:p-5">
            <div className="text-white">
              <div className="mb-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-white/75"><UtensilsCrossed className="h-3.5 w-3.5" /> Menu category</div>
              <div className="flex items-center gap-2.5"><h2 id={`${category.id}-heading`} className="text-xl font-black tracking-tight sm:text-2xl">{category.name}</h2><span className="rounded-full bg-white/15 px-2 py-1 text-[10px] font-bold backdrop-blur">{category.items.length}</span></div>
            </div>
            <ArrowDownRight className="hidden h-5 w-5 text-white/70 sm:block" aria-hidden="true" />
          </div>
        </header>

        <div className="rounded-2xl border border-slate-200 bg-white px-4 sm:px-5">
          {category.items.map((item) => <MenuItem key={item.id} item={item} categoryName={category.name} onClick={onItemClick} />)}
        </div>
      </div>
    </section>
  );
});
