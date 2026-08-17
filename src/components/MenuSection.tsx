import React from 'react';
import type { MenuCategory } from '../data/menu';
import { MenuItem } from './MenuItem';

interface MenuSectionProps {
  category: MenuCategory;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ category }) => {
  const { name, id, items } = category;

  return (
    <section 
      id={id} 
      // scroll-mt-16 sets scroll margin top to account for the sticky category header
      className="scroll-mt-16 py-6 md:py-8 border-b border-zinc-100 dark:border-zinc-800/80 last:border-b-0 px-4"
    >
      {/* Category Heading */}
      <h2 className="text-lg md:text-xl font-extrabold text-zinc-900 dark:text-zinc-50 uppercase tracking-wider mb-4 flex items-center gap-3 select-none">
        <span>{name}</span>
        <span className="h-[2px] flex-1 bg-zinc-100 dark:bg-zinc-800 rounded-full" aria-hidden="true" />
      </h2>

      {/* Grid listing */}
      {items.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-500 text-xs md:text-sm">
          No items currently available in this category.
        </div>
      )}
    </section>
  );
};
