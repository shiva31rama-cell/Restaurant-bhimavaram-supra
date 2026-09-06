import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurant';

export const RestaurantHeader: React.FC = () => {
  const { name, logo, tagline, description } = RESTAURANT_INFO;
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 20);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 pb-5 pt-5 text-center sm:pb-7 sm:pt-7">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
          <Sparkles className="h-3 w-3 text-slate-500" />
          <span className="text-[9px] font-bold uppercase tracking-[.18em] text-slate-500">Authentic Multi-Cuisine</span>
        </div>

        <div className={`motion-safe:animate-brand-logo-in ${entered ? '' : 'opacity-0'}`} style={{ perspective: '700px' }}>
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white shadow-sm sm:h-24 sm:w-24">
            <img src={logo} alt={`${name} restaurant logo`} width={96} height={96} loading="eager" decoding="async" className="h-full w-full object-contain p-2" />
          </div>
        </div>

        <div className={`motion-safe:animate-brand-reveal ${entered ? '' : 'opacity-0'}`}>
          <h1 className="mt-3 text-2xl font-black uppercase tracking-[-.035em] text-slate-950 sm:text-3xl">{name}</h1>
          <p className="mt-1 text-sm font-semibold text-slate-600 sm:text-base">{tagline}</p>
          {description && <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-slate-500 sm:text-sm">{description}</p>}
        </div>

        <div className="mt-3 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[.18em] text-slate-400">
          <span className="h-1.5 w-1.5 rounded-full bg-slate-900" />
          <span>Digital Menu</span><span>•</span><span>Choose a category to jump</span>
        </div>
      </div>
    </header>
  );
};
