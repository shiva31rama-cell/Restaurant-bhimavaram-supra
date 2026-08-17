import { useEffect } from 'react';
import { RestaurantHeader } from './components/RestaurantHeader';
import { CategoryNavigation } from './components/CategoryNavigation';
import { MenuSection } from './components/MenuSection';
import { Footer } from './components/Footer';
import { RESTAURANT_INFO } from './config/restaurant';
import { MENU_DATA } from './data/menu';

function App() {
  // Dynamically inject configuration theme colors into CSS variables on mount
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', RESTAURANT_INFO.theme.primary);
    root.style.setProperty('--color-primary-hover', RESTAURANT_INFO.theme.hover);
    root.style.setProperty('--color-primary-light', RESTAURANT_INFO.theme.light);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col items-center">
      {/* 
        Desktop Centered Content Wrapper:
        - Mobile: Full width (w-full)
        - Desktop: Max-width (max-w-4xl), centered with thin borders, matching a premium site layout.
      */}
      <div className="w-full max-w-4xl bg-white dark:bg-zinc-900 min-h-screen flex flex-col border-x border-zinc-100 dark:border-zinc-800/80 shadow-md md:my-6 md:min-h-[calc(100vh-3rem)] md:rounded-2xl overflow-hidden">
        
        {/* Restaurant Header */}
        <RestaurantHeader />

        {/* Sticky Category Navigation */}
        <CategoryNavigation categories={MENU_DATA} />

        {/* Menu Grid Items */}
        <main className="flex-1 bg-white dark:bg-zinc-900 py-2">
          {MENU_DATA.map((category) => (
            <MenuSection key={category.id} category={category} />
          ))}
        </main>

        {/* Footer */}
        <Footer />
        
      </div>
    </div>
  );
}

export default App;
