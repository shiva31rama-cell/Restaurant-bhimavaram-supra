import React, { useEffect, useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurant';

export const RestaurantHeader: React.FC = () => {
  const { name, tagline, phone, googleMapsUrl, instagramUrl, facebookUrl, logo } = RESTAURANT_INFO;
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 20);
    return () => window.clearTimeout(timer);
  }, []);

  const handleLogoError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    image.onerror = null;
    image.src = '/suprabhath-logo.png';
  };

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-[#eadfd7] bg-white/98 shadow-[0_2px_12px_rgba(91,45,27,.07)] backdrop-blur-md">
      <div className="mx-auto flex h-[58px] max-w-5xl items-center justify-between gap-3 px-4 sm:px-5">
        <a href="#top" className="flex min-w-0 items-center gap-2.5" aria-label={`${name} home`}>
          <div className={`h-10 w-10 shrink-0 overflow-hidden bg-white ${entered ? 'motion-safe:animate-brand-logo-in' : 'opacity-0'}`}>
            <img src={logo} onError={handleLogoError} alt={`${name} restaurant logo`} className="h-full w-full object-contain" width={40} height={40} />
          </div>
          <div className="min-w-0 leading-none">
            <div className="font-display truncate text-[19px] font-bold tracking-tight text-[#c33a22] sm:text-[21px]">Suprabhath</div>
            <div className="mt-1 hidden text-[7px] font-semibold uppercase tracking-[.14em] text-[#8e6d5e] sm:block">Multi Cuisine Restaurant</div>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          <a href="#top" className="nav-link">Home</a>
          <a href="#menu" className="nav-link nav-link-active">Menu</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {instagramUrl && (
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Suprabhath on Instagram" className="inline-flex h-8 items-center justify-center rounded-full border border-[#e7d4c9] bg-white px-2.5 text-[9px] font-semibold text-[#674c40] transition hover:border-[#c94a2b] hover:text-[#c33a22] sm:px-3 sm:text-[10px]">
              Instagram
            </a>
          )}
          {facebookUrl && (
            <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Suprabhath on Facebook" className="inline-flex h-8 items-center justify-center rounded-full border border-[#e7d4c9] bg-white px-2.5 text-[9px] font-semibold text-[#674c40] transition hover:border-[#c94a2b] hover:text-[#c33a22] sm:px-3 sm:text-[10px]">
              Facebook
            </a>
          )}
          {phone && <a href={`tel:${phone}`} className="hidden h-8 items-center gap-1.5 rounded-lg border border-[#e7d4c9] bg-white px-3 text-[11px] font-semibold text-[#674c40] transition hover:border-[#c94a2b] sm:inline-flex"><Phone className="h-3.5 w-3.5" /> Call Us</a>}
          {googleMapsUrl && <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#c93225] px-3.5 text-[11px] font-bold text-white shadow-sm transition hover:bg-[#a9241b]"><MapPin className="h-3.5 w-3.5" /> Find Us</a>}
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-4 pb-1 text-center text-[8px] font-medium text-[#9d7a6b] md:hidden">{tagline}</div>
    </header>
  );
};
