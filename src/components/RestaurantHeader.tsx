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
    <header className="relative overflow-hidden border-b border-white/[0.07] bg-[var(--menu-bg)]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-32 w-[60%] -translate-x-1/2 rounded-full bg-brand-accent/[0.045] blur-[70px]" />
        <div className="absolute left-1/2 top-12 h-28 w-[45%] -translate-x-1/2 rounded-full bg-brand-primary/[0.03] blur-[60px]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-4 pt-4 text-center sm:px-5 sm:pb-5 sm:pt-5 md:pb-6 md:pt-6">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-2.5 py-1">
          <Sparkles className="h-2.5 w-2.5 text-brand-accent" />
          <span className="text-[7px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Authentic Multi-Cuisine
          </span>
        </div>

        {/* Lightweight CSS crop of the supplied rectangular logo. Only the
            circular emblem is displayed; no extra image asset is generated. */}
        <div
          className={`motion-safe:animate-brand-logo-in ${hasEntered ? '' : 'opacity-0'}`}
          style={{ perspective: '900px' }}
        >
          <div className="relative h-11 w-11 overflow-hidden rounded-full border border-brand-accent/30 bg-[#0b0b0b] shadow-[0_6px_18px_rgba(0,0,0,0.25)] [transform-style:preserve-3d] sm:h-13 sm:w-13 md:h-14 md:w-14">
            <img
              src={logo}
              alt={`${name} restaurant logo`}
              className="absolute left-[-39px] top-0 block h-auto w-[132px] max-w-none sm:left-[-46px] sm:w-[156px] md:left-[-48px] md:w-[160px]"
              width={565}
              height={405}
              loading="eager"
              decoding="async"
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/[0.08]"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Compact brand lockup: restaurant name directly below the emblem. */}
        <div className={`motion-safe:animate-brand-reveal ${hasEntered ? '' : 'opacity-0'}`}>
          <h1 className="mt-1.5 text-[19px] font-black uppercase tracking-[-0.035em] text-white sm:text-[21px] md:text-2xl">
            {name}
          </h1>
          <p className="mt-0.5 text-[9px] font-semibold tracking-wide text-brand-accent sm:text-[10px] md:text-xs">
            {tagline}
          </p>
          {description && (
            <p className="mx-auto mt-1.5 max-w-xl text-[9px] leading-4 text-zinc-500 sm:text-[10px] sm:leading-5">
              {description}
            </p>
          )}
        </div>

        <div className="mt-2.5 flex items-center gap-1.5 text-[7px] font-semibold uppercase tracking-[0.18em] text-zinc-600">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
          <span>Digital Menu</span>
          <span className="text-zinc-800">•</span>
          <span>Scroll to explore</span>
        </div>
      </div>
    </header>
  );
};
