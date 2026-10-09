import React, { useEffect, useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { RESTAURANT_INFO } from "../config/restaurant";
import wordmark from "../assets/suprabhath-wordmark.png";

const InstagramIcon: React.FC<{ className?: string }> = ({
  className = "h-4 w-4",
}) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <rect
      x="3"
      y="3"
      width="18"
      height="18"
      rx="5"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
  </svg>
);
const FacebookIcon: React.FC<{ className?: string }> = ({
  className = "h-4 w-4",
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.7-1.6h1.7V3.8c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V10H7v3h2.9v8h3.6Z" />
  </svg>
);

export const RestaurantHeader: React.FC = () => {
  const {
    name,
    tagline,
    phone,
    googleMapsUrl,
    instagramUrl,
    facebookUrl,
    logo,
  } = RESTAURANT_INFO;
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 20);
    return () => window.clearTimeout(timer);
  }, []);
  const handleLogoError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    image.onerror = null;
    image.src = "/suprabhath-logo.png";
  };

  return (
    <header
      id="top"
      className="sticky top-0 z-50 border-b border-[#eadfd7] bg-white/98 shadow-[0_2px_12px_rgba(91,45,27,.07)]"
    >
      <div className="mx-auto flex min-h-[64px] max-w-5xl items-center gap-1 px-1.5 py-1.5 min-[360px]:px-2 sm:min-h-[74px] sm:gap-3 sm:px-5">
        <a
          href="#top"
          className="flex min-w-0 flex-1 items-center gap-1 sm:flex-none sm:gap-2.5"
          aria-label={`${name} home`}
        >
          <div
            className={`relative h-9 w-9 shrink-0 rounded-full bg-white p-[2px] ring-1 ring-[#eadfd7] shadow-[0_3px_7px_rgba(91,45,27,.20),inset_0_1px_2px_rgba(255,255,255,.95)] sm:h-10 sm:w-10 ${entered ? "motion-safe:animate-brand-logo-in" : "opacity-0"}`}
          >
            <div className="h-full w-full overflow-hidden rounded-full bg-[#fff7d0] shadow-[inset_0_1px_3px_rgba(91,45,27,.16)]">
              <img
                src={logo}
                onError={handleLogoError}
                alt={`${name} restaurant logo`}
                className="h-full w-full rounded-full object-cover"
                width={40}
                height={40}
              />
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3px] rounded-full border border-white/45"
            />
          </div>
          <div className="min-w-0 max-w-[112px] flex-1 leading-none min-[360px]:max-w-[148px] min-[390px]:max-w-[160px] sm:max-w-[210px]">
            <img
              src={wordmark}
              alt="Suprabhath"
              className="header-wordmark-image block h-auto w-[clamp(72px,27vw,108px)] max-w-full object-contain object-left min-[360px]:w-[118px] sm:w-[175px] md:w-[195px]"
            />
            <div className="mt-0.5 truncate text-[7px] font-semibold leading-3 text-[#8e6d5e] min-[360px]:text-[8px] sm:mt-1 sm:text-[9px]">
              {tagline}
            </div>
          </div>
        </a>
        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary navigation"
        >
          <a href="#top" className="nav-link">
            Home
          </a>
          <a href="#menu" className="nav-link nav-link-active">
            Menu
          </a>
          <a href="#about" className="nav-link">
            About
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {phone && (
            <a
              href={`tel:${phone}`}
              className="hidden h-8 items-center gap-1.5 rounded-lg border border-[#e7d4c9] bg-white px-3 text-[11px] font-semibold text-[#674c40] transition hover:border-[#c94a2b] hover:text-[#c33a22]"
              aria-label="Call Suprabhath"
            >
              <Phone className="h-3.5 w-3.5" /> Call Us
            </a>
          )}
          {googleMapsUrl && (
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#c93225] px-1.5 text-[8px] font-bold text-white shadow-sm transition hover:bg-[#a9241b] active:scale-[.97] min-[360px]:px-2 min-[360px]:text-[9px] sm:gap-1.5 sm:px-3.5 sm:text-[11px]"
              aria-label="Find Suprabhath on Google Maps"
            >
              <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> Find Us
            </a>
          )}
          {instagramUrl && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Suprabhath on Instagram"
              title="Instagram"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e7d4c9] bg-white text-[#674c40] transition hover:border-[#c94a2b] hover:text-[#c33a22] active:scale-95 max-[359px]:h-6 max-[359px]:w-6"
            >
              <InstagramIcon className="h-3.5 w-3.5 max-[359px]:h-3 max-[359px]:w-3" />
            </a>
          )}
          {facebookUrl && (
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Suprabhath on Facebook"
              title="Facebook"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e7d4c9] bg-white text-[#674c40] transition hover:border-[#c94a2b] hover:text-[#c33a22] active:scale-95 max-[359px]:h-7 max-[359px]:w-7"
            >
              <FacebookIcon className="h-3.5 w-3.5 max-[359px]:h-3 max-[359px]:w-3" />
            </a>
          )}
        </div>
      </div>
    </header>
  );
};
