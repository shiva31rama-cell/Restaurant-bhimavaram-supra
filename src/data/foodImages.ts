/*
 * Image registry for the digital menu.
 *
 * Category imagery is imported from the repository itself. This keeps the
 * category assets inside the Vite bundle and avoids routing image requests
 * through the Cloudflare Worker.
 *
 * Food-item imagery can still use the existing static Unsplash URLs until
 * restaurant-owned item assets are added.
 */

import breadsCategory from '../assets/categories/Screenshot 2026-09-05 111012.png';
import chittiMutyaluRiceCategory from '../assets/categories/Screenshot 2026-09-05 111043.png';
import dessertsCategory from '../assets/categories/Screenshot 2026-09-05 111116.png';
import drinksCategory from '../assets/categories/Screenshot 2026-09-05 111147.png';
import friedRiceNonVegCategory from '../assets/categories/Screenshot 2026-09-05 111228.png';
import friedRiceVegCategory from '../assets/categories/Screenshot 2026-09-05 111255.png';
import iceCreamsCategory from '../assets/categories/Screenshot 2026-09-05 111340.png';
import mainCourseNonVegCategory from '../assets/categories/Screenshot 2026-09-05 111414.png';
import mainCourseVegCategory from '../assets/categories/Screenshot 2026-09-05 111513.png';
import mocktailsCategory from '../assets/categories/Screenshot 2026-09-05 111548.png';
import nonVegSoupsCategory from '../assets/categories/Screenshot 2026-09-05 111617.png';
import nonVegStartersTandooriCategory from '../assets/categories/Screenshot 2026-09-05 111647.png';
import nonVegStartersCategory from '../assets/categories/Screenshot 2026-09-05 111716.png';
import noodlesNonVegCategory from '../assets/categories/Screenshot 2026-09-05 111746.png';
import noodlesVegCategory from '../assets/categories/Screenshot 2026-09-05 111815.png';
import riceVarietiesNonVegCategory from '../assets/categories/Screenshot 2026-09-05 111845.png';
import riceVarietiesVegCategory from '../assets/categories/Screenshot 2026-09-05 111914.png';
import saladsCategory from '../assets/categories/Screenshot 2026-09-05 111944.png';
import vegSoupsCategory from '../assets/categories/Screenshot 2026-09-05 112014.png';
import vegStartersTandooriCategory from '../assets/categories/Screenshot 2026-09-05 112044.png';
import vegStartersCategory from '../assets/categories/Screenshot 2026-09-05 112114.png';

const image = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=76`;

const categoryImages = {
  breads: breadsCategory,
  'chitti-mutyalu-rice': chittiMutyaluRiceCategory,
  desserts: dessertsCategory,
  drinks: drinksCategory,
  'fried-rice-non-veg': friedRiceNonVegCategory,
  'fried-rice-veg': friedRiceVegCategory,
  'ice-creams': iceCreamsCategory,
  'main-course-non-veg': mainCourseNonVegCategory,
  'main-course-veg': mainCourseVegCategory,
  mocktails: mocktailsCategory,
  'non-veg-soups': nonVegSoupsCategory,
  'non-veg-starters-tandoori': nonVegStartersTandooriCategory,
  'non-veg-starters': nonVegStartersCategory,
  'noodles-non-veg': noodlesNonVegCategory,
  'noodles-veg': noodlesVegCategory,
  'rice-varieties-non-veg': riceVarietiesNonVegCategory,
  'rice-varieties-veg': riceVarietiesVegCategory,
  salads: saladsCategory,
  'veg-soups': vegSoupsCategory,
  'veg-starters-tandoori': vegStartersTandooriCategory,
  'veg-starters': vegStartersCategory,
} as const;

const images = {
  salad: image('photo-1546793665-c74683f339c1'),
  soup: image('photo-1547592166-23ac45744acd'),
  tomatoSoup: image('photo-1542281286-9e0a16bb7366'),
  paneer: image('photo-1601050690117-94f5f6fa8bd7'),
  tandoori: image('photo-1599487488170-d11ec9c172f0'),
  chickenStarter: image('photo-1608039829572-78524f79c4c7'),
  chicken65: image('photo-1515003197210-e0cd71810b5f'),
  mutton: image('photo-1544025162-d76694265947'),
  fish: image('photo-1510130387422-82bed34b37e9'),
  prawns: image('photo-1565680018434-b513d5e5fd47'),
  biryani: image('photo-1563379091339-03246963d29a'),
  friedRice: image('photo-1512058564366-18510be2db19'),
  noodles: image('photo-1569718212165-3a8278d5f624'),
  roti: image('photo-1593560708920-61dd98c46a4e'),
  curry: image('photo-1601050690597-df0568f70950'),
  seafood: image('photo-1544943910-4c1dc44aab44'),
  dessert: image('photo-1551024506-0bccd828d307'),
  iceCream: image('photo-1501443762994-82bd5dace89a'),
  drinks: image('photo-1544145945-f90425340c7e'),
  mocktail: image('photo-1551024709-8f23befc6f87'),
  rice: image('photo-1599043513900-ed6fe01d3833'),
} as const;

export const CATEGORY_IMAGES: Record<string, string> = {
  salads: categoryImages.salads,
  'veg soups': categoryImages['veg-soups'],
  'non veg soups': categoryImages['non-veg-soups'],
  'veg starters': categoryImages['veg-starters'],
  'veg starters — tandoori': categoryImages['veg-starters-tandoori'],
  'non veg starters': categoryImages['non-veg-starters'],
  'non veg starters — tandoori': categoryImages['non-veg-starters-tandoori'],
  breads: categoryImages.breads,
  'main course veg': categoryImages['main-course-veg'],
  'main course non veg': categoryImages['main-course-non-veg'],
  'rice varieties veg': categoryImages['rice-varieties-veg'],
  'rice varieties non veg': categoryImages['rice-varieties-non-veg'],
  'fried rice veg': categoryImages['fried-rice-veg'],
  'fried rice non veg': categoryImages['fried-rice-non-veg'],
  'noodles veg': categoryImages['noodles-veg'],
  'noodles non veg': categoryImages['noodles-non-veg'],
  'chitti mutyalu rice': categoryImages['chitti-mutyalu-rice'],
  desserts: categoryImages.desserts,
  'ice creams': categoryImages['ice-creams'],
  drinks: categoryImages.drinks,
  mocktails: categoryImages.mocktails,
};

const normalizeCategoryKey = (categoryName: string) =>
  categoryName
    .trim()
    .toLowerCase()
    .replace(/[—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const getCategoryImage = (categoryName: string, fallback?: string) => {
  const key = normalizeCategoryKey(categoryName);
  return CATEGORY_IMAGES[key] ?? fallback ?? categoryImages.salads;
};

export const getFoodImage = (
  itemName: string,
  categoryName: string,
  fallback?: string
) => {
  const text = `${itemName} ${categoryName}`.toLowerCase();

  if (/tomato soup/.test(text)) return images.tomatoSoup;
  if (/sweet corn.*soup|corn soup|clear soup|hot.*sour soup|lemon.*soup|manchow|dragon soup|noodle soup|mushroom soup/.test(text)) return images.soup;
  if (/soup|broth/.test(text)) return images.soup;

  if (/salad|cucumber|cucumbar|carrot|tomato salad|onion salad|green salad/.test(text)) return images.salad;

  if (/panner|paneer/.test(text) && /tikka|tandoori|kebab/.test(text)) return images.tandoori;
  if (/paneer|panner/.test(text)) return images.paneer;
  if (/gobhi|cauliflower|baby corn|mushroom|manchurian|spring roll|crispy corn|chilli gobhi|chilly paneer/.test(text)) return images.paneer;

  if (/chicken 65|chkn 65/.test(text)) return images.chicken65;
  if (/chicken|chkn|tandoori chicken|chicken tikka|chicken kebab|dragon chicken/.test(text)) return images.chickenStarter;
  if (/mutton|lamb/.test(text)) return images.mutton;
  if (/prawn|prawns|shrimp/.test(text)) return images.prawns;
  if (/fish|sea food|seafood|crab/.test(text)) return images.fish;

  if (/biryani|dum biryani|pulav|pulao/.test(text)) return images.biryani;
  if (/fried rice/.test(text)) return images.friedRice;
  if (/noodle|noodles|chow mein|hakka/.test(text)) return images.noodles;
  if (/rice|jeera rice|steamed rice|lemon rice|chitti/.test(text)) return images.rice;
  if (/roti|naan|butter naan|kulcha|paratha|bread|chapati/.test(text)) return images.roti;

  if (/ice cream|gelato|sorbet|scoop/.test(text)) return images.iceCream;
  if (/dessert|cake|brownie|gulab|halwa|sweet|fruit salad/.test(text)) return images.dessert;

  if (/mocktail|mojito/.test(text)) return images.mocktail;
  if (/lassi|juice|shake|milkshake|tea|coffee|soda|drink|beverage/.test(text)) return images.drinks;

  if (/curry|masala|korma|butter chicken|palak|paneer gravy/.test(text)) return images.curry;

  return getCategoryImage(categoryName, fallback);
};
