import React from 'react';
import { Clock3, MapPin, Navigation, Phone, Mail } from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurant';

interface FooterProps { logoOverride?: string; }

export const Footer: React.FC<FooterProps> = ({ logoOverride }) => {
  const { name, tagline, logo, address, phone, secondaryPhone, email, instagramUrl, facebookUrl, openingHours, googleMapsUrl } = RESTAURANT_INFO;
  const footerLogo = logoOverride ?? logo;
  const handleLogoError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    image.onerror = null;
    image.src = logo;
  };

  return (
    <footer id="contact" className="border-t border-[#eadfd7] bg-white">
      <section className="border-y border-[#eadfd7] bg-[#fffaf7] px-5 py-6 text-center sm:py-8">
        <div className="mx-auto h-32 w-32 rounded-full bg-white p-[3px] ring-1 ring-[#eadfd7] shadow-[0_5px_12px_rgba(91,45,27,.20),inset_0_1px_3px_rgba(255,255,255,.95)] sm:h-36 sm:w-36">
          <div className="h-full w-full overflow-hidden rounded-full bg-[#fff7d0] shadow-[inset_0_2px_5px_rgba(91,45,27,.16)]">
            <img src={footerLogo} onError={handleLogoError} alt={`${name} restaurant logo`} width={144} height={144} className="h-full w-full rounded-full object-cover" loading="lazy" decoding="async" />
          </div>
        </div>
        <p className="mt-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#bd3024]">Suprabhath Multi Cuisine Restaurant</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-[#3b2922] sm:text-4xl">Experience the Suprabhath Difference</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#8c6d5f]">Visit us in Bhimavaram and enjoy authentic multi-cuisine food served with care.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {phone && <a href={`tel:${phone}`} className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#bd3024] px-5 text-xs font-bold text-white shadow-sm transition hover:bg-[#a5241b]"><Phone className="h-3.5 w-3.5" /> Call Us</a>}
          {googleMapsUrl && <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#e2cfc4] bg-white px-5 text-xs font-bold text-[#704f43] transition hover:border-[#bd3024] hover:text-[#bd3024]"><Navigation className="h-3.5 w-3.5" /> Find Us</a>}
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {instagramUrl && <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-2 rounded-full border border-[#eadfd7] bg-white px-4 text-[11px] font-bold text-[#704f43] hover:border-[#bd3024] hover:text-[#bd3024]">Instagram</a>}
          {facebookUrl && <a href={facebookUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-2 rounded-full border border-[#eadfd7] bg-white px-4 text-[11px] font-bold text-[#704f43] hover:border-[#bd3024] hover:text-[#bd3024]">Facebook</a>}
          {email && <a href={`mailto:${email}`} className="inline-flex h-9 items-center gap-2 rounded-full border border-[#eadfd7] bg-white px-4 text-[11px] font-bold text-[#704f43] hover:border-[#bd3024] hover:text-[#bd3024]"><Mail className="h-3.5 w-3.5" /> Email</a>}
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-5 py-8 sm:px-6 sm:py-9">
        <div id="about" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div><div className="h-20 w-20 rounded-full bg-white p-[2px] ring-1 ring-[#eadfd7] shadow-[0_3px_8px_rgba(91,45,27,.18),inset_0_1px_2px_rgba(255,255,255,.95)] sm:h-24 sm:w-24"><div className="h-full w-full overflow-hidden rounded-full bg-[#fff7d0]"><img src={footerLogo} onError={handleLogoError} alt={`${name} logo`} width={96} height={96} className="h-full w-full rounded-full object-cover" loading="lazy" decoding="async" /></div></div><h3 className="mt-3 font-display text-xl font-bold text-[#c33a22]">{name}</h3><p className="mt-2 text-xs leading-5 text-[#84675a]">{tagline}. Authentic flavours, generous portions and a warm family dining experience.</p></div>
          <div><h4 className="font-display text-sm font-bold text-[#3b2922]">Quick Links</h4><div className="mt-3 space-y-2 text-xs text-[#806356]"><a className="block hover:text-[#bd3525]" href="#top">Home</a><a className="block hover:text-[#bd3525]" href="#menu">Menu</a><a className="block hover:text-[#bd3525]" href="#about">About Us</a><a className="block hover:text-[#bd3525]" href="#contact">Contact</a></div></div>
          <div><h4 className="font-display text-sm font-bold text-[#3b2922]">Contact Info</h4><div className="mt-3 space-y-2.5 text-xs text-[#806356]"><p className="flex gap-2"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c13a25]" />{address}</p>{phone && <a className="flex gap-2 hover:text-[#bd3525]" href={`tel:${phone}`}><Phone className="h-3.5 w-3.5 shrink-0 text-[#c13a25]" />{phone}</a>}{secondaryPhone && <a className="flex gap-2 hover:text-[#bd3525]" href={`tel:${secondaryPhone}`}><Phone className="h-3.5 w-3.5 shrink-0 text-[#c13a25]" />{secondaryPhone}</a>}{email && <a className="flex gap-2 break-all hover:text-[#bd3525]" href={`mailto:${email}`}><Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c13a25]" />{email}</a>}</div></div>
          <div><h4 className="font-display text-sm font-bold text-[#3b2922]">Opening Hours</h4><p className="mt-3 flex gap-2 text-xs leading-5 text-[#806356]"><Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c13a25]" />{openingHours ?? 'Monday – Sunday'}</p></div>
        </div>
        <div className="mt-8 border-t border-[#eadfd7] pt-4 text-center text-[9px] text-[#a68a7c]">© {new Date().getFullYear()} Suprabhath Multi Cuisine Restaurant. All rights reserved.</div>
      </div>
    </footer>
  );
};
