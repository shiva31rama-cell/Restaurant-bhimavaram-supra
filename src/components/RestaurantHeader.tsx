import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurant';

export const RestaurantHeader: React.FC = () => {
  const { name, tagline, phone, googleMapsUrl } = RESTAURANT_INFO;
  return (
    <header id="top" className="sticky top-0 z-50 border-b border-[#eadfd7] bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-[62px] max-w-5xl items-center justify-between gap-3 px-4 sm:px-5">
        <a href="#top" className="flex min-w-0 items-center gap-2.5" aria-label={`${name} home`}>
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#8F241B] text-lg font-black text-white shadow-md">B</div>
          <div className="min-w-0 leading-none">
            <div className="font-display truncate text-[19px] font-bold tracking-tight text-[#8F241B] sm:text-[21px]">{name}</div>
            <div className="mt-1 hidden text-[7px] font-semibold uppercase tracking-[.14em] text-[#8e6d5e] sm:block">{tagline}</div>
          </div>
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          <a href="#top" className="nav-link">Home</a><a href="#menu" className="nav-link nav-link-active">Menu</a><a href="#about" className="nav-link">About</a><a href="#contact" className="nav-link">Contact</a>
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {phone && <a href={`tel:${phone}`} className="hidden h-8 items-center gap-1.5 rounded-lg border border-[#e7d4c9] bg-white px-3 text-[11px] font-semibold text-[#674c40] sm:inline-flex"><Phone className="h-3.5 w-3.5" /> Call</a>}
          {googleMapsUrl && <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#8F241B] px-3.5 text-[11px] font-bold text-white shadow-sm"><MapPin className="h-3.5 w-3.5" /> Find Us</a>}
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-4 pb-1 text-center text-[8px] font-medium text-[#9d7a6b] md:hidden">{tagline}</div>
    </header>
  );
};
