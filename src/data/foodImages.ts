/*
 * Static-first food imagery.
 *
 * URLs are browser-fetched directly from Unsplash. No image-processing
 * request is sent through the Cloudflare Worker. The UI also provides a
 * graceful fallback when an image cannot be loaded.
 */

const images = {
  indian: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=78',
  biryani: 'https://images.unsplash.com/photo-1563379091339-03246963d29a?auto=format&fit=crop&w=1000&q=78',
  chicken: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1000&q=78',
  noodles: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=78',
  soup: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1000&q=78',
  pizza: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1000&q=78',
  burger: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=78',
  dessert: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1000&q=78',
  seafood: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?auto=format&fit=crop&w=1000&q=78',
  drinks: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1000&q=78',
} as const;

const has = (text: string, pattern: RegExp) => pattern.test(text);

/* More specific category matching must come before generic keywords. */
export const getCategoryImage = (categoryName: string, fallback?: string) => {
  const key = categoryName.trim().toLowerCase();

  if (has(key, /salad/)) return images.indian;
  if (has(key, /soup/)) return images.soup;
  if (has(key, /tandoori|starter/)) {
    return has(key, /non\s*-?veg|chicken|mutton|seafood/) ? images.chicken : images.indian;
  }
  if (has(key, /biryani/)) return images.biryani;
  if (has(key, /fried\s*rice|rice\s*varieties|rice/)) return images.biryani;
  if (has(key, /noodle|chinese/)) return images.noodles;
  if (has(key, /sea\s*food|seafood|fish|prawn|crab/)) return images.seafood;
  if (has(key, /dessert|ice\s*cream|sweet/)) return images.dessert;
  if (has(key, /drink|beverage|mocktail|juice|shake|lassi|coffee|tea|soda/)) return images.drinks;
  if (has(key, /pizza/)) return images.pizza;
  if (has(key, /burger|sandwich/)) return images.burger;

  return fallback ?? images.indian;
};

export const getFoodImage = (itemName: string, categoryName: string, fallback?: string) => {
  const text = `${itemName} ${categoryName}`.toLowerCase();

  if (has(text, /biryani|dum biryani|pulav|pulao/)) return images.biryani;
  if (has(text, /noodle|chow mein|hakka|ramen/)) return images.noodles;
  if (has(text, /soup|manchow|broth/)) return images.soup;
  if (has(text, /pizza/)) return images.pizza;
  if (has(text, /burger|sandwich/)) return images.burger;
  if (has(text, /ice cream|cake|dessert|brownie|gulab|halwa|sweet/)) return images.dessert;
  if (has(text, /prawn|prawns|fish|seafood|crab|tandoori fish/)) return images.seafood;
  if (has(text, /chicken|mutton|lamb|kebab|tikka|65|manchurian/)) return images.chicken;
  if (has(text, /drink|juice|shake|lassi|mojito|tea|coffee|soda/)) return images.drinks;

  return getCategoryImage(categoryName, fallback);
};
