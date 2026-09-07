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
  // Prefer explicitly configured specials, then fill remaining slots from different categories.
  // This keeps the existing menu data and category images while presenting item-style highlights.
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
    <main className="min-h-[calc(100vh-66px)] bg-[var(--menu-bg)] pb-8 md:min-h-[calc(100vh-59px)]">
      <section className="relative isolate overflow-hidden border-b border-[#eadfd7] bg-[#fffaf7]">
        {heroImage && <div aria-hidden="true" className="absolute inset-0 -z-20 scale-110 bg-cover bg-center blur-2xl" style={{ backgroundImage: `url(${heroImage})` }} />}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,250,247,.82)_0%,rgba(255,255,255,.92)_58%,#ffffff_100%)]" />
        <div className="mx-auto max-w-5xl px-4 pb-7 pt-7 text-center sm:px-5 sm:pb-10 sm:pt-10">
          <div className="mx-auto mb-2 flex items-center justify-end gap-2">
            <button type="button" onClick={() => window.location.reload()} aria-label="Refresh page" title="Refresh" className="inline-flex items-center gap-1.5 rounded-full border border-[#eadfd7] bg-white/90 px-3 py-1.5 text-[10px] font-extrabold text-[#5d463c] shadow-sm backdrop-blur transition hover:border-[#bd3024] hover:text-[#bd3024]">
              <RefreshCw className="h-3 w-3" /> Refresh
            </button>
            <button type="button" onClick={onViewMenu} className="inline-flex items-center gap-1.5 rounded-full border border-[#eadfd7] bg-white/90 px-3 py-1.5 text-[10px] font-extrabold text-[#5d463c] shadow-sm backdrop-blur transition hover:border-[#bd3024] hover:text-[#bd3024]">
              View Menu <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          {/* Brand presentation: keep the supplied logo artwork, but composite it over a bright,
              softly blurred restaurant image so its original black rectangle is visually removed. */}
          <div className="mx-auto mb-3 flex h-[210px] w-[210px] items-center justify-center overflow-hidden rounded-full border border-white/80 bg-white/30 p-2 shadow-[0_18px_55px_rgba(83,43,25,.20)] backdrop-blur-sm sm:h-[270px] sm:w-[270px] sm:p-3">
            <div
              aria-hidden="true"
              className="absolute h-[206px] w-[206px] rounded-full bg-cover bg-center blur-md sm:h-[266px] sm:w-[266px]"
              style={{ backgroundImage: heroImage ? `url(${heroImage})` : undefined }}
            />
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white/10 ring-1 ring-white/70">
              <div aria-hidden="true" className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,.62),rgba(255,248,239,.16)_48%,rgba(80,34,18,.10)_100%)]" />
              <img
                src={restaurant.specialLogo}
                onError={handleSpecialLogoError}
                alt={`${restaurant.name} restaurant logo`}
                width="497"
                height="332"
                className="relative z-10 h-auto w-[118%] max-w-none object-contain mix-blend-screen drop-shadow-[0_10px_22px_rgba(61,24,12,.24)]"
                decoding="async"
              />
            </div>
          </div>

          <p className="mt-3 text-[9px] font-bold uppercase tracking-[.24em] text-[var(--color-primary)] sm:text-[10px]">Welcome to</p>
          <h1 className="font-display mt-1 text-[30px] font-bold leading-tight tracking-tight text-[#3b2922] sm:text-[46px]">{restaurant.name}</h1>
          <p className="mt-1 text-sm font-semibold text-[#76584c] sm:text-base">{restaurant.tagline}</p>
          <p className="mx-auto mt-2 max-w-xl text-[11px] leading-5 text-[#70574d] sm:text-sm">Good food, warm hospitality and a menu made for every kind of food lover.</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-3 py-5 sm:px-5 sm:py-7">
        <div className="mb-3 flex items-end justify-between gap-3 px-1">
          <div>
            <div className="flex items-center gap-1.5 text-[var(--color-primary)]"><Sparkles className="h-4 w-4" /><span className="text-[9px] font-bold uppercase tracking-[.18em]">Today's Specials</span></div>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#3b2922] sm:text-3xl">Chef's highlights</h2>
            <p className="mt-1 text-[10px] text-[#987b6e] sm:text-xs">Six selected dishes to start your order.</p>
          </div>
          <button type="button" onClick={onViewMenu} className="hidden shrink-0 items-center gap-1 text-xs font-bold text-[var(--color-primary)] sm:flex">View full menu <ArrowRight className="h-3.5 w-3.5" /></button>
        </div>

        {specialItems.length > 0 ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
            {specialItems.map(({ category, item, image }) => (
              <button key={`${category.id}-${item.id}`} type="button" onClick={() => onSpecialItemClick(item)} className="group overflow-hidden rounded-xl border border-[#eadfd7] bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="aspect-[4/3] overflow-hidden bg-[#fff7f2]">
                  <img src={image} alt={`${item.name} at ${restaurant.name}`} loading="lazy" decoding="async" width="640" height="480" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="p-2.5 sm:p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="text-[8px] font-bold uppercase tracking-[.14em] text-[#bd3024] sm:text-[9px]">Chef's Special</span>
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
          <div className="rounded-xl border border-dashed border-[#e5d5cc] bg-white px-4 py-8 text-center text-sm text-[#927568]">Restaurant specials will appear here soon.</div>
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
