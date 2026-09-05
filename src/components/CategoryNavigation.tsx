import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, Leaf, Utensils } from 'lucide-react';

import type { MenuCategory } from '../data/menu';
import type { MenuFilter } from '../App';

interface CategoryNavigationProps {
  categories: MenuCategory[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  menuFilter: MenuFilter;
  onFilterChange: (filter: MenuFilter) => void;
}

export const CategoryNavigation: React.FC<CategoryNavigationProps> = ({
  categories,
  searchQuery,
  onSearchChange,
  menuFilter,
  onFilterChange,
}) => {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? '');
  const stripRef = useRef<HTMLDivElement>(null);
  const clickScrolling = useRef(false);
  const categoryIds = useMemo(() => categories.map((category) => category.id), [categories]);

  useEffect(() => {
    if (!categories.length) {
      setActiveId('');
      return;
    }

    if (!categories.some((category) => category.id === activeId)) {
      setActiveId(categories[0].id);
    }
  }, [categories, activeId]);

  const centerActive = useCallback((id: string) => {
    const container = stripRef.current;
    const item = document.getElementById(`category-pill-${id}`);

    if (!container || !item) return;

    const offset =
      item.offsetLeft -
      container.clientWidth / 2 +
      item.clientWidth / 2;

    container.scrollTo({
      left: Math.max(0, offset),
      behavior: 'smooth',
    });
  }, []);

  const goToCategory = useCallback(
    (id: string) => {
      const section = document.getElementById(id);
      if (!section) return;

      clickScrolling.current = true;
      setActiveId(id);
      centerActive(id);

      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });

      window.setTimeout(() => {
        clickScrolling.current = false;
      }, 900);
    },
    [centerActive]
  );

  useEffect(() => {
    if (!categoryIds.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (clickScrolling.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );

        const id = visible[0]?.target.id;

        if (id) {
          setActiveId(id);
          centerActive(id);
        }
      },
      {
        root: null,
        rootMargin: '-18% 0px -68% 0px',
        threshold: 0,
      }
    );

    categoryIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [categoryIds, centerActive]);

  const filterButton = (filter: MenuFilter) => {
    const active = menuFilter === filter;

    return (
      <button
        key={filter}
        type="button"
        onClick={() => onFilterChange(filter)}
        aria-pressed={active}
        className={`
          flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-3
          text-[10px] font-black transition-all duration-200
          ${
            active
              ? 'bg-white text-zinc-950 shadow-sm'
              : 'text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200'
          }
        `}
      >
        {filter === 'all' ? (
          <Utensils className="h-3 w-3" />
        ) : filter === 'veg' ? (
          <Leaf className="h-3 w-3" />
        ) : (
          <span className="h-3 w-3 rounded-full border border-current" />
        )}

        {filter === 'all' ? 'All' : filter === 'veg' ? 'Veg' : 'Non-Veg'}
      </button>
    );
  };

  return (
    <div
      className="
        sticky top-2 z-50 mx-auto w-full px-2 sm:top-3 sm:px-4 md:px-6
      "
    >
      <div
        className="
          mx-auto max-w-6xl overflow-hidden rounded-2xl
          border border-white/[0.10] bg-[#111111]/95
          shadow-[0_16px_45px_rgba(0,0,0,0.42)]
          backdrop-blur-2xl
          supports-[backdrop-filter]:bg-[#111111]/82
        "
      >
        {/* Search + filters */}
        <div className="flex items-center gap-2 p-2 sm:p-2.5">
          <div className="relative min-w-0 flex-1">
            <Search
              className="
                pointer-events-none absolute left-3 top-1/2 h-4 w-4
                -translate-y-1/2 text-zinc-600
              "
              aria-hidden="true"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search dishes"
              aria-label="Search menu items"
              className="
                h-10 w-full rounded-xl border border-white/[0.07]
                bg-white/[0.035] pl-9 pr-9 text-xs font-medium text-white
                outline-none placeholder:text-zinc-600
                focus:border-brand-primary/50 focus:bg-white/[0.055]
              "
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="
                  absolute right-1.5 top-1/2 flex h-7 w-7
                  -translate-y-1/2 items-center justify-center rounded-lg
                  text-zinc-500 hover:bg-white/[0.08] hover:text-white
                "
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Desktop filter controls */}
          <div
            className="
              hidden shrink-0 items-center gap-1 rounded-xl
              border border-white/[0.07] bg-white/[0.025] p-1 sm:flex
            "
          >
            {(['all', 'veg', 'nonveg'] as MenuFilter[]).map(filterButton)}
          </div>
        </div>

        {/* Mobile filter controls — always visible, no hidden category drawer */}
        <div
          className="
            flex items-center gap-1.5 overflow-x-auto border-t
            border-white/[0.05] px-2 py-1.5 sm:hidden no-scrollbar
          "
          aria-label="Food preference filters"
        >
          {(['all', 'veg', 'nonveg'] as MenuFilter[]).map(filterButton)}
        </div>

        {/*
         * CATEGORY STRIP
         *
         * This row is intentionally always rendered on mobile and desktop.
         * It is horizontally scrollable instead of being hidden behind a
         * collapsed drawer, so every category remains reachable on phones.
         */}
        <div
          ref={stripRef}
          className="
            no-scrollbar flex min-h-[48px] w-full items-center gap-1.5
            overflow-x-auto overscroll-x-contain border-t border-white/[0.05]
            px-2 py-1.5 touch-pan-x scroll-smooth
            sm:min-h-[50px] sm:px-2.5
          "
          role="tablist"
          aria-label="Menu categories"
        >
          {categories.map((category) => {
            const active = category.id === activeId;

            return (
              <button
                key={category.id}
                id={`category-pill-${category.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => goToCategory(category.id)}
                className={`
                  shrink-0 whitespace-nowrap rounded-lg px-3 py-2
                  text-[9px] font-black transition-all duration-200
                  sm:px-3.5
                  ${
                    active
                      ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/15'
                      : 'bg-white/[0.035] text-zinc-500 hover:bg-white/[0.07] hover:text-zinc-200'
                  }
                `}
              >
                {category.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
