import React from 'react';
import { Clock3, MapPin, Navigation, Phone, Share2 } from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurant';

export const Footer: React.FC = () => {
  const { name, tagline, address, phone, secondaryPhone, openingHours, googleMapsUrl } = RESTAURANT_INFO;

  const handleShare = async () => {
    const data = { title: `${name} - Digital Menu`, text: `${name} — ${tagline}`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else if (navigator.clipboard) await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Sharing was cancelled or unavailable.
    }
  };

  return (
    <footer className="border-t border-white/[0.06] bg-[#090909]">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 sm:pb-12">
        <div className="mb-7 text-center">
          <p className="text-[8px] font-black uppercase tracking-[0.24em] text-brand-primary">Visit & connect</p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-white">{name}</h2>
          <p className="mt-1 text-xs font-semibold italic text-zinc-500">{tagline}</p>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-primary/[0.08] text-brand-primary"><MapPin className="h-4 w-4" /></span>
              <div><p className="text-[8px] font-black uppercase tracking-[0.18em] text-zinc-600">Location</p><p className="mt-1 text-[11px] leading-5 text-zinc-400">{address}</p></div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-primary/[0.08] text-brand-primary"><Clock3 className="h-4 w-4" /></span>
              <div><p className="text-[8px] font-black uppercase tracking-[0.18em] text-zinc-600">Hours</p><p className="mt-1 text-[11px] font-bold leading-5 text-zinc-300">{openingHours ?? 'Contact restaurant'}</p></div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-primary/[0.08] text-brand-primary"><Phone className="h-4 w-4" /></span>
              <div><p className="text-[8px] font-black uppercase tracking-[0.18em] text-zinc-600">Contact</p>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-bold text-zinc-300">
                  {phone && <a href={`tel:${phone}`} className="hover:text-white">{phone}</a>}
                  {secondaryPhone && <a href={`tel:${secondaryPhone}`} className="hover:text-white">{secondaryPhone}</a>}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          {phone && <a href={`tel:${phone}`} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 text-xs font-black uppercase tracking-wider text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-brand-primary-hover"><Phone className="h-4 w-4" /> Call Restaurant</a>}
          {googleMapsUrl && <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-6 text-xs font-black uppercase tracking-wider text-zinc-300 transition hover:bg-white/[0.07] hover:text-white"><Navigation className="h-4 w-4" /> Directions</a>}
          <button type="button" onClick={handleShare} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-6 text-xs font-black uppercase tracking-wider text-zinc-300 transition hover:bg-white/[0.07] hover:text-white"><Share2 className="h-4 w-4" /> Share Menu</button>
        </div>

        {googleMapsUrl && <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-[0.18em] text-zinc-600 hover:text-brand-primary"><MapPin className="h-3.5 w-3.5" /> View restaurant location <Navigation className="h-3 w-3" /></a>}

        <div className="mt-8 border-t border-white/[0.05] pt-5 text-center text-[8px] font-medium tracking-wide text-zinc-700">
          Suprabhath Digital Menu • © {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
};
