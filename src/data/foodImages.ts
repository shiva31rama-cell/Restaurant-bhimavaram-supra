/*
 * Static-first food imagery.
 *
 * Each URL is a direct browser request to a public image CDN. No image
 * processing or API call is routed through the Cloudflare Worker.
 * Replace these URLs with restaurant-owned WebP/AVIF assets later without
 * changing the UI or menu data model.
 */

const image = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=76`;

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
  salads: images.salad,
  'veg soups': images.soup,
  'non veg soups': images.soup,
  'veg starters': images.paneer,
  'veg starters — tandoori': images.tandoori,
  'non veg starters': images.chickenStarter,
  'non veg starters — tandoori': images.tandoori,
  breads: images.roti,
  'main course veg': images.curry,
  'main course non veg': images.chickenStarter,
  'rice varieties veg': images.rice,
  'rice varieties non veg': images.biryani,
  'fried rice veg': images.friedRice,
  'fried rice non veg': images.friedRice,
  'noodles veg': images.noodles,
  'noodles non veg': images.noodles,
  'chitti mutyalu rice': images.rice,
  desserts: images.dessert,
  'ice creams': images.iceCream,
  drinks: images.drinks,
  mocktails: images.mocktail,
};

export const getCategoryImage = (categoryName: string, fallback?: string) => {
  const key = categoryName.trim().toLowerCase();
  return CATEGORY_IMAGES[key] ?? fallback ?? images.curry;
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
