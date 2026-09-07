const biryani = 'https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=900&q=82';
const soup = 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=82';
const tandoori = 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=82';
const indianFood = 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=82';
const naan = 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=82';

const categoryImages: Array<[string[], string]> = [
  [['biryani', "biryani's"] , biryani],
  [['non veg soups', 'veg soups', 'soup'], soup],
  [['tandoori starter', 'veg tandoori starter', 'tandoori'], tandoori],
  [['veg starters', 'non veg starters', 'starters'], indianFood],
  [['roti & nons', 'roti', 'naan'], naan],
  [['veg friedrice', 'non veg friedrice', 'friedrice', 'fried rice'], indianFood],
  [['noodles'], indianFood],
  [['veg curries', 'non veg curries', 'curries'], indianFood],
];

const normalize = (value: string) => value.trim().toLowerCase().replace(/[—–-]/g, ' ').replace(/\s+/g, ' ').trim();

export const getCategoryImage = (category: string) => {
  const key = normalize(category);
  const match = categoryImages.find(([aliases]) => aliases.some((alias) => key === alias || key.includes(alias)));
  return match?.[1] ?? biryani;
};
