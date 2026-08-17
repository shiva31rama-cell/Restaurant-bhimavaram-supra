import React from 'react';
import { UtensilsCrossed } from 'lucide-react';
import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';

interface MenuItemProps {
  item: MenuItemData;
}

export const MenuItem: React.FC<MenuItemProps> = ({ item }) => {
  const { name, description, price, image, isVeg, badge, isAvailable } = item;
  const { currencySymbol } = RESTAURANT_INFO;

  return (
    <article 
      className={`flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800/80 shadow-xs transition-all duration-200 ${
        isAvailable 
          ? 'hover:shadow-md hover:border-zinc-200 dark:hover:border-zinc-700/80' 
          : 'opacity-60 select-none'
      }`}
    >
      {/* Details Area */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          {/* Veg / Non-Veg Indicator */}
          <span 
            className="w-4 h-4 border-2 flex items-center justify-center rounded-xs shrink-0" 
            style={{ borderColor: isVeg ? '#059669' : '#b91c1c' }}
            title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
            role="img"
            aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
          >
            <span 
              className="w-1.5 h-1.5 rounded-full" 
              style={{ backgroundColor: isVeg ? '#059669' : '#b91c1c' }}
            />
          </span>

          {/* Optional Promo Badge */}
          {badge && (
            <span className="bg-brand-primary-light text-brand-primary text-[10px] font-extrabold px-2 py-0.5 rounded-full tracking-wide uppercase select-none">
              {badge}
            </span>
          )}
        </div>

        {/* Item Title */}
        <h3 className="text-sm md:text-base font-bold text-zinc-900 dark:text-zinc-50 tracking-tight leading-snug">
          {name}
        </h3>

        {/* Item Description */}
        {description && (
          <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 md:line-clamp-3 leading-relaxed">
            {description}
          </p>
        )}

        {/* Price & Availabilty */}
        <div className="mt-3 flex items-center gap-2 flex-wrap">
          <span className="text-base md:text-lg font-black text-zinc-900 dark:text-white">
            {currencySymbol}{price}
          </span>

          {!isAvailable && (
            <span className="text-[10px] font-black bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 px-2 py-0.5 rounded-md uppercase tracking-wider">
              Unavailable
            </span>
          )}
        </div>
      </div>

      {/* Fixed Ratio Image Container (Avoids Layout Shifts) */}
      <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden shrink-0 bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-100 dark:border-zinc-800 flex items-center justify-center shadow-inner">
        {image ? (
          <img 
            src={image} 
            alt={name}
            className={`w-full h-full object-cover transition-transform duration-300 ${
              isAvailable ? 'hover:scale-105' : ''
            }`}
            loading="lazy"
            onError={(e) => {
              // Graceful error fallback
              (e.target as HTMLElement).style.display = 'none';
              const fallback = (e.target as HTMLElement).nextElementSibling;
              if (fallback) fallback.classList.remove('hidden');
            }}
          />
        ) : null}

        {/* Graceful Icon Fallback if image doesn't exist or fails loading */}
        <div 
          className={`flex flex-col items-center justify-center text-zinc-300 dark:text-zinc-600 ${image ? 'hidden absolute inset-0' : ''}`} 
          aria-hidden="true"
        >
          <UtensilsCrossed className="w-8 h-8 stroke-1.5" />
        </div>
      </div>
    </article>
  );
};
