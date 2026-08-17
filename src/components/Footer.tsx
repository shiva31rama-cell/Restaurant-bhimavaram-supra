import React from 'react';
import { RESTAURANT_INFO } from '../config/restaurant';

export const Footer: React.FC = () => {
  const { name, tagline, address } = RESTAURANT_INFO;

  return (
    <footer className="w-full bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-800/80 py-8 px-4 mt-8 text-center">
      <div className="max-w-2xl mx-auto flex flex-col items-center select-none">
        <span className="text-sm font-extrabold text-zinc-850 dark:text-zinc-100 uppercase tracking-widest">
          {name}
        </span>
        <span className="text-xs italic text-brand-primary font-semibold mt-1">
          {tagline}
        </span>
        
        {address && (
          <p className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-4 max-w-xs leading-normal">
            {address}
          </p>
        )}

        {/* Subtle Developer/System Credit */}
        <div className="text-[9px] text-zinc-350 dark:text-zinc-700 mt-6 pt-4 border-t border-zinc-200/40 dark:border-zinc-900/60 w-full">
          Powered by Static QR Menu Template &bull; &copy; {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
};
