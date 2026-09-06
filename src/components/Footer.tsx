import React from 'react';
import { Clock3, MapPin, Navigation, Phone, Instagram, Facebook } from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurant';

export const Footer: React.FC = () => {
  const { name, tagline, address, phone, secondaryPhone, openingHours, googleMapsUrl } = RESTAURANT_INFO;
  return (
    <footer id="contact" className="bg-white">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#b92124] via-[#d94228] to-[#f48a20] px-5 py-14 text-center text-white">
        <div className="absolute -left-12 top-6 h-28 w-28 rounded-full border-2 border-white/10" />
        <div className="absolute -right-8 bottom-4 h-24 w-24 rounded-full border-2 border-white/10" />
        <h2 className="font-display text-3xl font-bold sm:text-4xl">Ready to Experience Authentic Flavors?</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-white/90">Visit Suprabhath for a memorable multi-cuisine dining experience in Bhimavaram.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {phone && <a href={`tel:${phone}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#9f2a21] shadow-sm"><Phone className="h-4 w-4" /> Call to Reserve</a>}
          {googleMapsUrl && <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#9f2a21] shadow-sm"><Navigation className="h-4 w-4" /> Get Directions</a>}
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6">
        <div id="about" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div><h3 className="font-display text-xl font-bold text-[#c33a22]">{name}</h3><p className="mt-3 text-sm leading-6 text-[#84675a]">{tagline}. Authentic flavours, generous portions and a warm family dining experience.</p><div className="mt-4 flex gap-2"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#fff0e8] text-[#bd3525]"><Facebook className="h-4 w-4" /></span><span className="grid h-9 w-9 place-items-center rounded-full bg-[#fff0e8] text-[#bd3525]"><Instagram className="h-4 w-4" /></span></div></div>
          <div><h4 className="font-display text-base font-bold text-[#3b2922]">Quick Links</h4><div className="mt-3 space-y-2 text-sm text-[#806356]"><a className="block hover:text-[#bd3525]" href="#top">Home</a><a className="block hover:text-[#bd3525]" href="#menu">Menu</a><a className="block hover:text-[#bd3525]" href="#about">About Us</a><a className="block hover:text-[#bd3525]" href="#contact">Contact</a></div></div>
          <div><h4 className="font-display text-base font-bold text-[#3b2922]">Contact Info</h4><div className="mt-3 space-y-3 text-sm text-[#806356]"><p className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c13a25]" />{address}</p>{phone && <a className="flex gap-2 hover:text-[#bd3525]" href={`tel:${phone}`}><Phone className="h-4 w-4 shrink-0 text-[#c13a25]" />{phone}</a>}{secondaryPhone && <a className="flex gap-2 hover:text-[#bd3525]" href={`tel:${secondaryPhone}`}><Phone className="h-4 w-4 shrink-0 text-[#c13a25]" />{secondaryPhone}</a>}</div></div>
          <div><h4 className="font-display text-base font-bold text-[#3b2922]">Opening Hours</h4><p className="mt-3 flex gap-2 text-sm leading-6 text-[#806356]"><Clock3 className="mt-1 h-4 w-4 shrink-0 text-[#c13a25]" />{openingHours ?? 'Monday – Sunday'}</p></div>
        </div>
        <div className="mt-8 border-t border-[#eadfd7] pt-5 text-center text-[10px] text-[#a68a7c]">© {new Date().getFullYear()} Suprabhath Multi Cuisine Restaurant. All rights reserved.</div>
      </div>
    </footer>
  );
};
