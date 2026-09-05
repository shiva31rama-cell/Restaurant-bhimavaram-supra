/*
 * Web-hosted food photography used as a lightweight visual layer.
 * Images are served directly by the browser; they are not fetched by
 * the Cloudflare Worker at runtime, so this layer does not create Worker API calls.
 */

const images = {
  indian: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=82',
  biryani: 'https://images.unsplash.com/photo-1563379091339-03246963d29a?auto=format&fit=crop&w=1200&q=82',
  chicken: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1200&q=82',
  noodles: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=82',
  soup: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1200&q=82',
  pizza: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=82',
  burger: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=82',
  dessert: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=82',
  seafood: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?auto=format&fit=crop&w=1200&q=82',
  drinks: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=82',
} as const;

export const CATEGORY_IMAGES: Record<string, string> = {
  salads: images.indian,
  soups: images.soup,
  starters: images.chicken,
  'veg starters': images.indian,
  'non veg starters': images.chicken,
  'chicken starters': images.chicken,
  'mutton starters': images.chicken,
  seafood: images.seafood,
  'sea food': images.seafood,
  biryani: images.biryani,
  rice: images.biryani,
  'fried rice': images.biryani,
  noodles: images.noodles,
  chinese: images.noodles,
  pizza: images.pizza,
  burgers: images.burger,
  burger: images.burger,
  desserts: images.dessert,
  dessert: images.dessert,
  beverages: images.drinks,
  drinks: images.drinks,
};

export const getCategoryImage = (categoryName: string, fallback?: string) => {
  const key = categoryName.trim().toLowerCase();
  return CATEGORY_IMAGES[key] ?? fallback ?? images.indian;
};

export const getFoodImage = (itemName: string, categoryName: string, fallback?: string) => {
  const text = `${itemName} ${categoryName}`.toLowerCase();

  if (/biryani|dum biryani|pulav|pulao|rice/.test(text)) return images.biryani;
  if (/noodle|chow mein|hakka|ramen/.test(text)) return images.noodles;
  if (/soup|manchow|broth/.test(text)) return images.soup;
  if (/pizza/.test(text)) return images.pizza;
  if (/burger|sandwich/.test(text)) return images.burger;
  if (/ice cream|cake|dessert|brownie|gulab|halwa|sweet/.test(text)) return images.dessert;
  if (/prawn|prawns|fish|seafood|crab|tandoori fish/.test(text)) return images.seafood;
  if (/chicken|mutton|lamb|kebab|tikka|65|manchurian/.test(text)) return images.chicken;
  if (/drink|juice|shake|lassi|mojito|tea|coffee|soda/.test(text)) return images.drinks;

  return getCategoryImage(categoryName, fallback);
};
