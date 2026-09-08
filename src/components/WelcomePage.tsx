import React, { useMemo } from 'react';
import { ArrowRight, MapPin, Phone, RefreshCw, Sparkles } from 'lucide-react';
import type { MenuCategory, MenuItemData } from '../data/menu';
import type { RestaurantConfig } from '../config/restaurant';
import { getCategoryImage } from '../data/categoryImages';

interface Props {
  restaurant: RestaurantConfig;
  categories: MenuCategory[];
  onViewMenu: () => void;
  onRefresh: () => void;
  onSpecialItemClick: (item: MenuItemData) => void;
}

export const WelcomePage: React.FC<Props> = ({ restaurant, categories, onViewMenu, onRefresh, onSpecialItemClick }) => {
  const specialItems = useMemo(() => {
    const entries: Array<{ category: MenuCategory; item: MenuItemData; image: string }> = [];
    const usedItemIds = new Set<string>();
    const usedCategoryIds = new Set<string>();
    for (const itemId of restaurant.specialItemIds) {
      if (entries.length >= 6) break;
      const category = categories.find((candidate) => candidate.items.some((item) => item.id === itemId));
      const item = category?.items.find((candidate) => candidate.id === itemId);
      if (!category || !item || usedItemIds.has(item.id)) continue;
      entries.push({ category, item, image: getCategoryImage(category.name) });
      usedItemIds.add(item.id);
      usedCategoryIds.add(category.id);
    }
    for (const category of categories) {
      if (entries.length >= 6) break;
      if (usedCategoryIds.has(category.id)) continue;
      const item = category.items.find((candidate) => !usedItemIds.has(candidate.id));
      if (!item) continue;
      entries.push({ category, item, image: getCategoryImage(category.name) });
      usedItemIds.add(item.id);
      usedCategoryIds.add(category.id);
    }
    return entries;
  }, [categories, restaurant.specialItemIds]);

  const formatPrice = (item: MenuItemData) => {
    if (item.fullPrice != null && item.halfPrice != null) return `₹${item.fullPrice} / ₹${item.halfPrice}`;
    if (item.price != null) return `₹${item.price}`;
    return item.priceLabel ?? 'Ask us';
  };

  const handleSpecialLogoError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    image.onerror = null;
    image.src = restaurant.logo;
  };

  const heroImage = categories.length ? getCategoryImage(categories[0].name) : undefined;

  return (
    <main className="w-full max-w-full overflow-x-clip bg-[var(--menu-bg)] pb-0">
      <section className="relative overflow-hidden border-b border-[#eadfd7] bg-[#fffaf7]">
        {/* These are intentionally viewport-fixed on Page 1 so Refresh/View Menu stay visible while scrolling. */}
        <div className="welcome-actions fixed inset-x-0 top-0 z-[90] flex justify-end gap-2 px-3 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-5 sm:pt-3 pointer-events-none">
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={onRefresh}
              aria-label="Refresh welcome page"
              title="Refresh"
              className="welcome-action welcome-action--refresh inline-flex items-center gap-1.5 rounded-full border border-[#e7c39f] bg-[#fffaf7]/95 px-3 py-2 text-[10px] font-extrabold text-[#8d4d24] shadow-[0_6px_20px_rgba(83,43,25,.16)] backdrop-blur-sm transition hover:border-[#d99b67] hover:bg-[#ffe5c7] active:scale-[.98]"
            >
              <RefreshCw className="h-3 w-3" /> Refresh
            </button>
            <button
              type="button"
              onClick={onViewMenu}
              aria-label="View full menu"
              className="welcome-action welcome-action--menu inline-flex items-center gap-1.5 rounded-full border border-[var(--color-primary)] bg-[var(--color-primary)] px-3.5 py-2 text-[10px] font-extrabold text-white shadow-[0_6px_20px_rgba(83,43,25,.22)] transition hover:bg-[var(--color-primary-hover)] active:scale-[.98]"
            >
              View Menu <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-5xl px-3 pb-5 pt-16 text-center sm:px-5 sm:pb-8 sm:pt-20">
          {/* Intentionally clean: the restaurant logo sits on a plain, transparent/white field. */}
          <div className="relative mx-auto flex h-[190px] w-full max-w-[565px] items-center justify-center bg-transparent sm:h-[250px] md:h-[285px]">
            <div className="relative grid h-[166px] w-[166px] place-items-center rounded-full border-[6px] border-white bg-transparent p-1 shadow-[0_14px_38px_rgba(61,24,12,.18)] sm:h-[220px] sm:w-[220px] md:h-[250px] md:w-[250px]">
              <div className="h-full w-full overflow-hidden rounded-full bg-transparent ring-1 ring-[#e9d9c8]/70">
                <img
                  src={restaurant.logo}
                  onError={handleSpecialLogoError}
                  alt={`${restaurant.name} restaurant logo`}
                  width="260"
                  height="260"
                  className="h-full w-full rounded-full object-cover"
                  decoding="async"
                />
              </div>
            </div>
          </div>
          <div className="mt-3 px-1 sm:mt-4">
            <p className="text-[8px] font-bold uppercase tracking-[.2em] text-[#bd3024] sm:text-[9px]">{restaurant.name} Multi Cuisine Restaurant</p>
            <h1 className="mt-1 font-display text-[28px] font-bold leading-tight text-[#3b2922] sm:text-4xl">Signature Picks</h1>
            <p className="mx-auto mt-1 max-w-md text-[9px] leading-5 text-[#80665b] sm:text-xs">Authentic flavours, generous portions and family-style dining in Bhimavaram.</p>
          </div>
        </div>
      </section>

      <section className="relative isolate mx-auto mt-4 w-full max-w-5xl overflow-hidden rounded-[26px] border border-white/80 px-3 py-5 shadow-[0_16px_50px_rgba(83,43,25,.12)] sm:mt-6 sm:px-5 sm:py-7">
        {heroImage && <div aria-hidden="true" className="absolute inset-0 -z-20 scale-110 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${heroImage})` }} />}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(255,250,247,.91),rgba(255,255,255,.80),rgba(255,247,240,.90))]" />
        <div className="mb-4 px-1 text-center sm:mb-5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e7cfc3] bg-white/85 px-3 py-1 text-[9px] font-bold uppercase tracking-[.18em] text-[var(--color-primary)] shadow-sm">
            <Sparkles className="h-3.5 w-3.5" /> Today's selection
          </div>
          <h2 className="font-display mt-2 text-2xl font-bold leading-tight text-[#3b2922] sm:text-3xl">Suprabhath Signature Picks</h2>
          <p className="mx-auto mt-1 max-w-md text-[10px] leading-5 text-[#80665b] sm:text-xs">A few dishes we recommend for your first taste of Suprabhath.</p>
        </div>
        {specialItems.length > 0 ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
            {specialItems.map(({ category, item, image }) => (
              <button key={`${category.id}-${item.id}`} type="button" onClick={() => onSpecialItemClick(item)} className="group overflow-hidden rounded-2xl border border-white/90 bg-white/90 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="aspect-[4/3] overflow-hidden bg-[#fff7f2]">
                  <img src={image} alt={`${item.name} at ${restaurant.name}`} loading="lazy" decoding="async" width="640" height="480" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="p-2.5 sm:p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[8px] font-bold uppercase tracking-[.14em] text-[#bd3024] sm:text-[9px]">Signature pick</span>
                      <h3 className="mt-0.5 text-[11px] font-extrabold leading-4 text-[#3b2922] sm:text-sm">{item.name}</h3>
                    </div>
                    <ArrowRight className="mt-3 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" />
                  </div>
                  <div className="mt-2 text-xs font-extrabold text-[var(--color-primary)] sm:text-sm">{formatPrice(item)}</div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#e5d5cc] bg-white/80 px-4 py-8 text-center text-sm text-[#927568]">Restaurant specials will appear here soon.</div>
        )}
        <button type="button" onClick={onViewMenu} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[var(--color-primary-hover)] sm:mx-auto sm:max-w-xs">View Full Menu <ArrowRight className="h-4 w-4" /></button>
      </section>

      <section className="mx-auto mt-4 grid w-full max-w-5xl grid-cols-1 gap-2 px-3 sm:mt-6 sm:grid-cols-2 sm:px-5">
        {restaurant.googleMapsUrl && <a href={restaurant.googleMapsUrl} target="_blank" rel="noreferrer" className="flex min-w-0 items-center gap-3 rounded-xl border border-[#eadfd7] bg-white p-3.5 text-left shadow-sm"><MapPin className="h-5 w-5 shrink-0 text-[var(--color-primary)]" /><span className="min-w-0"><span className="block text-[9px] font-bold uppercase tracking-[.14em] text-[#a38477]">Visit us</span><span className="mt-0.5 block break-words text-xs font-semibold leading-5 text-[#4c362d]">{restaurant.address}</span></span></a>}
        {restaurant.phone && <a href={`tel:${restaurant.phone}`} className="flex min-w-0 items-center gap-3 rounded-xl border border-[#eadfd7] bg-white p-3.5 text-left shadow-sm"><Phone className="h-5 w-5 shrink-0 text-[var(--color-primary)]" /><span className="min-w-0"><span className="block text-[9px] font-bold uppercase tracking-[.14em] text-[#a38477]">Call restaurant</span><span className="mt-0.5 block break-words text-sm font-extrabold text-[#4c362d]">{restaurant.phone}</span></span></a>}
      </section>
    </main>
  );
};
