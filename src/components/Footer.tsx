import React from 'react';

import {
  Clock3,
  MapPin,
  Phone,
  Navigation,
} from 'lucide-react';

import { RESTAURANT_INFO } from '../config/restaurant';

export const Footer: React.FC = () => {
  const {
    name,
    tagline,
    description,
    address,
    phone,
    secondaryPhone,
    openingHours,
    googleMapsUrl,
  } = RESTAURANT_INFO;

  return (
    <footer className="mt-8 w-full border-t border-white/[0.07] bg-[#0d0d0d]">

      {/* ========================================================
          RESTAURANT INFORMATION
          ======================================================== */}

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-12">

        {/* ======================================================
            RESTAURANT BRAND
            ====================================================== */}

        <div className="text-center">

          <h2 className="text-xl font-black tracking-[0.12em] text-white sm:text-2xl">
            {name}
          </h2>

          <p className="mt-1 text-xs font-semibold italic text-brand-primary sm:text-sm">
            {tagline}
          </p>

          {description && (
            <p className="mx-auto mt-4 max-w-xl text-xs leading-5 text-zinc-500 sm:text-sm sm:leading-6">
              {description}
            </p>
          )}

        </div>

        {/* ======================================================
            LOCATION CARD
            ====================================================== */}

        <div className="mt-8 overflow-hidden rounded-3xl border border-white/[0.07] bg-[#151515]">

          {/* ====================================================
              LOCATION IMAGE / MAP VISUAL
              ==================================================== */}

          {googleMapsUrl ? (
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Suprabath Restaurant location in Google Maps"
              className="group relative block h-52 overflow-hidden bg-[#202020] focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-inset sm:h-64"
            >

              {/* Map-style background */}

              <div
                className="absolute inset-0 opacity-70 transition-transform duration-700 group-hover:scale-105"
                style={{
                  backgroundImage: `
                    linear-gradient(
                      rgba(255,255,255,0.035) 1px,
                      transparent 1px
                    ),
                    linear-gradient(
                      90deg,
                      rgba(255,255,255,0.035) 1px,
                      transparent 1px
                    ),
                    radial-gradient(
                      circle at 50% 50%,
                      rgba(198,40,40,0.22),
                      transparent 30%
                    )
                  `,
                  backgroundSize:
                    '36px 36px, 36px 36px, 100% 100%',
                }}
                aria-hidden="true"
              />

              {/* Road lines */}

              <div
                className="absolute left-[-10%] top-[52%] h-[3px] w-[120%] rotate-[-12deg] bg-white/[0.07]"
                aria-hidden="true"
              />

              <div
                className="absolute left-[-10%] top-[68%] h-[2px] w-[120%] rotate-[18deg] bg-white/[0.05]"
                aria-hidden="true"
              />

              <div
                className="absolute left-[15%] top-[-20%] h-[2px] w-[110%] rotate-[55deg] bg-white/[0.04]"
                aria-hidden="true"
              />

              {/* Location marker */}

              <div className="absolute inset-0 flex items-center justify-center">

                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-brand-primary/30 bg-brand-primary/10 shadow-2xl shadow-brand-primary/20 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">

                  <MapPin className="h-8 w-8 fill-brand-primary text-brand-primary" />

                  <span
                    className="absolute inset-0 animate-ping rounded-full border border-brand-primary/30"
                    aria-hidden="true"
                  />

                </div>

              </div>

              {/* Click indicator */}

              <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-[9px] font-black uppercase tracking-wider text-white backdrop-blur-xl">
                Open in Google Maps
              </div>

              {/* Location label */}

              <div className="absolute bottom-4 left-4 right-4">

                <div className="rounded-2xl border border-white/10 bg-black/60 px-4 py-3 backdrop-blur-xl transition-colors duration-300 group-hover:bg-black/70">

                  <p className="text-[9px] font-black uppercase tracking-[0.16em] text-brand-primary">
                    Restaurant Location
                  </p>

                  <p className="mt-1 text-xs font-bold leading-5 text-white">
                    Balusumoodi, Bhimavaram
                  </p>

                </div>

              </div>

            </a>
          ) : (
            <div className="relative h-52 bg-[#202020] sm:h-64">
              <div className="absolute inset-0 flex items-center justify-center">
                <MapPin className="h-10 w-10 text-zinc-600" />
              </div>
            </div>
          )}

          {/* ====================================================
              ADDRESS
              ==================================================== */}

          <div className="p-5 sm:p-6">

            <div className="flex gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">

                <MapPin className="h-5 w-5" />

              </div>

              <div className="min-w-0">

                <p className="text-[9px] font-black uppercase tracking-[0.16em] text-zinc-600">
                  Address
                </p>

                <p className="mt-1 text-sm leading-6 text-zinc-300">
                  {address}
                </p>

              </div>

            </div>

            {/* ==================================================
                GOOGLE MAPS BUTTON
                ================================================== */}

            {googleMapsUrl && (
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-brand-primary text-sm font-black text-white shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-primary-hover focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 focus:ring-offset-[#151515]"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
            )}

          </div>

        </div>

        {/* ======================================================
            CONTACT + OPENING HOURS
            ====================================================== */}

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">

          {/* ====================================================
              PHONE
              ==================================================== */}

          <div className="rounded-2xl border border-white/[0.07] bg-[#151515] p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">

                <Phone className="h-5 w-5" />

              </div>

              <div>

                <p className="text-[9px] font-black uppercase tracking-[0.16em] text-zinc-600">
                  Contact
                </p>

                <p className="mt-1 text-sm font-bold text-white">
                  Call Restaurant
                </p>

              </div>

            </div>

            <div className="mt-4 flex flex-col gap-2">

              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-sm font-bold text-zinc-300 transition-colors hover:bg-white/[0.07] hover:text-white"
                >
                  {phone}
                </a>
              )}

              {secondaryPhone && (
                <a
                  href={`tel:${secondaryPhone}`}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-sm font-bold text-zinc-300 transition-colors hover:bg-white/[0.07] hover:text-white"
                >
                  {secondaryPhone}
                </a>
              )}

            </div>

          </div>

          {/* ====================================================
              OPENING HOURS
              ==================================================== */}

          <div className="rounded-2xl border border-white/[0.07] bg-[#151515] p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">

                <Clock3 className="h-5 w-5" />

              </div>

              <div>

                <p className="text-[9px] font-black uppercase tracking-[0.16em] text-zinc-600">
                  Opening Hours
                </p>

                <p className="mt-1 text-sm font-bold text-white">
                  Every Day
                </p>

              </div>

            </div>

            {openingHours && (
              <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3">

                <p className="text-sm font-bold leading-6 text-zinc-300">
                  {openingHours}
                </p>

              </div>
            )}

          </div>

        </div>

        {/* ======================================================
            FOOTER CREDIT
            ====================================================== */}

        <div className="mt-8 border-t border-white/[0.06] pt-5 text-center">

          <p className="text-[9px] font-medium tracking-wide text-zinc-700">
            Powered by Static QR Menu Template
            &bull;
            &copy; {new Date().getFullYear()}
          </p>

        </div>

      </div>

    </footer>
  );
};