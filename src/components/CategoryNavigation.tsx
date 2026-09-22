import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Search,
  Utensils,
  Leaf,
  X,
  Sparkles,
  RefreshCw,
  SlidersHorizontal,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import type { MenuCategory } from "../data/menu";
import type { MenuFilter } from "../App";

interface Props {
  categories: MenuCategory[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  menuFilter: MenuFilter;
  onFilterChange: (filter: MenuFilter) => void;
  onRefresh: () => void;
}

export const CategoryNavigation: React.FC<Props> = ({
  categories,
  searchQuery,
  onSearchChange,
  menuFilter,
  onFilterChange,
  onRefresh,
}) => {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");
  const [searchOpen, setSearchOpen] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const ids = useMemo(() => categories.map((c) => c.id), [categories]);

  const suggestions = useMemo(() => {
    const names = categories.flatMap((category) =>
      category.items.map((item) => item.name),
    );
    const preferred = ["Biryani", "Paneer", "Chicken", "Soup"];
    const matches = preferred.filter((term) =>
      names.some((name) => name.toLowerCase().includes(term.toLowerCase())),
    );
    return matches.length ? matches : ["Biryani", "Paneer", "Soup"];
  }, [categories]);

  const resultCount = useMemo(
    () =>
      categories.reduce((count, category) => count + category.items.length, 0),
    [categories],
  );

  const center = useCallback(
    (id: string) => {
      const box = stripRef.current;
      const item = box?.querySelector<HTMLElement>(
        `[data-category-id="${id}"]`,
      );
      if (!box || !item) return;
      if (id === categories[0]?.id) box.scrollTo({ left: 0, behavior: "auto" });
      else
        box.scrollTo({
          left: Math.max(
            0,
            item.offsetLeft - box.clientWidth / 2 + item.clientWidth / 2,
          ),
          behavior: "smooth",
        });
    },
    [categories],
  );

  const go = useCallback(
    (id: string) => {
      const section = document.getElementById(id);
      if (!section) return;
      setActiveId(id);
      center(id);
      const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 108;
      window.scrollTo({
        top: Math.max(
          0,
          section.getBoundingClientRect().top + window.scrollY - navBottom - 8,
        ),
        behavior: "smooth",
      });
    },
    [center],
  );

  const goTop = useCallback(
    () => window.scrollTo({ top: 0, behavior: "smooth" }),
    [],
  );
  const goBottom = useCallback(
    () =>
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth",
      }),
    [],
  );

  useEffect(() => {
    if (categories.length && !categories.some((c) => c.id === activeId))
      setActiveId(categories[0].id);
    stripRef.current?.scrollTo({ left: 0, behavior: "auto" });
  }, [categories, activeId]);

  useEffect(() => {
    if (!ids.length) return;
    let frame = 0;
    const updateActiveCategory = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const activationLine =
          (navRef.current?.getBoundingClientRect().bottom ?? 108) + 16;
        let currentId = ids[0];
        for (const id of ids) {
          const section = document.getElementById(id);
          if (!section) continue;
          if (section.getBoundingClientRect().top <= activationLine)
            currentId = id;
          else break;
        }
        setActiveId((previous) =>
          previous === currentId ? previous : currentId,
        );
      });
    };
    updateActiveCategory();
    window.addEventListener("scroll", updateActiveCategory, { passive: true });
    window.addEventListener("resize", updateActiveCategory);
    return () => {
      window.removeEventListener("scroll", updateActiveCategory);
      window.removeEventListener("resize", updateActiveCategory);
      cancelAnimationFrame(frame);
    };
  }, [ids]);

  useEffect(() => {
    if (activeId) center(activeId);
  }, [activeId, center]);
  useEffect(() => {
    if (!searchOpen) return;
    const frame = window.requestAnimationFrame(() =>
      searchInputRef.current?.focus(),
    );
    return () => window.cancelAnimationFrame(frame);
  }, [searchOpen]);

  const chooseSuggestion = useCallback(
    (value: string) => {
      onSearchChange(value);
      setSearchOpen(true);
      window.requestAnimationFrame(() => searchInputRef.current?.focus());
    },
    [onSearchChange],
  );

  const FilterButton = ({ filter }: { filter: MenuFilter }) => {
    const active = menuFilter === filter;
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={() => onFilterChange(filter)}
        className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[10px] font-bold transition active:scale-[.97] sm:h-8 sm:px-3.5 sm:text-[11px] ${active ? "border-[#bd3024] bg-[#bd3024] text-white shadow-[0_4px_12px_rgba(189,48,36,.22)]" : "border-[#eadfd7] bg-white/90 text-[#73594d] hover:border-[#d59a7e] hover:text-[#a72b1f]"}`}
      >
        {filter === "all" ? (
          <Utensils className="h-3 w-3" />
        ) : filter === "veg" ? (
          <Leaf className="h-3 w-3" />
        ) : (
          <span className="h-3 w-3 rounded-full border-2 border-current" />
        )}
        {filter === "nonveg" ? "Non-Veg" : filter === "veg" ? "Veg" : "All"}
      </button>
    );
  };

  const iconControlClass =
    "grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#e5cdbf] bg-[#bd3024] text-white shadow-[0_4px_12px_rgba(94,35,24,.18)] transition hover:bg-[#a5241b] active:scale-95";

  return (
    <div
      ref={navRef}
      className="sticky top-[66px] z-40 border-b border-[#eadfd7] bg-[#fffdfb]/98 shadow-[0_3px_16px_rgba(73,37,24,.07)] md:top-[59px]"
    >
      <div className="mx-auto max-w-5xl px-3 py-2 sm:px-5 sm:py-2.5">
        {/* Row 1: categories + search + refresh. The refresh action stays beside search. */}
        <div className="flex w-full min-w-0 items-center gap-1.5 sm:gap-2">
          <div
            ref={stripRef}
            className="no-scrollbar flex min-w-0 flex-1 gap-1.5 overflow-x-auto px-0.5 sm:gap-2"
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
                  data-category-id={category.id}
                  onClick={() => go(category.id)}
                  className={`inline-flex h-8 shrink-0 items-center rounded-full border px-3 text-[10px] font-bold transition active:scale-[.97] sm:px-3.5 sm:text-[11px] ${active ? "border-[#bd3024] bg-[#bd3024] text-white shadow-[0_4px_12px_rgba(189,48,36,.20)]" : "border-[#e9ded7] bg-white text-[#73594d] hover:border-[#d79a7e] hover:text-[#a92e22]"}`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setSearchOpen((value) => !value)}
              aria-label={searchOpen ? "Close dish search" : "Search menu"}
              aria-expanded={searchOpen}
              title="Search menu"
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition active:scale-95 ${searchOpen ? "border-[#bd3024] bg-[#bd3024] text-white shadow-[0_4px_12px_rgba(189,48,36,.25)]" : "border-[#eadfd7] bg-white text-[#73594d] shadow-sm hover:border-[#bd3024] hover:text-[#bd3024]"}`}
            >
              {searchOpen ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <Search className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={onRefresh}
              aria-label="Refresh menu"
              title="Refresh menu"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#e3c7b5] bg-[#fff4e8] text-[#8d4d24] shadow-sm transition hover:border-[#bd3024] hover:bg-[#bd3024] hover:text-white active:scale-95"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Row 2: filters and scroll controls. Separating them prevents controls from covering Non-Veg. */}
        <div className="mt-2 flex min-w-0 items-center gap-1.5 sm:gap-2">
          <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto sm:gap-2">
            <span className="mr-0.5 flex shrink-0 items-center gap-1 text-[7px] font-bold uppercase tracking-[.16em] text-[#a88778] sm:mr-1 sm:text-[8px]">
              <SlidersHorizontal className="h-2.5 w-2.5" /> Filter
            </span>
            <FilterButton filter="all" />
            <FilterButton filter="veg" />
            <FilterButton filter="nonveg" />
            {menuFilter !== "all" && (
              <span className="shrink-0 rounded-full border border-[#f0d9cc] bg-[#fff7f2] px-2.5 py-1 text-[8px] font-bold text-[#ae3524] sm:px-3 sm:text-[9px]">
                {menuFilter === "veg" ? "Vegetarian" : "Non-Vegetarian"}
              </span>
            )}
          </div>
          <div
            className="flex shrink-0 items-center gap-1 rounded-full border border-[#eadfd7] bg-white/90 p-0.5 shadow-sm"
            aria-label="Page scroll controls"
          >
            <button
              type="button"
              onClick={goTop}
              aria-label="Go to top"
              title="Go to top"
              className={iconControlClass}
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={goBottom}
              aria-label="Go to bottom"
              title="Go to bottom"
              className={iconControlClass}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="menu-search-panel mt-2 rounded-[16px] border border-[#e5cfc3] bg-white/98 p-2 shadow-[0_12px_30px_rgba(69,35,23,.13)]">
            <div className="flex min-h-10 items-center gap-2 rounded-[12px] border border-[#dec8bc] bg-[#fffaf7] px-2 focus-within:border-[#bd3024] focus-within:ring-2 focus-within:ring-[#bd3024]/10">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f8e8df] text-[#bd3024]">
                <Search className="h-3.5 w-3.5" />
              </span>
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchOpen(false);
                }}
                placeholder="Search dishes, biryani, starters…"
                aria-label="Search menu items"
                className="min-w-0 flex-1 bg-transparent text-[12px] font-semibold text-[#35251f] outline-none placeholder:text-[#ad978c] sm:text-[13px]"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="Clear search"
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f8eee8] text-[#7f6255] hover:text-[#bd3024]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#bd3024]" />
              )}
            </div>
            <div className="mt-1.5 flex items-center justify-between px-1">
              <span className="text-[8px] font-semibold text-[#a48779]">
                {searchQuery
                  ? `${resultCount} dishes in this view`
                  : "Quick search"}
              </span>
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  className="text-[8px] font-extrabold text-[#bd3024]"
                >
                  Clear
                </button>
              )}
            </div>
            {!searchQuery && (
              <div className="mt-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                <span className="shrink-0 text-[8px] font-bold uppercase tracking-[.12em] text-[#b09588]">
                  Try
                </span>
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => chooseSuggestion(suggestion)}
                    className="shrink-0 rounded-full border border-[#eadfd7] bg-[#fffdfb] px-2.5 py-1.5 text-[9px] font-bold text-[#76574b] shadow-sm hover:border-[#bd3024] hover:text-[#bd3024] active:scale-95"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
