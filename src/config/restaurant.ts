import logoAsset from '../assets/logo/suprabhath-logo.png';

export interface RestaurantTheme { primary: string; hover: string; light: string; accent: string; pageBackground: string; surface: string; }
export interface RestaurantConfig {
  name: string; logo: string; specialLogo: string; tagline: string; description: string; address: string; phone?: string; secondaryPhone?: string; email?: string;
  instagramUrl?: string; facebookUrl?: string; googleMapsUrl?: string; currencySymbol: string; currencyCode: string; openingHours?: string;
  specialItemIds: string[]; theme: RestaurantTheme;
}

export const RESTAURANT_INFO: RestaurantConfig = {
  name: 'SUPRABHATH',
  logo: logoAsset,
  // Production welcome-page brand lockup. Keep this filename for the supplied full logo asset.
  specialLogo: '/suprabhath-special-logo.png',
  tagline: 'The Multi Cuisine Food Mansion',
  description: 'Explore authentic and delicious multi-cuisine food in Bhimavaram.',
  address: '3-1-87, Beside Kishore Petrol Bunk, Undi Road, Bhimavaram - 534202, West Godavari Dist, Andhra Pradesh.',
  phone: '7799066644', secondaryPhone: '8816222239', email: 'suprabhathfoods@gmail.com',
  instagramUrl: 'https://www.instagram.com/suprabhaathfoods/', facebookUrl: 'https://www.facebook.com/Suprabhaath/',
  googleMapsUrl: 'https://www.google.com/maps/place/Suprabath+Restaurant/@16.5453424,81.5179814,17z/',
  currencySymbol: '₹', currencyCode: 'INR', openingHours: 'Monday – Sunday: 11:00 AM – 11:00 PM',
  specialItemIds: [
    'tandoori-vanjaram',
    'chicken-tikka',
    'unique-chicken',
    'dragon-chicken',
    'dilkush-biryani',
    'chitti-mutyalu-chicken-bir',
    'apricot-delight',
    'kurranika-mitta-with-icecream',
  ],
  theme: { primary: '#BD3024', hover: '#A5241B', light: '#FFF7F2', accent: '#EF7B2B', pageBackground: '#FFFFFF', surface: '#FFFFFF' },
};
