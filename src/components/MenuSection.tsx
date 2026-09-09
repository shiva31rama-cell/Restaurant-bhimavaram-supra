import React from 'react';
import type { MenuCategory } from '../data/menu';
import { getCategoryImage } from '../data/categoryImages';
import { MenuItem } from './MenuItem';

interface MenuSectionProps {
  category: MenuCategory;
  onItemClick: (item: MenuCategory['items'][number]) => void;
}

const getTone = (name: string) => {
  const key = name.toLowerCase();
  if (key.includes('salad')) return 'green';
  if (key.includes('soup')) return 'forest';
  if (key.includes('starter') || key.includes('tandoori')) return 'terracotta';
  if (key.includes('noodle')) return 'deep-red';
  if (key.includes('rice') || key.includes('biryani')) return 'saffron';
  if (key.includes('bread')) return 'clay';
  if (key.includes('dessert') || key.includes('ice cream')) return 'plum';
  if (key.includes('drink') || key.includes('mocktail')) return 'teal';
  return 'wine';
};

export const MenuSection: React.FC<MenuSectionProps> = React.memo(({ category, onItemClick }) => {
  const categoryImage = getCategoryImage(category.name);
  const tone = getTone(category.name);

  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-heading`}
      className={`pdf-menu-section pdf-menu-section--${tone} scroll-mt-[112px]`}
    >
      <div
        className="pdf-menu-section-bg !inset-0 !transform-none !filter-none !opacity-[0.08]"
        aria-hidden="true"
        style={{ backgroundImage: `url(${categoryImage})` }}
      />
      <div className="pdf-menu-section-overlay" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-7">
        <header className="pdf-menu-section-header">
          <div>
            <p className="pdf-menu-brand">Suprabhath</p>
            <h2 id={`${category.id}-heading`} className="pdf-menu-title">
              {category.name}
            </h2>
          </div>
          <span className="pdf-menu-restaurant-mark">MULTI CUISINE</span>
        </header>

        <div className="pdf-menu-content">
          <div className="pdf-menu-image-wrap">
            <img
              src={categoryImage}
              alt={`${category.name} at Suprabhath`}
              loading="lazy"
              decoding="async"
              width="600"
              height="600"
              onError={(event) => {
                const image = event.currentTarget;
                image.onerror = null;
                image.src = '/suprabhath-logo.png';
              }}
              className="pdf-menu-category-image"
            />
          </div>
          <div className="pdf-menu-items">
            {category.items.map((item) => (
              <MenuItem key={item.id} item={item} categoryName={category.name} onClick={onItemClick} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});
