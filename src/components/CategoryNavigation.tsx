import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  Filter,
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
  const stripRef = useRef<HTMLDivElement>(null);
  const scrolling = useRef(false);
  const previousFilter = useRef<MenuFilter>(menuFilter);
  const ids = useMemo(() => categories.map((category) => category.id), [categories]);

  useEffect(() => {
    if (!categories.length) {
      setActiveId('');
      return;
    }

    if (!categories.some((category) => category.id === activeId)) {
      setActiveId(categories[0].id);
    }
  }, [categories, activeId]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };

    window.addEventListener('keydown', close);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', close);
    };
  }, [mobileOpen]);

  const center = useCallback((id: string) => {
    const box = stripRef.current;
    const item = box?.querySelector<HTMLElement>(`[data-category-id="${id}"]`);
    if (!box || !item) return;

    box.scrollTo({
      left: Math.max(0, item.offsetLeft - box.clientWidth / 2 + item.clientWidth / 2),
      behavior: 'smooth',
    });
  }, []);

  const go = useCallback(
    (id: string) => {
      const section = document.getElementById(id);
      if (!section) return;

      scrolling.current = true;
      setActiveId(id);
      center(id);
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileOpen(false);
      window.setTimeout(() => {
        scrolling.current = false;
      }, 700);
    },
    [center]
  );

  /*
   * Dietary filtering changes the rendered category list. Immediately move
   * the customer to its new first matching section instead of leaving them
   * halfway down the previous list.
   */
  useEffect(() => {
    if (previousFilter.current === menuFilter) return;
    previousFilter.current = menuFilter;

    const firstCategory = categories[0];
    if (!firstCategory) return;

    window.requestAnimationFrame(() => go(firstCategory.id));
  }, [menuFilter, categories, go]);

  useEffect(() => {
    if (!ids.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (scrolling.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top)
          );
        const id = visible[0]?.target.id;

        if (id) {
          setActiveId(id);
          center(id);
        }
      },
      { rootMargin: '-12% 0px -72% 0px', threshold: 0 }
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [ids, center]);

  const filters: MenuFilter[] = ['all', 'veg', 'nonveg'];
  const filterLabel = (filter: MenuFilter) =>
    filter === 'veg' ? 'Veg' : filter === 'nonveg' ? 'Non-Veg' : 'All';

  const FilterButton = ({
    filter,
    full = false,
  }: {
    filter: MenuFilter;
    full?: boolean;
  }) => {
    const active = menuFilter === filter;
    const activeClass =
      filter === 'veg'
        ? 'bg-emerald-500 text-white border-emerald-400/20'
        : filter === 'nonveg'
          ? 'bg-brand-primary text-white border-brand-primary'
          : 'bg-white text-zinc-950 border-white';

    return (
      <button
        type="button"
        onClick={() => onFilterChange(filter)}
        aria-pressed={active}
        className={`flex shrink-0 items-center justify-center gap-1.5 rounded-xl border font-semibold transition-all duration-150 active:scale-[0.98] ${
          full ? 'h-10 px-3 text-[10px]' : 'h-9 px-3 text-[10px]'
        } ${
          active
            ? activeClass
            : 'border-white/[0.08] bg-white/[0.025] text-zinc-400 hover:border-white/[0.14] hover:bg-white/[0.06] hover:text-white'
        }`}
      >
        {filter === 'all' ? (
          <Utensils className="h-3.5 w-3.5" />
        ) : filter === 'veg' ? (
          <Leaf className="h-3.5 w-3.5" />
        ) : (
          <span className="h-3.5 w-3.5 rounded-full border border-current" />
        )}
        {filterLabel(filter)}
      </button>
    );
  };

  const CategoryImage = ({
    category,
    large = false,
  }: {
    category: MenuCategory;
    large?: boolean;
  }) => {
    const src = getCategoryImage(category.name);

    return (
      <span
        className={`relative block shrink-0 overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.04] ${
          large ? 'h-12 w-12' : 'h-8 w-8'
        }`}
      >
        {src ? (
          <img
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="grid h-full w-full place-items-center text-zinc-700">
            <Utensils className="h-4 w-4" />
          </span>
        )}
        <span className="absolute inset-0 bg-black/10" />
      </span>
    );
  };

  const activeFilterLabel = filterLabel(menuFilter);

  return (
    <>
      {/* Desktop / tablet: compact floating navigation */}
      <nav
        className="sticky top-2 z-50 hidden px-4 md:block lg:px-6"
        aria-label="Menu navigation"
      >
        <div className="mx-auto max-w-7xl rounded-2xl border border-white/[0.08] bg-[#11110f]/95 p-2 shadow-xl shadow-black/20 backdrop-blur-xl">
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
                className="h-10 w-full rounded-xl border border-white/[0.07] bg-black/20 pl-10 pr-4 text-xs text-white outline-none placeholder:text-zinc-600 focus:border-brand-primary/50"
              />
            </div>

            <div className="flex shrink-0 items-center gap-1 rounded-xl border border-white/[0.07] bg-black/20 p-1">
              <span className="hidden px-2 text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-600 lg:inline">
                Filter
              </span>
              {filters.map((filter) => (
                <FilterButton key={filter} filter={filter} />
              ))}
            </div>
          </div>

          <div
            ref={stripRef}
            className="no-scrollbar mt-2 flex min-h-[48px] items-center gap-1.5 overflow-x-auto border-t border-white/[0.05] pt-2 scroll-smooth"
            role="tablist"
            aria-label="Menu categories"
          >
            {categories.map((category) => {
              const active = category.id === activeId;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => go(category.id)}
                  data-category-id={category.id}
                  className={`relative flex h-10 shrink-0 items-center gap-2 rounded-xl border px-2 pr-3 transition-all duration-150 active:scale-[0.98] ${
                    active
                      ? 'border-brand-primary/40 bg-brand-primary/[0.11] text-white'
                      : 'border-white/[0.05] bg-white/[0.02] text-zinc-500 hover:bg-white/[0.05] hover:text-zinc-200'
                  }`}
                >
                  <CategoryImage category={category} />
                  <span className="max-w-[145px] truncate text-[9px] font-semibold">
                    {category.name}
                  </span>
                  {active && (
                    <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-brand-primary" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile: compact sticky bar + vertical category drawer */}
      <nav
        className="sticky top-2 z-50 px-3 md:hidden"
        aria-label="Mobile menu navigation"
      >
        <div className="rounded-2xl border border-white/[0.08] bg-[#11110f]/95 p-2 shadow-xl shadow-black/20 backdrop-blur-xl">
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
                className="h-10 w-full rounded-xl border border-white/[0.07] bg-black/20 pl-8 pr-3 text-[10px] text-white outline-none placeholder:text-zinc-600 focus:border-brand-primary/50"
              />
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu categories"
              aria-expanded={mobileOpen}
              className="flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-brand-primary/25 bg-brand-primary/[0.10] px-3 text-[9px] font-black uppercase tracking-[0.08em] text-zinc-100 active:scale-[0.98]"
            >
              <MenuIcon className="h-4 w-4 text-brand-primary" />
              Categories
            </button>
          </div>

          <div className="mt-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="flex shrink-0 items-center gap-1 rounded-lg px-1 text-[8px] font-bold uppercase tracking-[0.12em] text-zinc-600">
              <Filter className="h-3 w-3" />
              Filter
            </span>
            {filters.map((filter) => (
              <FilterButton key={filter} filter={filter} />
            ))}
          </div>

          <button
            type="button"
            onClick={() => activeId && go(activeId)}
            className="mt-1.5 flex min-h-9 w-full items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 text-left active:scale-[0.995]"
          >
            <span className="flex min-w-0 items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" />
              <span className="truncate text-[9px] font-semibold text-zinc-300">
                {categories.find((category) => category.id === activeId)?.name ??
                  'Browse menu'}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-zinc-600">
              {activeFilterLabel}
              <ChevronRight className="h-3.5 w-3.5 text-brand-primary" />
            </span>
          </button>
        </div>
      </nav>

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
          <aside className="absolute inset-y-0 left-0 flex w-[88%] max-w-[390px] flex-col border-r border-white/[0.08] bg-[#0e0e0c] shadow-2xl shadow-black/50">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-4">
              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.22em] text-brand-primary">
                  Suprabhath Menu
                </p>
                <h2 className="mt-1 text-xl font-bold text-white">Categories</h2>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close categories"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-zinc-400 active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-white/[0.06] p-3">
              <div className="grid grid-cols-3 gap-2">
                {filters.map((filter) => (
                  <FilterButton key={filter} filter={filter} full />
                ))}
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3">
              <p className="mb-2 px-2 text-[8px] font-bold uppercase tracking-[0.22em] text-zinc-600">
                Food categories
              </p>
              <div className="space-y-1.5">
                {categories.map((category, index) => {
                  const active = category.id === activeId;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => go(category.id)}
                      className={`flex min-h-16 w-full items-center gap-3 rounded-2xl border p-2 text-left transition-all duration-150 active:scale-[0.99] ${
                        active
                          ? 'border-brand-primary/35 bg-brand-primary/[0.10]'
                          : 'border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.045]'
                      }`}
                    >
                      <span className="relative">
                        <CategoryImage category={category} large />
                        <span className="absolute bottom-0.5 left-0.5 rounded bg-black/70 px-1 py-0.5 text-[7px] text-white">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block truncate text-[12px] font-semibold ${
                            active ? 'text-white' : 'text-zinc-300'
                          }`}
                        >
                          {category.name}
                        </span>
                        <span className="mt-0.5 block text-[8px] text-zinc-600">
                          {category.items.length} dishes
                        </span>
                      </span>
                      <ChevronRight
                        className={`h-4 w-4 ${
                          active ? 'text-brand-primary' : 'text-zinc-700'
                        }`}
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
