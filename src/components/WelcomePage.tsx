import React, { useMemo } from 'react';
import { ArrowRight, MapPin, Phone, Sparkles } from 'lucide-react';
import type { MenuCategory } from '../data/menu';
import type { RestaurantConfig } from '../config/restaurant';
import { getCategoryImage } from '../data/categoryImages';

interface Props {
  restaurant: RestaurantConfig;
  categories: MenuCategory[];
  onViewMenu: () => void;
  onCategoryClick: (category: MenuCategory) => void;
}

export const WelcomePage: React.FC<Props> = ({ restaurant, categories, onViewMenu, onCategoryClick }) => {
  const visibleCategories = useMemo(() => categories.slice(0, 6), [categories]);

  return (
    <main className="min-h-[calc(100vh-66px)] bg-[var(--menu-bg)] pb-8 md:min-h-[calc(100vh-59px)]">
      <section className="border-b border-[#eadfd7] bg-[linear-gradient(180deg,#fffaf7_0%,#ffffff_100%)]">
        <div className="mx-auto max-w-5xl px-4 pb-6 pt-8 text-center sm:px-5 sm:pb-10 sm:pt-12">
          <div className="mx-auto grid h-24 w-24 place-items-center overflow-hidden rounded-full border-4 border-white bg-white shadow-[0_8px_30px_rgba(80,35,20,.14)] sm:h-28 sm:w-28">
            <img src={restaurant.logo} alt={`${restaurant.name} logo`} className="h-full w-full object-cover" width="112" height="112" decoding="async" />
          </div>
          <p className="mt-4 text-[9px] font-bold uppercase tracking-[.24em] text-[var(--color-primary)] sm:text-[10px]">Welcome to</p>
          <h1 className="font-display mt-1 text-[32px] font-bold leading-tight tracking-tight text-[#3b2922] sm:text-[48px]">{restaurant.name}</h1>
          <p className="mt-1 text-sm font-semibold text-[#76584c] sm:text-base">{restaurant.tagline}</p>
          <p className="mx-auto mt-2 max-w-xl text-[11px] leading-5 text-[#94776b] sm:text-sm">{restaurant.description}</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-3 py-5 sm:px-5 sm:py-7">
        <div className="mb-3 flex items-end justify-between gap-3 px-1">
          <div>
            <div className="flex items-center gap-1.5 text-[var(--color-primary)]"><Sparkles className="h-4 w-4" /><span className="text-[9px] font-bold uppercase tracking-[.18em]">Restaurant Specials</span></div>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#3b2922] sm:text-3xl">Chef's highlights</h2>
          </div>
          <button type="button" onClick={onViewMenu} className="hidden shrink-0 items-center gap-1 text-xs font-bold text-[var(--color-primary)] sm:flex">View full menu <ArrowRight className="h-3.5 w-3.5" /></button>
        </div>

        {visibleCategories.length > 0 ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
            {visibleCategories.map((category) => {
              const image = getCategoryImage(category.name);
              return (
                <button key={category.id} type="button" onClick={() => onCategoryClick(category)} className="group overflow-hidden rounded-xl border border-[#eadfd7] bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="aspect-[4/3] overflow-hidden bg-[#fff7f2]">
                    <img src={image} alt={`${category.name} category at ${restaurant.name}`} loading="lazy" decoding="async" width="640" height="480" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-2.5 sm:p-3.5">
                    <div className="min-w-0"><h3 className="truncate text-[11px] font-extrabold leading-4 text-[#3b2922] sm:text-sm">{category.name}</h3><p className="mt-0.5 text-[8px] text-[#987b6e] sm:text-[10px]">Explore dishes</p></div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" />
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#e5d5cc] bg-white px-4 py-8 text-center text-sm text-[#927568]">Restaurant highlights will appear here soon.</div>
        )}

        <button type="button" onClick={onViewMenu} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[var(--color-primary-hover)] sm:mx-auto sm:max-w-xs">View Full Menu <ArrowRight className="h-4 w-4" /></button>
      </section>

      <section className="mx-auto grid max-w-5xl grid-cols-1 gap-2 px-3 sm:grid-cols-2 sm:px-5">
        {restaurant.googleMapsUrl && <a href={restaurant.googleMapsUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-[#eadfd7] bg-white p-3.5 text-left shadow-sm"><MapPin className="h-5 w-5 shrink-0 text-[var(--color-primary)]" /><span><span className="block text-[9px] font-bold uppercase tracking-[.14em] text-[#a38477]">Visit us</span><span className="mt-0.5 block text-xs font-semibold leading-5 text-[#4c362d]">{restaurant.address}</span></span></a>}
        {restaurant.phone && <a href={`tel:${restaurant.phone}`} className="flex items-center gap-3 rounded-xl border border-[#eadfd7] bg-white p-3.5 text-left shadow-sm"><Phone className="h-5 w-5 shrink-0 text-[var(--color-primary)]" /><span><span className="block text-[9px] font-bold uppercase tracking-[.14em] text-[#a38477]">Call restaurant</span><span className="mt-0.5 block text-sm font-extrabold text-[#4c362d]">{restaurant.phone}</span></span></a>}
      </section>
    </main>
  );
};
