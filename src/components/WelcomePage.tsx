import React, { useMemo } from 'react';
import { ArrowRight, MapPin, Phone, RefreshCw, Sparkles } from 'lucide-react';
import type { MenuCategory, MenuItemData } from '../data/menu';
import type { RestaurantConfig } from '../config/restaurant';
import { getCategoryImage } from '../data/categoryImages';

interface Props {
  restaurant: RestaurantConfig;
  categories: MenuCategory[];
  onViewMenu: () => void;
  onCategoryClick: (categoryId: string) => void;
  onRefresh: () => void;
  onSpecialItemClick: (item: MenuItemData) => void;
}

export const WelcomePage: React.FC<Props> = ({ restaurant, categories, onViewMenu, onCategoryClick, onRefresh, onSpecialItemClick }) => {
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
      <section className="relative overflow-hidden border-b border-[#e6dccd] bg-[#fffdf9]">
        <div className="welcome-actions fixed right-2 top-[max(0.5rem,env(safe-area-inset-top))] z-[90] pointer-events-none sm:right-4 sm:top-3">
          <div className="flex items-center gap-1.5 rounded-full border border-[#e6dccd] bg-white/92 p-1 shadow-[0_6px_22px_rgba(54,52,38,.12)] backdrop-blur-md pointer-events-auto">
            <button type="button" onClick={onRefresh} aria-label="Refresh welcome page" title="Refresh" className="welcome-action welcome-action--refresh inline-flex items-center gap-1.5 rounded-full border border-[#ddd4c6] bg-[#fffdf9] px-3 py-1.5 text-[10px] font-extrabold text-[#6b614f] shadow-sm transition hover:border-[#a9b596] hover:bg-[#f3f5ee] active:scale-[.98]"><RefreshCw className="h-3 w-3" /> Refresh</button>
            <button type="button" onClick={onViewMenu} aria-label="View full menu" className="welcome-action welcome-action--menu inline-flex items-center gap-1.5 rounded-full border border-[var(--color-primary)] bg-[var(--color-primary)] px-3.5 py-1.5 text-[10px] font-extrabold text-white shadow-sm transition hover:bg-[var(--color-primary-hover)] active:scale-[.98]">View Menu <ArrowRight className="h-3 w-3" /></button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-5xl px-3 pb-5 pt-16 text-center sm:px-5 sm:pb-8 sm:pt-20">
          <div className="relative mx-auto flex h-[160px] w-full max-w-[565px] items-center justify-center bg-transparent sm:h-[210px] md:h-[245px]">
            <div className="relative grid h-[142px] w-[142px] place-items-center rounded-full border-[5px] border-white bg-transparent p-1 shadow-[0_14px_38px_rgba(61,24,12,.14)] sm:h-[190px] sm:w-[190px] md:h-[220px] md:w-[220px]">
              <div className="h-full w-full overflow-hidden rounded-full bg-transparent ring-1 ring-[#e9d9c8]/70">
                <img src={restaurant.logo} onError={handleSpecialLogoError} alt={`${restaurant.name} restaurant logo`} width="260" height="260" className="h-full w-full rounded-full object-cover" decoding="async" />
              </div>
            </div>
          </div>
          <div className="mt-2 px-1 sm:mt-3">
            <p className="text-[8px] font-bold uppercase tracking-[.2em] text-[#68785b] sm:text-[9px]">{restaurant.name} Multi Cuisine Restaurant</p>
            <h1 className="mt-1 font-display text-[28px] font-bold leading-tight text-[#263b2c] sm:text-4xl">Good Food, Happy Moments</h1>
            <p className="mx-auto mt-1 max-w-md text-[9px] leading-5 text-[#766b5e] sm:text-xs">Authentic flavours, generous portions and family-style dining in Bhimavaram.</p>
          </div>
        </div>
      </section>

      <section className="category-grid-shell mx-auto mt-3 w-full max-w-5xl px-3 sm:mt-5 sm:px-5">
        <div className="rounded-[22px] border border-[#e6dccd] bg-[#fffdf9] p-2.5 shadow-[0_10px_32px_rgba(64,53,35,.08)] sm:p-4">
          <div className="mb-2.5 flex items-end justify-between gap-3 px-1 sm:mb-3">
            <div className="min-w-0 text-left">
              <p className="text-[8px] font-bold uppercase tracking-[.18em] text-[#8b9278] sm:text-[9px]">Explore by category</p>
              <h2 className="font-display mt-0.5 text-xl font-bold leading-tight text-[#263b2c] sm:text-2xl">Our Menu</h2>
            </div>
            <span className="shrink-0 rounded-full border border-[#ded8c9] bg-[#f7f6ef] px-2.5 py-1 text-[8px] font-bold text-[#716957] sm:text-[9px]">{categories.length} categories</span>
          </div>

          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-4 sm:gap-2.5">
            {categories.map((category) => {
              const image = getCategoryImage(category.name);
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onCategoryClick(category.id)}
                  className="category-tile group min-w-0 rounded-[13px] border border-[#e9e2d6] bg-[#fff] p-1.5 text-center shadow-[0_2px_8px_rgba(65,52,32,.05)] transition hover:-translate-y-0.5 hover:border-[#b8c2a7] hover:bg-[#fbfcf7] hover:shadow-md active:scale-[.98] sm:rounded-[15px] sm:p-2"
                  aria-label={`Open ${category.name}, ${category.items.length} items`}
                >
                  <div className="mx-auto aspect-square w-full max-w-[66px] overflow-hidden rounded-[10px] bg-[#f7f4ec] sm:max-w-[78px] sm:rounded-[11px]">
                    <img src={image} alt="" loading="lazy" decoding="async" width="120" height="120" className="h-full w-full object-cover" />
                  </div>
                  <span className="mt-1 block truncate text-[8px] font-extrabold leading-3 text-[#403b31] sm:text-[10px] sm:leading-4">{category.name}</span>
                  <span className="mt-0.5 block text-[6.5px] font-semibold text-[#9a907e] sm:text-[8px]">{category.items.length} items</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative isolate mx-auto mt-3 w-full max-w-5xl overflow-hidden rounded-[22px] border border-[#e6dccd] px-3 py-4 shadow-[0_12px_38px_rgba(64,53,35,.08)] sm:mt-5 sm:px-5 sm:py-6">
        {heroImage && <div aria-hidden="true" className="absolute inset-0 -z-20 scale-110 bg-cover bg-center opacity-12" style={{ backgroundImage: `url(${heroImage})` }} />}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(255,253,249,.97),rgba(250,250,244,.93),rgba(255,249,239,.96))]" />
        <div className="mb-3 px-1 text-center sm:mb-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e2dacb] bg-white/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[.18em] text-[#68785b] shadow-sm"><Sparkles className="h-3.5 w-3.5" /> Today&apos;s selection</div>
          <h2 className="font-display mt-2 text-2xl font-bold leading-tight text-[#263b2c] sm:text-3xl">Suprabhath Signature Picks</h2>
          <p className="mx-auto mt-1 max-w-md text-[10px] leading-5 text-[#766b5e] sm:text-xs">A few dishes we recommend for your first taste of Suprabhath.</p>
        </div>
        {specialItems.length > 0 ? (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
            {specialItems.map(({ category, item, image }) => (
              <button key={`${category.id}-${item.id}`} type="button" onClick={() => onSpecialItemClick(item)} className="group overflow-hidden rounded-2xl border border-[#e8e1d5] bg-white/95 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
                <div className="aspect-[4/3] overflow-hidden bg-[#f7f4ec]"><img src={image} alt={`${item.name} at ${restaurant.name}`} loading="lazy" decoding="async" width="640" height="480" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" /></div>
                <div className="p-2.5 sm:p-3.5">
                  <div className="flex items-start justify-between gap-2"><div className="min-w-0"><span className="text-[8px] font-bold uppercase tracking-[.14em] text-[#7a8468] sm:text-[9px]">Signature pick</span><h3 className="mt-0.5 text-[11px] font-extrabold leading-4 text-[#3b392f] sm:text-sm">{item.name}</h3></div><ArrowRight className="mt-3 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" /></div>
                  <div className="mt-2 text-xs font-extrabold text-[var(--color-primary)] sm:text-sm">{formatPrice(item)}</div>
                </div>
              </button>
            ))}
          </div>
        ) : <div className="rounded-xl border border-dashed border-[#ddd5c7] bg-white/80 px-4 py-8 text-center text-sm text-[#8e8575]">Restaurant specials will appear here soon.</div>}
        <button type="button" onClick={onViewMenu} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[var(--color-primary-hover)] sm:mx-auto sm:max-w-xs">View Full Menu <ArrowRight className="h-4 w-4" /></button>
      </section>

      <section className="mx-auto mt-3 grid w-full max-w-5xl grid-cols-1 gap-2 px-3 sm:mt-5 sm:grid-cols-2 sm:px-5">
        {restaurant.googleMapsUrl && <a href={restaurant.googleMapsUrl} target="_blank" rel="noreferrer" className="flex min-w-0 items-center gap-3 rounded-xl border border-[#e6dccd] bg-white p-3.5 text-left shadow-sm"><MapPin className="h-5 w-5 shrink-0 text-[var(--color-primary)]" /><span className="min-w-0"><span className="block text-[9px] font-bold uppercase tracking-[.14em] text-[#8b9278]">Visit us</span><span className="mt-0.5 block break-words text-xs font-semibold leading-5 text-[#4c4639]">{restaurant.address}</span></span></a>}
        {restaurant.phone && <a href={`tel:${restaurant.phone}`} className="flex min-w-0 items-center gap-3 rounded-xl border border-[#e6dccd] bg-white p-3.5 text-left shadow-sm"><Phone className="h-5 w-5 shrink-0 text-[var(--color-primary)]" /><span className="min-w-0"><span className="block text-[9px] font-bold uppercase tracking-[.14em] text-[#8b9278]">Call restaurant</span><span className="mt-0.5 block break-words text-sm font-extrabold text-[#4c4639]">{restaurant.phone}</span></span></a>}
      </section>
    </main>
  );
};
