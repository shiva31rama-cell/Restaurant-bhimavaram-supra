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
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-0 h-44 w-[70%] -translate-x-1/2 rounded-full bg-brand-accent/[0.045] blur-[80px]" />
        <div className="absolute left-1/2 top-16 h-36 w-[55%] -translate-x-1/2 rounded-full bg-brand-primary/[0.03] blur-[70px]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-5 pt-5 text-center sm:px-5 sm:pb-7 sm:pt-7 md:pb-8 md:pt-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5">
          <Sparkles className="h-3 w-3 text-brand-accent" />
          <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
            Authentic Multi-Cuisine
          </span>
        </div>

        {/* The supplied logo is a rectangular brand lockup. This lightweight
            CSS crop shows only its circular emblem without creating another
            image asset or sending anything through the Cloudflare Worker. */}
        <div
          className={`motion-safe:animate-brand-logo-in ${
            hasEntered ? '' : 'opacity-0'
          }`}
          style={{ perspective: '900px' }}
        >
          <div className="relative h-20 w-20 overflow-hidden rounded-full border border-brand-accent/30 bg-[#0b0b0b] shadow-[0_10px_32px_rgba(0,0,0,0.3)] [transform-style:preserve-3d] sm:h-24 sm:w-24">
            <img
              src={logo}
              alt={`${name} restaurant logo`}
              className="absolute left-0 top-0 block h-auto w-[240px] max-w-none sm:w-[288px]"
              style={{ transform: 'translateX(-71px)' }}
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

        <div
          className={`motion-safe:animate-brand-reveal ${
            hasEntered ? '' : 'opacity-0'
          }`}
        >
          <h1 className="mt-3 text-2xl font-black tracking-[-0.04em] text-white sm:text-3xl">
            {name}
          </h1>
          <p className="mt-1 text-[11px] font-semibold tracking-wide text-brand-accent sm:text-sm">
            {tagline}
          </p>
          {description && (
            <p className="mx-auto mt-2 max-w-xl text-[10px] leading-5 text-zinc-500 sm:text-xs sm:leading-6">
              {description}
            </p>
          )}
        </div>

        <div className="mt-3 flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.2em] text-zinc-600">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
          <span>Digital Menu</span>
          <span className="text-zinc-800">•</span>
          <span>Scroll to explore</span>
        </div>
      </div>
    </header>
  );
};
