import React, { useMemo } from 'react';
import { ArrowRight, MapPin, Phone, RefreshCw, Sparkles } from 'lucide-react';
import type { MenuCategory, MenuItemData } from '../data/menu';
import type { RestaurantConfig } from '../config/restaurant';
import { getCategoryImage } from '../data/categoryImages';

interface Props { restaurant: RestaurantConfig; categories: MenuCategory[]; onViewMenu: () => void; onSpecialItemClick: (item: MenuItemData) => void; }

export const WelcomePage: React.FC<Props> = ({ restaurant, categories, onViewMenu, onSpecialItemClick }) => {
  const specialItems = useMemo(() => {
    const preferred = restaurant.specialItemIds.flatMap((id) => categories.flatMap((c) => c.items.filter((i) => i.id === id)));
    const fallback = categories.flatMap((c) => c.items.slice(0, 1));
    return [...preferred, ...fallback].filter((item, index, all) => all.findIndex((x) => x.id === item.id) === index).slice(0, 6);
  }, [categories, restaurant.specialItemIds]);
  const heroImage = categories.length ? getCategoryImage(categories.find((c) => c.id === 'biryanis')?.name ?? categories[0].name) : undefined;
  const formatPrice = (item: MenuItemData) => item.fullPrice != null && item.halfPrice != null ? `₹${item.halfPrice} / ₹${item.fullPrice}` : item.price != null ? `₹${item.price}` : 'Ask us';

  return (
    <main className="bg-[var(--menu-bg)] pb-0">
      <div className="fixed right-3 top-3 z-[100] flex gap-2 sm:right-5 sm:top-4">
        <button type="button" onClick={() => window.location.reload()} className="inline-flex items-center gap-1.5 rounded-full border border-[#e7c39f] bg-[#fff1df] px-3 py-2 text-[10px] font-extrabold text-[#8d4d24] shadow-md"><RefreshCw className="h-3 w-3" /> Refresh</button>
        <button type="button" onClick={onViewMenu} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-3.5 py-2 text-[10px] font-extrabold text-white shadow-md">View Menu <ArrowRight className="h-3 w-3" /></button>
      </div>

      <section className="relative overflow-hidden border-b border-[#eadfd7] bg-[#fff8f0]">
        {heroImage && <div className="absolute inset-0 bg-cover bg-center opacity-20 blur-sm" style={{ backgroundImage: `url(${heroImage})` }} />}
        <div className="relative mx-auto max-w-5xl px-4 pb-8 pt-20 text-center sm:pb-12 sm:pt-24">
          <div className="mx-auto grid h-32 w-32 place-items-center rounded-full border-4 border-[#D99A32] bg-[#8F241B] text-5xl font-black text-white shadow-xl sm:h-40 sm:w-40 sm:text-6xl">B</div>
          <p className="mt-5 text-[10px] font-bold uppercase tracking-[.3em] text-[#8F241B]">{restaurant.tagline}</p>
          <h1 className="mt-2 font-display text-4xl font-black tracking-tight text-[#3b2922] sm:text-6xl">{restaurant.name}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#72584d] sm:text-base">{restaurant.description}</p>
          <button type="button" onClick={onViewMenu} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#8F241B] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg">Explore Full Menu <ArrowRight className="h-4 w-4" /></button>
        </div>
      </section>

      <section className="relative mx-auto mt-4 max-w-5xl overflow-hidden rounded-[26px] border border-[#eadfd7] bg-white px-3 py-5 shadow-sm sm:mt-6 sm:px-5 sm:py-7">
        <div className="mb-4 text-center sm:mb-5"><div className="inline-flex items-center gap-1.5 rounded-full border border-[#e7cfc3] bg-[#fff8f0] px-3 py-1 text-[9px] font-bold uppercase tracking-[.18em] text-[var(--color-primary)]"><Sparkles className="h-3.5 w-3.5" /> Menu highlights</div><h2 className="font-display mt-2 text-2xl font-bold text-[#3b2922] sm:text-3xl">Biryani Spot Favourites</h2><p className="mx-auto mt-1 max-w-md text-[10px] leading-5 text-[#80665b] sm:text-xs">A quick look at some of the dishes from the supplied restaurant menu.</p></div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
          {specialItems.map((item) => <button key={item.id} type="button" onClick={() => onSpecialItemClick(item)} className="group overflow-hidden rounded-2xl border border-[#eadfd7] bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"><div className="aspect-[4/3] overflow-hidden bg-[#fff7f2]"><img src={getCategoryImage(categories.find((c) => c.items.some((x) => x.id === item.id))?.name ?? 'Biryani') } alt={item.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" /></div><div className="p-2.5 sm:p-3.5"><span className="text-[8px] font-bold uppercase tracking-[.14em] text-[#8F241B]">Featured</span><h3 className="mt-0.5 text-[11px] font-extrabold leading-4 text-[#3b2922] sm:text-sm">{item.name}</h3><div className="mt-2 text-xs font-extrabold text-[var(--color-primary)] sm:text-sm">{formatPrice(item)}</div></div></button>)}
        </div>
        <button type="button" onClick={onViewMenu} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm">View Full Menu <ArrowRight className="h-4 w-4" /></button>
      </section>

      <section className="mx-auto mt-4 grid max-w-5xl grid-cols-1 gap-2 px-3 pb-4 sm:mt-6 sm:grid-cols-2 sm:px-5">
        <div className="flex items-center gap-3 rounded-xl border border-[#eadfd7] bg-white p-3.5 text-left shadow-sm"><MapPin className="h-5 w-5 shrink-0 text-[var(--color-primary)]" /><span><span className="block text-[9px] font-bold uppercase tracking-[.14em] text-[#a38477]">Restaurant</span><span className="mt-0.5 block text-xs font-semibold leading-5 text-[#4c362d]">{restaurant.address}</span></span></div>
        {restaurant.phone && <a href={`tel:${restaurant.phone}`} className="flex items-center gap-3 rounded-xl border border-[#eadfd7] bg-white p-3.5 text-left shadow-sm"><Phone className="h-5 w-5 shrink-0 text-[var(--color-primary)]" /><span><span className="block text-[9px] font-bold uppercase tracking-[.14em] text-[#a38477]">Call restaurant</span><span className="mt-0.5 block text-sm font-extrabold text-[#4c362d]">{restaurant.phone}</span></span></a>}
      </section>
    </main>
  );
};
