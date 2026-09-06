import { lazy, Suspense, useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { RestaurantHeader } from './components/RestaurantHeader';
import { CategoryNavigation } from './components/CategoryNavigation';
import { MenuSection } from './components/MenuSection';
import { Footer } from './components/Footer';
import { RESTAURANT_INFO } from './config/restaurant';
import { MENU_DATA } from './data/menu';
import type { MenuItemData } from './data/menu';

const MenuItemDetails = lazy(() => import('./components/MenuItemDetails').then((module) => ({ default: module.MenuItemDetails })));
export type MenuFilter = 'all' | 'veg' | 'nonveg';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [menuFilter, setMenuFilter] = useState<MenuFilter>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItemData | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', RESTAURANT_INFO.theme.primary);
    root.style.setProperty('--color-primary-hover', RESTAURANT_INFO.theme.hover);
    root.style.setProperty('--color-primary-light', RESTAURANT_INFO.theme.light);
    root.style.setProperty('--color-accent', RESTAURANT_INFO.theme.accent);
    root.style.setProperty('--menu-bg', RESTAURANT_INFO.theme.pageBackground);
    root.style.setProperty('--menu-surface', RESTAURANT_INFO.theme.surface);
  }, []);

  const filteredCategories = useMemo(() => {
    const query = deferredSearchQuery.trim().toLowerCase();
    return MENU_DATA.map((category) => {
      const items = category.items.filter((item) => {
        const searchable = `${category.name} ${item.name} ${item.description ?? ''} ${item.badge ?? ''}`.toLowerCase();
        if (query && !searchable.includes(query)) return false;
        if (menuFilter === 'veg') return item.isVeg;
        if (menuFilter === 'nonveg') return !item.isVeg;
        return true;
      });
      return items.length ? { ...category, items } : null;
    }).filter((category): category is NonNullable<typeof category> => category !== null);
  }, [deferredSearchQuery, menuFilter]);

  const specials = useMemo(() => {
    const ids = new Set(RESTAURANT_INFO.specialItemIds);
    if (!ids.size) return [];
    return MENU_DATA.flatMap((category) => category.items.filter((item) => ids.has(item.id)));
  }, []);

  const totalVisibleItems = useMemo(() => filteredCategories.reduce((total, category) => total + category.items.length, 0), [filteredCategories]);
  const hasActiveFilter = searchQuery.trim().length > 0 || menuFilter !== 'all';

  const clearFilters = useCallback(() => { setSearchQuery(''); setMenuFilter('all'); }, []);
  const handleItemClick = useCallback((item: MenuItemData) => setSelectedItem(item), []);
  const handleCloseDetails = useCallback(() => setSelectedItem(null), []);

  useEffect(() => {
    if (!selectedItem) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = old; };
  }, [selectedItem]);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-slate-200">
      <RestaurantHeader />
      <CategoryNavigation categories={filteredCategories} searchQuery={searchQuery} onSearchChange={setSearchQuery} menuFilter={menuFilter} onFilterChange={setMenuFilter} />

      <main className="bg-white">
        {specials.length > 0 && !hasActiveFilter && (
          <section className="px-3 py-6 sm:px-5 sm:py-8 lg:px-6">
            <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-slate-500"><Sparkles className="h-4 w-4" /><span className="text-[10px] font-bold uppercase tracking-[.18em]">Restaurant specials</span></div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {specials.map((item) => <button key={item.id} type="button" onClick={() => handleItemClick(item)} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left hover:border-slate-400"><span><span className="block text-sm font-bold text-slate-900">{item.name}</span><span className="mt-0.5 block text-xs text-slate-500">{item.description}</span></span><span className="ml-3 shrink-0 text-sm font-extrabold text-slate-900">{item.price !== undefined ? `${RESTAURANT_INFO.currencySymbol}${item.price}` : item.priceLabel ?? ''}</span></button>)}
              </div>
            </div>
          </section>
        )}

        {filteredCategories.length > 0 ? (
          <div className="animate-menu-enter">
            {filteredCategories.map((category) => <MenuSection key={category.id} category={category} onItemClick={handleItemClick} />)}
          </div>
        ) : (
          <section className="flex min-h-[40vh] items-center justify-center px-5 py-16">
            <div className="text-center"><p className="text-xs font-bold uppercase tracking-[.16em] text-slate-400">Menu search</p><h2 className="mt-2 text-2xl font-black text-slate-900">No dishes found</h2><p className="mt-2 text-sm text-slate-500">Try another dish name or reset the filters.</p><button type="button" onClick={clearFilters} className="mt-5 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white">Show all dishes</button></div>
          </section>
        )}

        {hasActiveFilter && filteredCategories.length > 0 && (
          <div className="border-t border-slate-200 px-3 py-4 sm:px-5"><div className="mx-auto flex max-w-5xl items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"><p className="text-sm text-slate-500">Showing <strong className="text-slate-900">{totalVisibleItems}</strong> {totalVisibleItems === 1 ? 'dish' : 'dishes'}</p><button type="button" onClick={clearFilters} className="text-sm font-bold text-slate-900">Clear</button></div></div>
        )}
      </main>
      <Footer />

      {selectedItem && <Suspense fallback={<div className="fixed inset-0 z-[100] grid place-items-center bg-white/90" role="status"><div className="rounded-xl border border-slate-200 bg-white px-6 py-5 text-sm font-bold text-slate-900 shadow-xl">Loading dish details…</div></div>}><MenuItemDetails item={selectedItem} onClose={handleCloseDetails} /></Suspense>}
    </div>
  );
}

export default App;
