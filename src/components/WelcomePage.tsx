import React, { useMemo } from 'react';
import { ArrowRight, MapPin, Phone, RefreshCw, Sparkles } from 'lucide-react';
import type { MenuCategory, MenuItemData } from '../data/menu';
import type { RestaurantConfig } from '../config/restaurant';
import { getCategoryImage } from '../data/categoryImages';

interface Props {
  restaurant: RestaurantConfig;
  categories: MenuCategory[];
  onViewMenu: () => void;
  onSpecialItemClick: (item: MenuItemData) => void;
}

export const WelcomePage: React.FC<Props> = ({ restaurant, categories, onViewMenu, onSpecialItemClick }) => {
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

    // Fill remaining special slots from different categories without changing the existing menu data.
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
    <main className="min-h-[calc(100vh-66px)] bg-[var(--menu-bg)] pb-8 md:min-h-[calc(100vh-59px)]">
      {/* This SVG filter removes the baked-in black backdrop from the supplied logo image by converting black pixels to transparent pixels. */}
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
        <defs>
          <filter id="suprabhath-remove-black" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0.2126 0.7152 0.0722 0 0
              "
            />
          </filter>
        </defs>
      </svg>

      <section className="relative overflow-hidden border-b border-[#eadfd7] bg-[#fffaf7]">
        <div className="mx-auto max-w-5xl px-3 pb-5 pt-3 text-center sm:px-5 sm:pb-8 sm:pt-5">
          <div className="mb-3 flex items-center justify-end gap-2">
            <button type="button" onClick={() => window.location.reload()} aria-label="Refresh page" title="Refresh" className="inline-flex items-center gap-1.5 rounded-full border border-[#eadfd7] bg-white/90 px-3 py-1.5 text-[10px] font-extrabold text-[#5d463c] shadow-sm backdrop-blur transition hover:border-[#bd3024] hover:text-[#bd3024]">
              <RefreshCw className="h-3 w-3" /> Refresh
            </button>
            <button type="button" onClick={onViewMenu} className="inline-flex items-center gap-1.5 rounded-full border border-[#eadfd7] bg-white/90 px-3 py-1.5 text-[10px] font-extrabold text-[#5d463c] shadow-sm backdrop-blur transition hover:border-[#bd3024] hover:text-[#bd3024]">
              View Menu <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          {/*
            Brand panel: no circular border/frame. The supplied full Suprabhath lockup remains
            the foreground asset. A bright restaurant-food image fills the entire panel and is
            heavily blurred so it reads as a soft live restaurant atmosphere rather than a card.
            The SVG luminance-alpha filter removes the original black pixels from the supplied logo.
          */}
          <div className="relative mx-auto h-[220px] w-full max-w-[565px] overflow-hidden rounded-[22px] bg-[#fffaf7] shadow-[0_18px_55px_rgba(83,43,25,.16)] sm:h-[280px] md:h-[315px]">
            {heroImage && (
              <div aria-hidden="true" className="absolute inset-0">
                <div className="absolute inset-[-14%] scale-110 bg-cover bg-center blur-2xl" style={{ backgroundImage: `url(${heroImage})` }} />
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,247,238,.52),rgba(255,255,255,.28),rgba(255,235,215,.46))]" />
              </div>
            )}

            <div className="relative z-10 flex h-full w-full items-center justify-center px-1 sm:px-2">
              <img
                src={restaurant.specialLogo}
                onError={handleSpecialLogoError}
                alt={`${restaurant.name} restaurant logo`}
                width="565"
                height="351"
                className="h-full w-full object-contain drop-shadow-[0_8px_18px_rgba(61,24,12,.18)]"
                style={{ filter: 'url(#suprabhath-remove-black)' }}
                decoding="async"
              />
            </div>
          </div>

          <div className="sr-only">
            <h1>{restaurant.name}</h1>
            <p>{restaurant.tagline}</p>
          </div>
        </div>
      </section>

      {/* First-screen specials: individual dishes, not category cards. */}
      <section className="relative isolate mx-auto mt-4 max-w-5xl overflow-hidden rounded-[26px] border border-white/80 px-3 py-5 shadow-[0_16px_50px_rgba(83,43,25,.12)] sm:mt-6 sm:px-5 sm:py-7">
        {heroImage && (
          <div aria-hidden="true" className="absolute inset-0 -z-20 scale-110 bg-cover bg-center blur-2xl" style={{ backgroundImage: `url(${heroImage})` }} />
        )}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(255,250,247,.91),rgba(255,255,255,.80),rgba(255,247,240,.90))]" />

        <div className="mb-4 px-1 text-center sm:mb-5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e7cfc3] bg-white/85 px-3 py-1 text-[9px] font-bold uppercase tracking-[.18em] text-[var(--color-primary)] shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> Today's selection
          </div>
          <h2 className="font-display mt-2 text-2xl font-bold leading-tight text-[#3b2922] sm:text-3xl">Suprabhath Signature Picks</h2>
          <p className="mx-auto mt-1 max-w-md text-[10px] leading-5 text-[#80665b] sm:text-xs">A few dishes we recommend for your first taste of Suprabhath.</p>
        </div>

        {specialItems.length > 0 ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
            {specialItems.map(({ category, item, image }) => (
              <button key={`${category.id}-${item.id}`} type="button" onClick={() => onSpecialItemClick(item)} className="group overflow-hidden rounded-2xl border border-white/90 bg-white/90 text-left shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-lg">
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

      <section className="mx-auto mt-4 grid max-w-5xl grid-cols-1 gap-2 px-3 sm:mt-6 sm:grid-cols-2 sm:px-5">
        {restaurant.googleMapsUrl && <a href={restaurant.googleMapsUrl} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-[#eadfd7] bg-white p-3.5 text-left shadow-sm"><MapPin className="h-5 w-5 shrink-0 text-[var(--color-primary)]" /><span><span className="block text-[9px] font-bold uppercase tracking-[.14em] text-[#a38477]">Visit us</span><span className="mt-0.5 block text-xs font-semibold leading-5 text-[#4c362d]">{restaurant.address}</span></span></a>}
        {restaurant.phone && <a href={`tel:${restaurant.phone}`} className="flex items-center gap-3 rounded-xl border border-[#eadfd7] bg-white p-3.5 text-left shadow-sm"><Phone className="h-5 w-5 shrink-0 text-[var(--color-primary)]" /><span><span className="block text-[9px] font-bold uppercase tracking-[.14em] text-[#a38477]">Call restaurant</span><span className="mt-0.5 block text-sm font-extrabold text-[#4c362d]">{restaurant.phone}</span></span></a>}
      </section>
    </main>
  );
};
