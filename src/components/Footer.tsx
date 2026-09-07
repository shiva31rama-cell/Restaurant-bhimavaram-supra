import React from 'react';
import { Clock3, MapPin, Navigation, Phone, Mail } from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurant';

interface FooterProps { logoOverride?: string; }

export const Footer: React.FC<FooterProps> = () => {
  const { name, tagline, address, phone, secondaryPhone, email, openingHours, googleMapsUrl } = RESTAURANT_INFO;
  return (
    <footer id="contact" className="border-t border-[#eadfd7] bg-white">
      <section className="border-y border-[#eadfd7] bg-[#fff8f0] px-5 py-7 text-center sm:py-9">
        <div className="mx-auto grid h-28 w-28 place-items-center rounded-full border-4 border-[#D99A32] bg-[#8F241B] text-5xl font-black text-white shadow-lg sm:h-32 sm:w-32">B</div>
        <p className="mt-4 text-[10px] font-bold uppercase tracking-[.22em] text-[#8F241B]">{tagline}</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-[#3b2922] sm:text-4xl">Taste the {name} Difference</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#8c6d5f]">Explore the full menu, choose your favourites and enjoy freshly prepared food.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {phone && <a href={`tel:${phone}`} className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#8F241B] px-5 text-xs font-bold text-white shadow-sm"><Phone className="h-3.5 w-3.5" /> Call Us</a>}
          {googleMapsUrl && <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#e2cfc4] bg-white px-5 text-xs font-bold text-[#704f43]"><Navigation className="h-3.5 w-3.5" /> Find Us</a>}
        </div>
      </section>
      <div className="mx-auto max-w-4xl px-5 py-8 sm:px-6 sm:py-9">
        <div id="about" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div><div className="grid h-20 w-20 place-items-center rounded-full bg-[#8F241B] text-3xl font-black text-white shadow-md">B</div><h3 className="mt-3 font-display text-xl font-bold text-[#8F241B]">{name}</h3><p className="mt-2 text-xs leading-5 text-[#84675a]">{tagline}. Authentic flavours and generous portions.</p></div>
          <div><h4 className="font-display text-sm font-bold text-[#3b2922]">Quick Links</h4><div className="mt-3 space-y-2 text-xs text-[#806356]"><a className="block hover:text-[#8F241B]" href="#top">Home</a><a className="block hover:text-[#8F241B]" href="#menu">Menu</a><a className="block hover:text-[#8F241B]" href="#about">About Us</a><a className="block hover:text-[#8F241B]" href="#contact">Contact</a></div></div>
          <div><h4 className="font-display text-sm font-bold text-[#3b2922]">Contact Info</h4><div className="mt-3 space-y-2.5 text-xs text-[#806356]"><p className="flex gap-2"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8F241B]" />{address}</p>{phone && <a className="flex gap-2 hover:text-[#8F241B]" href={`tel:${phone}`}><Phone className="h-3.5 w-3.5 shrink-0 text-[#8F241B]" />{phone}</a>}{secondaryPhone && <a className="flex gap-2 hover:text-[#8F241B]" href={`tel:${secondaryPhone}`}><Phone className="h-3.5 w-3.5 shrink-0 text-[#8F241B]" />{secondaryPhone}</a>}{email && <a className="flex gap-2 break-all hover:text-[#8F241B]" href={`mailto:${email}`}><Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8F241B]" />{email}</a>}</div></div>
          <div><h4 className="font-display text-sm font-bold text-[#3b2922]">Opening Hours</h4><p className="mt-3 flex gap-2 text-xs leading-5 text-[#806356]"><Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8F241B]" />{openingHours ?? 'Please check with the restaurant'}</p></div>
        </div>
        <div className="mt-8 border-t border-[#eadfd7] pt-4 text-center text-[9px] text-[#a68a7c]">© {new Date().getFullYear()} {name}. All rights reserved.</div>
      </div>
    </footer>
  );
};
