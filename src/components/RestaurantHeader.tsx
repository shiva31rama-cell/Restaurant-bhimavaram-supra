import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '../config/restaurant';

const InstagramIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const RestaurantHeader: React.FC = () => {
  const { name, logo, tagline, description, address, phone, instagramUrl, openingHours } = RESTAURANT_INFO;

  // Extract Instagram handle from URL if available
  const getInstaHandle = (url?: string) => {
    if (!url) return '';
    try {
      const parts = url.replace(/\/$/, '').split('/');
      return `@${parts[parts.length - 1]}`;
    } catch {
      return 'Instagram';
    }
  };

  return (
    <header className="w-full bg-white dark:bg-zinc-900 border-b border-zinc-100 dark:border-zinc-800 px-4 py-8 md:py-12 flex flex-col items-center text-center">
      {/* Logo container */}
      <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-2 border-brand-primary p-1 bg-white shadow-sm mb-4 flex items-center justify-center">
        <img 
          src={logo} 
          alt={`${name} Logo`} 
          className="w-full h-full object-cover rounded-full" 
          loading="eager"
        />
      </div>

      {/* Restaurant Info */}
      <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-950 dark:text-white tracking-tight uppercase">
        {name}
      </h1>
      <p className="text-brand-primary font-semibold italic mt-1 text-sm md:text-base">
        {tagline}
      </p>
      
      {description && (
        <p className="text-zinc-600 dark:text-zinc-400 max-w-lg mt-3 text-xs md:text-sm leading-relaxed px-2">
          {description}
        </p>
      )}

      {/* Contact Details */}
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mt-6 text-xs md:text-sm text-zinc-500 dark:text-zinc-400 font-medium max-w-2xl px-4 border-t border-zinc-100 dark:border-zinc-800 pt-4 w-full">
        {address && (
          <div className="flex items-center gap-1.5 justify-center">
            <MapPin className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
            <span className="text-left leading-tight">{address}</span>
          </div>
        )}
        
        {phone && (
          <a href={`tel:${phone}`} className="flex items-center gap-1.5 hover:text-brand-primary transition-colors justify-center focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 rounded px-1">
            <Phone className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
            <span>{phone}</span>
          </a>
        )}

        {openingHours && (
          <div className="flex items-center gap-1.5 justify-center">
            <Clock className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
            <span>{openingHours}</span>
          </div>
        )}

        {instagramUrl && (
          <a 
            href={instagramUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1.5 hover:text-brand-primary transition-colors justify-center focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 rounded px-1"
            aria-label="Visit Instagram page"
          >
            <InstagramIcon className="w-4 h-4 text-brand-primary shrink-0" aria-hidden="true" />
            <span>{getInstaHandle(instagramUrl)}</span>
          </a>
        )}
      </div>
    </header>
  );
};
