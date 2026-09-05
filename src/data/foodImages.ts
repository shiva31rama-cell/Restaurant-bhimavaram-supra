/*
 * Lightweight image registry for the digital menu.
 *
 * Category imagery is stored in the repository so category navigation does
 * not depend on an external image service. Food imagery currently uses a
 * small set of stable Unsplash image URLs as fallbacks because the repository
 * does not yet contain the item-level WebP files listed in
 * food-image-checklist.csv.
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
import nonVegSoupsCategory from '../assets/categories/Screenshot 2026-09-05 111628.png';
import nonVegStartersTandooriCategory from '../assets/categories/Screenshot 2026-09-05 111931.png';
import nonVegStartersCategory from '../assets/categories/Screenshot 2026-09-05 112015.png';
import noodlesNonVegCategory from '../assets/categories/Screenshot 2026-09-05 112050.png';
import noodlesVegCategory from '../assets/categories/Screenshot 2026-09-05 112133.png';
import riceVarietiesNonVegCategory from '../assets/categories/Screenshot 2026-09-05 112244.png';
import riceVarietiesVegCategory from '../assets/categories/Screenshot 2026-09-05 112359.png';
import saladsCategory from '../assets/categories/Screenshot 2026-09-05 112510.png';
import vegSoupsCategory from '../assets/categories/Screenshot 2026-09-05 112536.png';
import vegStartersTandooriCategory from '../assets/categories/Screenshot 2026-09-05 112637.png';
import vegStartersCategory from '../assets/categories/Screenshot 2026-09-05 112705.png';

const image = (id: string, width = 720) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&fm=webp&w=${width}&q=72`;

const foodImages = {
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
  dessert: image('photo-1551024506-0bccd828d307'),
  iceCream: image('photo-1501443762994-82bd5dace89a'),
  drinks: image('photo-1544145945-f90425340c7e'),
  mocktail: image('photo-1551024709-8f23befc6f87'),
  rice: image('photo-1599043513900-ed6fe01d3833'),
} as const;

export const CATEGORY_IMAGES: Record<string, string> = {
  breads: breadsCategory,
  'chitti mutyalu rice': chittiMutyaluRiceCategory,
  desserts: dessertsCategory,
  drinks: drinksCategory,
  'fried rice non veg': friedRiceNonVegCategory,
  'fried rice veg': friedRiceVegCategory,
  'ice creams': iceCreamsCategory,
  'main course non veg': mainCourseNonVegCategory,
  'main course veg': mainCourseVegCategory,
  mocktails: mocktailsCategory,
  'non veg soups': nonVegSoupsCategory,
  'non veg starters tandoori': nonVegStartersTandooriCategory,
  'non veg starters': nonVegStartersCategory,
  'noodles non veg': noodlesNonVegCategory,
  'noodles veg': noodlesVegCategory,
  'rice varieties non veg': riceVarietiesNonVegCategory,
  'rice varieties veg': riceVarietiesVegCategory,
  salads: saladsCategory,
  'veg soups': vegSoupsCategory,
  'veg starters tandoori': vegStartersTandooriCategory,
  'veg starters': vegStartersCategory,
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
  return CATEGORY_IMAGES[key] ?? fallback ?? CATEGORY_IMAGES.salads;
};

export const getFoodImage = (
  itemName: string,
  categoryName: string,
  fallback?: string
) => {
  const text = `${itemName} ${categoryName}`.toLowerCase();

  if (/tomato soup/.test(text)) return foodImages.tomatoSoup;
  if (/sweet corn.*soup|corn soup|clear soup|hot.*sour soup|lemon.*soup|manchow|dragon soup|noodle soup|mushroom soup/.test(text)) return foodImages.soup;
  if (/soup|broth/.test(text)) return foodImages.soup;

  if (/salad|cucumber|cucumbar|carrot|tomato salad|onion salad|green salad/.test(text)) return foodImages.salad;

  if (/paneer|panner/.test(text) && /tikka|tandoori|kebab/.test(text)) return foodImages.tandoori;
  if (/paneer|panner/.test(text)) return foodImages.paneer;
  if (/gobhi|cauliflower|baby corn|mushroom|manchurian|spring roll|crispy corn|chilli gobhi|chilly paneer/.test(text)) return foodImages.paneer;

  if (/chicken 65|chkn 65/.test(text)) return foodImages.chicken65;
  if (/chicken|chkn|tandoori chicken|chicken tikka|chicken kebab|dragon chicken/.test(text)) return foodImages.chickenStarter;
  if (/mutton|lamb/.test(text)) return foodImages.mutton;
  if (/prawn|prawns|shrimp/.test(text)) return foodImages.prawns;
  if (/fish|sea food|seafood|crab|pomfret|vanjaram/.test(text)) return foodImages.fish;

  if (/biryani|dum biryani|pulav|pulao/.test(text)) return foodImages.biryani;
  if (/fried rice/.test(text)) return foodImages.friedRice;
  if (/noodle|noodles|chow mein|hakka/.test(text)) return foodImages.noodles;
  if (/rice|jeera rice|steamed rice|lemon rice|chitti/.test(text)) return foodImages.rice;
  if (/roti|naan|butter naan|kulcha|paratha|bread|chapati|pulka/.test(text)) return foodImages.roti;

  if (/ice cream|gelato|sorbet|scoop/.test(text)) return foodImages.iceCream;
  if (/dessert|cake|brownie|gulab|halwa|sweet|fruit salad/.test(text)) return foodImages.dessert;

  if (/mocktail|mojito/.test(text)) return foodImages.mocktail;
  if (/lassi|juice|shake|milkshake|tea|coffee|soda|drink|beverage/.test(text)) return foodImages.drinks;

  if (/curry|masala|korma|butter chicken|palak|paneer gravy/.test(text)) return foodImages.curry;

  return fallback ?? getCategoryImage(categoryName);
};
