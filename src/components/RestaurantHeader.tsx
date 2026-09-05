import React from 'react';
import { Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurant';

export const RestaurantHeader: React.FC = () => {
  const { name, logo, tagline, description } = RESTAURANT_INFO;

  return (
    <header className="relative overflow-hidden border-b border-white/[0.06] bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(198,40,40,0.13),transparent_46%)]" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 pb-8 pt-8 text-center sm:pb-10 sm:pt-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1.5">
          <Sparkles className="h-3 w-3 text-brand-primary" />
          <span className="text-[8px] font-black uppercase tracking-[0.22em] text-zinc-500">Authentic Multi-Cuisine</span>
        </div>

        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-brand-primary/40 bg-[#171717] p-1.5 shadow-[0_18px_55px_rgba(0,0,0,0.45)] sm:h-28 sm:w-28">
          <div className="absolute -inset-2 rounded-full border border-brand-primary/10" aria-hidden="true" />
          <div className="h-full w-full overflow-hidden rounded-full bg-white">
            <img src={logo} alt={`${name} logo`} className="h-full w-full object-cover" loading="eager" decoding="async" />
          </div>
        </div>

        <h1 className="mt-5 text-4xl font-black tracking-[-0.045em] text-white sm:text-5xl">{name}</h1>
        <p className="mt-2 text-xs font-bold italic tracking-wide text-brand-primary sm:text-sm">{tagline}</p>
        {description && <p className="mx-auto mt-3 max-w-xl text-[11px] leading-5 text-zinc-500 sm:text-xs sm:leading-6">{description}</p>}

        <div className="mt-5 flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-zinc-600">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
          <span>Digital Menu</span>
          <span className="text-zinc-800">•</span>
          <span>Scroll to explore</span>
        </div>
      </div>
    </header>
  );
};
