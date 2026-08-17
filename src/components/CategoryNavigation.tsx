import React, { useEffect, useState, useRef } from 'react';
import type { MenuCategory } from '../data/menu';

interface CategoryNavigationProps {
  categories: MenuCategory[];
}

export const CategoryNavigation: React.FC<CategoryNavigationProps> = ({ categories }) => {
  const [activeId, setActiveId] = useState<string>(categories[0]?.id || '');
  const isClickScrolling = useRef<boolean>(false);
  const navContainerRef = useRef<HTMLDivElement>(null);

  // Smooth scroll to the target section offset
  const handleCategoryClick = (id: string) => {
    isClickScrolling.current = true;
    setActiveId(id);

    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });

      // Unlock active state observer after scroll transition completes
      setTimeout(() => {
        isClickScrolling.current = false;
      }, 600);
    }

    // Scroll category navigation tab into visible window
    centerNavButton(id);
  };

  const centerNavButton = (id: string) => {
    const navItem = document.getElementById(`nav-item-${id}`);
    if (navItem && navContainerRef.current) {
      const container = navContainerRef.current;
      const navItemRect = navItem.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();

      const scrollOffset =
        navItemRect.left -
        containerRect.left -
        containerRect.width / 2 +
        navItemRect.width / 2;

      container.scrollTo({
        left: container.scrollLeft + scrollOffset,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const observerOptions = {
      root: null, // viewport
      // Adjust margins to trigger activation when section reaches upper middle area
      rootMargin: '-10% 0px -75% 0px', 
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      if (isClickScrolling.current) return;

      const visibleEntry = entries.find((entry) => entry.isIntersecting);
      if (visibleEntry) {
        const id = visibleEntry.target.id;
        setActiveId(id);
        centerNavButton(id);
      }
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    categories.forEach((category) => {
      const element = document.getElementById(category.id);
      if (element) observer.observe(element);
    });

    return () => {
      categories.forEach((category) => {
        const element = document.getElementById(category.id);
        if (element) observer.unobserve(element);
      });
    };
  }, [categories]);

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800/80 shadow-xs">
      <div 
        ref={navContainerRef}
        className="flex overflow-x-auto whitespace-nowrap px-4 py-3 gap-2 no-scrollbar scroll-smooth"
        role="tablist"
        aria-label="Menu categories"
      >
        {categories.map((category) => {
          const isActive = activeId === category.id;
          return (
            <button
              key={category.id}
              id={`nav-item-${category.id}`}
              onClick={() => handleCategoryClick(category.id)}
              className={`px-4 py-1.5 rounded-full text-xs md:text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 select-none ${
                isActive
                  ? 'bg-brand-primary text-white shadow-xs scale-102'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
              role="tab"
              aria-selected={isActive}
              aria-controls={category.id}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
