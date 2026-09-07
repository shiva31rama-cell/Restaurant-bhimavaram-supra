export interface RestaurantTheme { primary: string; hover: string; light: string; accent: string; pageBackground: string; surface: string; }
export interface RestaurantConfig {
  name: string; logo: string; specialLogo: string; tagline: string; description: string; address: string; phone?: string; secondaryPhone?: string; email?: string;
  instagramUrl?: string; facebookUrl?: string; googleMapsUrl?: string; currencySymbol: string; currencyCode: string; openingHours?: string;
  specialItemIds: string[]; theme: RestaurantTheme;
}

export const RESTAURANT_INFO: RestaurantConfig = {
  name: 'BIRYANI SPOT',
  logo: '',
  specialLogo: '',
  tagline: 'Biryani • Tandoori • Starters • Curries',
  description: 'Digital menu for Biryani Spot — serving biryani, tandoori starters, veg and non-veg favourites.',
  address: 'Restaurant address to be confirmed',
  currencySymbol: '₹',
  currencyCode: 'INR',
  openingHours: 'Opening hours to be confirmed',
  specialItemIds: ['biryani-spot-special-biryani', 'chicken-dum-biryani', 'tandoori-chicken', 'chicken-majesty', 'paneer-tikka', 'butter-chicken'],
  theme: { primary: '#8F241B', hover: '#711B15', light: '#FFF5ED', accent: '#D99A32', pageBackground: '#FFFDF9', surface: '#FFFFFF' },
};
