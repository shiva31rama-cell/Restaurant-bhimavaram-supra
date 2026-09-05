import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  Leaf,
  Menu as MenuIcon,
  Search,
  Utensils,
  X,
} from 'lucide-react';

import type { MenuCategory } from '../data/menu';
import type { MenuFilter } from '../App';
import { getCategoryImage } from '../data/foodImages';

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
  const [mobileOpen, setMobileOpen] = useState(false);
  const desktopStripRef = useRef<HTMLDivElement>(null);
  const clickScrolling = useRef(false);

  const categoryIds = useMemo(
    () => categories.map((category) => category.id),
    [categories]
  );

  useEffect(() => {
    if (!categories.length) {
      setActiveId('');
      return;
    }

    if (!categories.some((category) => category.id === activeId)) {
      setActiveId(categories[0].id);
    }
  }, [activeId, categories]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const centerActive = useCallback((id: string) => {
    const container = desktopStripRef.current;
    if (!container) return;

    const item = container.querySelector<HTMLElement>(
      `[data-category-id="${id}"]`
    );
    if (!item) return;

    const left =
      item.offsetLeft - container.clientWidth / 2 + item.clientWidth / 2;

    container.scrollTo({
      left: Math.max(0, left),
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

      setMobileOpen(false);

      window.setTimeout(() => {
        clickScrolling.current = false;
      }, 850);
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
        if (!id) return;

        setActiveId(id);
        centerActive(id);
      },
      {
        root: null,
        rootMargin: '-12% 0px -72% 0px',
        threshold: 0,
      }
    );

    categoryIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [categoryIds, centerActive]);

  const clearSearch = useCallback(() => onSearchChange(''), [onSearchChange]);
  const filters: MenuFilter[] = ['all', 'veg', 'nonveg'];

  const filterLabel = (filter: MenuFilter) => {
    if (filter === 'veg') return 'Veg';
    if (filter === 'nonveg') return 'Non-Veg';
    return 'All';
  };

  const filterButton = (filter: MenuFilter, compact = false) => {
    const active = menuFilter === filter;

    return (
      <button
        key={filter}
        type="button"
        onClick={() => onFilterChange(filter)}
        aria-pressed={active}
        className={[
          'flex shrink-0 items-center justify-center gap-1.5 rounded-xl',
          'font-black transition-all duration-200',
          compact ? 'h-8 px-2.5 text-[9px]' : 'h-10 px-3 text-[10px]',
          active
            ? filter === 'veg'
              ? 'bg-emerald-500 text-white'
              : filter === 'nonveg'
                ? 'bg-red-500 text-white'
                : 'bg-white text-zinc-950'
            : 'border border-white/[0.07] bg-white/[0.025] text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200',
        ].join(' ')}
      >
        {filter === 'all' ? (
          <Utensils className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
        ) : filter === 'veg' ? (
          <Leaf className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
        ) : (
          <span
            className={[
              'rounded-full border border-current',
              compact ? 'h-3 w-3' : 'h-3.5 w-3.5',
            ].join(' ')}
          />
        )}
        {filterLabel(filter)}
      </button>
    );
  };

  return (
    <>
      {/* DESKTOP / TABLET */}
      <nav
        className="sticky top-0 z-50 hidden border-b border-white/[0.06] bg-[#0a0a0a]/94 backdrop-blur-xl md:block"
        aria-label="Menu navigation"
      >
        <div className="mx-auto max-w-6xl px-4 py-2.5 lg:px-6">
          <div className="flex items-center gap-2">
            <div className="relative min-w-0 flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-600"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search dishes"
                aria-label="Search menu items"
                className="h-10 w-full rounded-xl border border-white/[0.07] bg-[#101010] pl-10 pr-10 text-xs font-medium text-white outline-none placeholder:text-zinc-600 focus:border-brand-primary/50 focus:bg-white/[0.04]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-zinc-500 hover:bg-white/[0.08] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              className="flex shrink-0 items-center gap-1 rounded-xl border border-white/[0.07] bg-white/[0.02] p-1"
              role="group"
              aria-label="Food type filter"
            >
              {filters.map((filter) => filterButton(filter, true))}
            </div>
          </div>

          <div
            ref={desktopStripRef}
            className="no-scrollbar mt-2 flex min-h-[56px] items-center gap-2 overflow-x-auto overscroll-x-contain border-t border-white/[0.045] pt-2 touch-pan-x scroll-smooth"
            role="tablist"
            aria-label="Menu categories"
          >
            {categories.map((category) => {
              const active = activeId === category.id;
              const image = getCategoryImage(category.name);

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={category.id}
                  onClick={() => goToCategory(category.id)}
                  data-category-id={category.id}
                  className={[
                    'group relative flex h-11 shrink-0 items-center gap-2 overflow-hidden rounded-xl border px-2 pr-3',
                    'transition-all duration-200',
                    active
                      ? 'border-brand-primary/45 bg-brand-primary/[0.12] text-white shadow-sm shadow-brand-primary/15'
                      : 'border-white/[0.06] bg-white/[0.025] text-zinc-500 hover:border-white/[0.12] hover:bg-white/[0.06] hover:text-zinc-200',
                  ].join(' ')}
                >
                  <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-white/[0.08] bg-black/30">
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-black/20" />
                  </span>
                  <span className="max-w-[150px] truncate text-[9px] font-black tracking-wide">
                    {category.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* MOBILE */}
      <nav
        className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0a0a0a]/96 px-3 py-2 backdrop-blur-xl md:hidden"
        aria-label="Mobile menu navigation"
      >
        <div className="flex items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-600"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search dishes"
              aria-label="Search menu items"
              className="h-9 w-full rounded-xl border border-white/[0.07] bg-[#101010] pl-8 pr-8 text-[10px] font-medium text-white outline-none placeholder:text-zinc-600 focus:border-brand-primary/50"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-zinc-500 hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-label="Open menu categories"
            className="flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-brand-primary/20 bg-brand-primary/[0.08] px-2.5 text-[8px] font-black uppercase tracking-wide text-zinc-200"
          >
            <MenuIcon className="h-3.5 w-3.5 text-brand-primary" />
            Categories
          </button>
        </div>

        <div className="mt-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {filters.map((filter) => filterButton(filter, true))}
        </div>

        <button
          type="button"
          onClick={() => activeId && goToCategory(activeId)}
          className="mt-1.5 flex w-full items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-1.5 text-left"
        >
          <span className="flex min-w-0 items-center gap-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
            <span className="truncate text-[9px] font-black text-zinc-300">
              {categories.find((category) => category.id === activeId)?.name ??
                'Browse menu'}
            </span>
          </span>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-brand-primary" />
        </button>
      </nav>

      {/* MOBILE VERTICAL CATEGORY MENU */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[100]"
          role="dialog"
          aria-modal="true"
          aria-label="Menu categories"
        >
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close categories"
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <aside className="absolute inset-y-0 left-0 flex w-[88%] max-w-[390px] flex-col border-r border-white/[0.08] bg-[#0b0b0b] shadow-[20px_0_70px_rgba(0,0,0,0.55)]">
            <div className="flex shrink-0 items-center justify-between border-b border-white/[0.06] px-4 py-4">
              <div>
                <p className="text-[8px] font-black uppercase tracking-[0.22em] text-brand-primary">
                  Suprabhath Menu
                </p>
                <h2 className="mt-1 text-xl font-black tracking-tight text-white">
                  Categories
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close categories"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.035] text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="shrink-0 border-b border-white/[0.06] p-3">
              <div className="grid grid-cols-3 gap-2">
                {filters.map((filter) => filterButton(filter, false))}
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
              <div className="mb-2 px-2 text-[8px] font-black uppercase tracking-[0.22em] text-zinc-600">
                Food categories
              </div>

              <div className="space-y-2">
                {categories.map((category, index) => {
                  const active = category.id === activeId;
                  const image = getCategoryImage(category.name);

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => goToCategory(category.id)}
                      className={[
                        'flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left transition-all',
                        active
                          ? 'border-brand-primary/35 bg-brand-primary/[0.10] shadow-lg shadow-brand-primary/5'
                          : 'border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.045]',
                      ].join(' ')}
                    >
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/[0.08] bg-black/30">
                        <img
                          src={image}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute inset-0 bg-black/15" />
                        <span className="absolute bottom-1 left-1 rounded-md bg-black/65 px-1 py-0.5 text-[7px] font-black text-white backdrop-blur-sm">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </span>

                      <span
                        className={[
                          'min-w-0 flex-1 text-[11px] font-bold',
                          active ? 'text-white' : 'text-zinc-400',
                        ].join(' ')}
                      >
                        {category.name}
                        <span className="mt-0.5 block text-[8px] font-medium text-zinc-600">
                          {category.items.length} dishes
                        </span>
                      </span>

                      <ChevronRight
                        className={[
                          'h-4 w-4 shrink-0',
                          active ? 'text-brand-primary' : 'text-zinc-700',
                        ].join(' ')}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
