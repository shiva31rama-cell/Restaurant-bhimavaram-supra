import React from 'react';
import type { MenuCategory } from '../data/menu';
import { getCategoryImage } from '../data/categoryImages';
import { MenuItem } from './MenuItem';

interface MenuSectionProps { category: MenuCategory; onItemClick: (item: MenuCategory['items'][number]) => void; }

export const MenuSection: React.FC<MenuSectionProps> = React.memo(({ category, onItemClick }) => {
  const categoryImage = getCategoryImage(category.name);
  return (
    <section id={category.id} aria-labelledby={`${category.id}-heading`} className="menu-performance-section scroll-mt-[150px] px-4 py-7 sm:px-5 sm:py-9">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-7 w-1 rounded-full bg-[#c93623]" />
          <h2 id={`${category.id}-heading`} className="font-display text-[26px] font-bold tracking-tight text-[#c84a28] sm:text-[30px]">{category.name}</h2>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#dfd0c8] bg-white shadow-[0_4px_18px_rgba(85,48,31,.08)]">
          <div className="h-40 sm:h-52 md:h-60">
            <img src={categoryImage} alt={`${category.name} at Suprabhath`} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          {category.items.map((item) => <MenuItem key={item.id} item={item} categoryName={category.name} onClick={onItemClick} />)}
        </div>
      </div>
    </section>
  );
});
