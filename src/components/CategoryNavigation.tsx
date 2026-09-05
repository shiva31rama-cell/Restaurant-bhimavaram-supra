import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, Leaf, Utensils, ChevronUp } from 'lucide-react';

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
  const [expanded, setExpanded] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const clickScrolling = useRef(false);
  const categoryIds = useMemo(() => categories.map((c) => c.id), [categories]);

  useEffect(() => {
    if (!categories.length) {
      setActiveId('');
      return;
    }
    if (!categories.some((c) => c.id === activeId)) setActiveId(categories[0].id);
  }, [categories, activeId]);

  const centerActive = useCallback((id: string) => {
    const container = stripRef.current;
    const item = document.getElementById(`category-pill-${id}`);
    if (!container || !item) return;
    const offset = item.offsetLeft - container.clientWidth / 2 + item.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, offset), behavior: 'smooth' });
  }, []);

  const goToCategory = useCallback((id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    clickScrolling.current = true;
    setActiveId(id);
    centerActive(id);
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => { clickScrolling.current = false; }, 800);
  }, [centerActive]);

  useEffect(() => {
    if (!categoryIds.length) return;
    const observer = new IntersectionObserver((entries) => {
      if (clickScrolling.current) return;
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
      const id = visible[0]?.target.id;
      if (id) {
        setActiveId(id);
        centerActive(id);
      }
    }, { rootMargin: '-22% 0px -62% 0px', threshold: 0 });

    categoryIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [categoryIds, centerActive]);

  return (
    <div className="sticky top-3 z-50 px-3 sm:px-4 md:px-6">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-white/[0.09] bg-[#121212]/90 shadow-[0_18px_50px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
        <div className="flex items-center gap-2 p-2">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search dishes"
              aria-label="Search menu items"
              className="h-10 w-full rounded-xl border border-white/[0.06] bg-white/[0.035] pl-9 pr-9 text-xs font-medium text-white outline-none placeholder:text-zinc-600 focus:border-brand-primary/50 focus:bg-white/[0.05]"
            />
            {searchQuery && (
              <button type="button" onClick={() => onSearchChange('')} aria-label="Clear search" className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-zinc-500 hover:bg-white/[0.08] hover:text-white">
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="hidden shrink-0 items-center gap-1 rounded-xl border border-white/[0.06] bg-white/[0.025] p-1 sm:flex">
            {(['all', 'veg', 'nonveg'] as MenuFilter[]).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => onFilterChange(filter)}
                aria-pressed={menuFilter === filter}
                className={`flex h-8 items-center gap-1 rounded-lg px-2.5 text-[9px] font-black transition ${menuFilter === filter ? 'bg-white text-zinc-950' : 'text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200'}`}
              >
                {filter === 'all' ? <Utensils className="h-3 w-3" /> : filter === 'veg' ? <Leaf className="h-3 w-3" /> : <span className="h-3 w-3 rounded-full border border-current" />}
                {filter === 'all' ? 'All' : filter === 'veg' ? 'Veg' : 'Non-Veg'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.035] px-3 text-[9px] font-black uppercase tracking-wider text-zinc-400 hover:text-white sm:hidden"
          >
            Categories
            <ChevronUp className={`h-3.5 w-3.5 transition-transform ${expanded ? '' : 'rotate-180'}`} />
          </button>
        </div>

        <div
          ref={stripRef}
          className={`no-scrollbar flex gap-1.5 overflow-x-auto border-t border-white/[0.05] px-2 py-2 touch-pan-x scroll-smooth ${expanded ? 'max-h-32' : 'max-h-12'}`}
          role="tablist"
          aria-label="Menu categories"
        >
          <div className="mx-auto flex min-w-max gap-1.5">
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
                  className={`shrink-0 rounded-lg px-3 py-2 text-[9px] font-black transition ${active ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/10' : 'bg-white/[0.035] text-zinc-500 hover:bg-white/[0.07] hover:text-zinc-200'}`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
