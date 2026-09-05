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
        <div className="absolute left-1/2 top-0 h-56 w-[90%] -translate-x-1/2 rounded-full bg-brand-accent/[0.055] blur-[90px]" />
        <div className="absolute left-1/2 top-20 h-48 w-[70%] -translate-x-1/2 rounded-full bg-brand-primary/[0.035] blur-[80px]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-6 pt-6 text-center sm:px-5 sm:pb-8 sm:pt-8 md:pb-9 md:pt-9">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5">
          <Sparkles className="h-3 w-3 text-brand-accent" />
          <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
            Authentic Multi-Cuisine
          </span>
        </div>

        {/*
         * The supplied Suprabhath artwork already contains the circular mark
         * and wordmark. It is kept as one compact static asset so the browser
         * does not need an additional 3D library or animation payload.
         */}
        <div
          className={`relative w-[min(86vw,340px)] sm:w-[min(72vw,410px)] motion-safe:animate-brand-logo-in ${
            hasEntered ? '' : 'opacity-0'
          }`}
          style={{ perspective: '900px' }}
        >
          <div className="relative overflow-hidden rounded-[1.35rem] border border-white/[0.07] bg-[#0b0b0b] shadow-[0_22px_65px_rgba(0,0,0,0.38)] [transform-style:preserve-3d]">
            <img
              src={logo}
              alt={`${name} restaurant logo and wordmark`}
              className="block h-auto w-full object-contain"
              width={565}
              height={405}
              loading="eager"
              decoding="async"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/[0.04] via-transparent to-brand-accent/[0.06]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div
          className={`motion-safe:animate-brand-reveal ${
            hasEntered ? '' : 'opacity-0'
          }`}
        >
          <h1 className="sr-only">{name}</h1>
          <p className="mt-3 text-xs font-semibold tracking-wide text-brand-accent sm:text-sm">
            {tagline}
          </p>
          {description && (
            <p className="mx-auto mt-2 max-w-xl text-[11px] leading-5 text-zinc-500 sm:text-xs sm:leading-6">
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
