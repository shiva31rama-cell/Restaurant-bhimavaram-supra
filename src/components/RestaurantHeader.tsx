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
    <header className="relative overflow-hidden border-b border-brand-accent/10 bg-[var(--menu-bg)]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-32 w-[60%] -translate-x-1/2 rounded-full bg-brand-accent/[0.07] blur-[70px]" />
        <div className="absolute left-1/2 top-12 h-28 w-[45%] -translate-x-1/2 rounded-full bg-brand-primary/[0.05] blur-[60px]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-5 pt-4 text-center sm:px-5 sm:pb-6 sm:pt-5 md:pb-7 md:pt-6">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-brand-accent/15 bg-brand-primary/[0.035] px-2.5 py-1">
          <Sparkles className="h-2.5 w-2.5 text-brand-accent" />
          <span className="text-[7px] font-semibold uppercase tracking-[0.2em] text-slate-400">
            Authentic Multi-Cuisine
          </span>
        </div>

        {/* The repository's compact logo.png is the circular emblem. Using the
            dedicated asset avoids fragile CSS cropping of the full wordmark. */}
        <div
          className={`motion-safe:animate-brand-logo-in ${hasEntered ? '' : 'opacity-0'}`}
          style={{ perspective: '900px' }}
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-full border border-brand-accent/30 bg-slate-950 shadow-[0_8px_22px_rgba(2,132,199,0.18)] [transform-style:preserve-3d] sm:h-14 sm:w-14 md:h-16 md:w-16">
            <img
              src={logo}
              alt={`${name} restaurant logo`}
              className="h-full w-full object-contain p-0.5"
              width={128}
              height={128}
              loading="eager"
              decoding="async"
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/[0.12]"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Restaurant name is intentionally kept directly below the emblem. */}
        <div className={`motion-safe:animate-brand-reveal ${hasEntered ? '' : 'opacity-0'}`}>
          <h1 className="mt-2 text-[20px] font-black uppercase tracking-[-0.035em] text-white sm:text-[22px] md:text-2xl">
            {name}
          </h1>
          <p className="mt-0.5 text-[9px] font-semibold tracking-wide text-brand-accent sm:text-[10px] md:text-xs">
            {tagline}
          </p>
          {description && (
            <p className="mx-auto mt-1.5 max-w-xl text-[9px] leading-4 text-slate-400 sm:text-[10px] sm:leading-5">
              {description}
            </p>
          )}
        </div>

        <div className="mt-2.5 flex items-center gap-1.5 text-[7px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
          <span>Digital Menu</span>
          <span className="text-slate-700">•</span>
          <span>Scroll to explore</span>
        </div>
      </div>
    </header>
  );
};
