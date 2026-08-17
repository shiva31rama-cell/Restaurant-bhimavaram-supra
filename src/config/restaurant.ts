import logoAsset from '../assets/logo/logo.png';

export interface RestaurantTheme {
  primary: string;       // Hex color for theme primary
  hover: string;         // Hex color for hover states
  light: string;         // Hex color for light background accents/badges
}

export interface RestaurantConfig {
  name: string;
  logo: string;          // Imported asset logo
  tagline: string;
  description: string;
  address: string;
  phone?: string;
  instagramUrl?: string;
  currencySymbol: string;
  currencyCode: string;
  openingHours?: string;
  theme: RestaurantTheme;
}

export const RESTAURANT_INFO: RestaurantConfig = {
  name: "EMBER & SPICE",
  logo: logoAsset,
  tagline: "Good food. Warm moments.",
  description: "Experience authentic Indian flavors crafted with fresh ground spices, slow-cooked goodness, and warm culinary tradition.",
  address: "12, Gourmet Boulevard, Sector 5, HSR Layout, Bengaluru",
  phone: "+91 98765 43210",
  instagramUrl: "https://instagram.com/emberandspice.sample",
  currencySymbol: "₹",
  currencyCode: "INR",
  openingHours: "12:00 PM - 11:00 PM",
  theme: {
    primary: "#b45309",       // Rich Warm Amber
    hover: "#92400e",         // Deep Amber
    light: "#fffbeb",         // Soft Warm Cream
  }
};
