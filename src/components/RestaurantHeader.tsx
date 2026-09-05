import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurant';

export const RestaurantHeader: React.FC = () => {
  const { name, logo, tagline, description } = RESTAURANT_INFO;
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setHasEntered(true), 20);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <header className="relative overflow-hidden border-b border-white/[0.07] bg-[#0b0a08]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(224,162,74,0.09),transparent_38%),radial-gradient(circle_at_50%_45%,rgba(198,40,40,0.06),transparent_45%)]" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-5 pb-7 pt-7 text-center sm:pb-8 sm:pt-8 md:pb-9 md:pt-9">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5">
          <Sparkles className="h-3 w-3 text-brand-accent" />
          <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-zinc-500">Authentic Multi-Cuisine</span>
        </div>

        <div className={`relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28 motion-safe:animate-brand-logo-in ${hasEntered ? '' : 'opacity-0'}`}>
          <div className="absolute -inset-2 rounded-full border border-brand-primary/20" aria-hidden="true" />
          <div className="h-full w-full overflow-hidden rounded-full border border-brand-accent/20 bg-white shadow-[0_16px_45px_rgba(0,0,0,0.42)]">
            <img src={logo} alt={`${name} logo`} className="h-full w-full object-cover" width={112} height={112} loading="eager" decoding="async" />
          </div>
        </div>

        <div className={`motion-safe:animate-brand-reveal ${hasEntered ? '' : 'opacity-0'}`}>
          <h1 className="mt-4 text-[2.1rem] font-black tracking-[-0.055em] text-white sm:text-5xl">{name}</h1>
          <p className="mt-1.5 text-xs font-semibold tracking-wide text-brand-accent sm:text-sm">{tagline}</p>
          {description && <p className="mx-auto mt-2.5 max-w-xl text-[11px] leading-5 text-zinc-500 sm:text-xs sm:leading-6">{description}</p>}
        </div>

        <div className="mt-4 flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.2em] text-zinc-600">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
          <span>Digital Menu</span>
          <span className="text-zinc-800">•</span>
          <span>Scroll to explore</span>
        </div>
      </div>
    </header>
  );
};
