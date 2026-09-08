import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Leaf, Search, SlidersHorizontal, Utensils, X } from 'lucide-react';
import type { MenuCategory } from '../data/menu';
import type { MenuFilter } from '../App';

interface Props {
  categories: MenuCategory[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  menuFilter: MenuFilter;
  onFilterChange: (filter: MenuFilter) => void;
}

export const CategoryNavigation: React.FC<Props> = ({ categories, searchQuery, onSearchChange, menuFilter, onFilterChange }) => {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? '');
  const [searchOpen, setSearchOpen] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const ids = useMemo(() => categories.map((c) => c.id), [categories]);

  const center = useCallback((id: string) => {
    const box = stripRef.current;
    const item = box?.querySelector<HTMLElement>(`[data-category-id="${id}"]`);
    if (!box || !item) return;
    if (id === categories[0]?.id) box.scrollTo({ left: 0, behavior: 'auto' });
    else box.scrollTo({ left: Math.max(0, item.offsetLeft - box.clientWidth / 2 + item.clientWidth / 2), behavior: 'smooth' });
  }, [categories]);

  const go = useCallback((id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    setActiveId(id);
    center(id);
    const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 108;
    const targetTop = section.getBoundingClientRect().top + window.scrollY - navBottom - 8;
    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  }, [center]);

  useEffect(() => {
    if (categories.length && !categories.some((c) => c.id === activeId)) setActiveId(categories[0].id);
    stripRef.current?.scrollTo({ left: 0, behavior: 'auto' });
  }, [categories, activeId]);

  useEffect(() => {
    if (!ids.length) return;
    let frame = 0;
    const updateActiveCategory = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 108;
        const activationLine = navBottom + 16;
        let currentId = ids[0];
        for (const id of ids) {
          const section = document.getElementById(id);
          if (!section) continue;
          if (section.getBoundingClientRect().top <= activationLine) currentId = id;
          else break;
        }
        setActiveId((previous) => previous === currentId ? previous : currentId);
      });
    };
    updateActiveCategory();
    window.addEventListener('scroll', updateActiveCategory, { passive: true });
    window.addEventListener('resize', updateActiveCategory);
    return () => {
      window.removeEventListener('scroll', updateActiveCategory);
      window.removeEventListener('resize', updateActiveCategory);
      cancelAnimationFrame(frame);
    };
  }, [ids]);

  useEffect(() => { if (activeId) center(activeId); }, [activeId, center]);

  const FilterButton = ({ filter }: { filter: MenuFilter }) => {
    const active = menuFilter === filter;
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={() => onFilterChange(filter)}
        className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-[11px] font-bold transition ${active ? 'border-[#bd3024] bg-[#bd3024] text-white shadow-sm' : 'border-[#eadfd7] bg-white text-[#73594d] hover:border-[#d59a7e] hover:text-[#a72b1f]'}`}
      >
        {filter === 'all' ? <Utensils className="h-3 w-3" /> : filter === 'veg' ? <Leaf className="h-3 w-3" /> : <span className="h-3 w-3 rounded-full border-2 border-current" />}
        {filter === 'nonveg' ? 'Non-Veg' : filter === 'veg' ? 'Veg' : 'All'}
      </button>
    );
  };

  return (
    <div ref={navRef} className="sticky top-[66px] z-40 border-b border-[#e9ddd5] bg-white/96 shadow-[0_2px_10px_rgba(73,37,24,.055)] backdrop-blur-md md:top-[59px]">
      <div className="mx-auto max-w-5xl px-3 py-2 sm:px-5">
        <div className="flex w-full min-w-0 items-center gap-2">
          <div ref={stripRef} className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto px-0.5" role="tablist" aria-label="Menu categories">
            {categories.map((category) => {
              const active = category.id === activeId;
              return (
                <button key={category.id} type="button" role="tab" aria-selected={active} data-category-id={category.id} onClick={() => go(category.id)} className={`inline-flex h-8 shrink-0 items-center rounded-full border px-3.5 text-[11px] font-bold transition ${active ? 'border-[#bd3024] bg-[#bd3024] text-white shadow-sm' : 'border-[#e9ded7] bg-white text-[#73594d] hover:border-[#d79a7e] hover:text-[#a92e22]'}`}>
                  {category.name}
                </button>
              );
            })}
          </div>
          <button type="button" onClick={() => setSearchOpen((value) => !value)} aria-label="Search menu" aria-expanded={searchOpen} title="Search menu" className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border shadow-sm transition ${searchOpen || searchQuery ? 'border-[#bd3024] bg-[#bd3024] text-white' : 'border-[#eadfd7] bg-white text-[#73594d] hover:border-[#bd3024] hover:text-[#bd3024]'}`}>
            <Search className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="mr-1 inline-flex shrink-0 items-center gap-1 text-[8px] font-bold uppercase tracking-[.18em] text-[#a88778]"><SlidersHorizontal className="h-2.5 w-2.5" /> Filter</span>
          <FilterButton filter="all" />
          <FilterButton filter="veg" />
          <FilterButton filter="nonveg" />
        </div>

        {searchOpen && (
          <div className="search-panel mt-2 rounded-2xl border border-[#ead8ce] bg-gradient-to-b from-[#fffdfb] to-[#fff7f2] p-2 shadow-[0_8px_24px_rgba(91,45,27,.10)]">
            <div className="flex items-center gap-2 rounded-xl border border-[#dfc9bd] bg-white px-3 py-1.5 shadow-[inset_0_1px_2px_rgba(91,45,27,.04)] focus-within:border-[#bd3024] focus-within:ring-2 focus-within:ring-[#bd3024]/10">
              <Search className="h-4 w-4 shrink-0 text-[#bd3024]" />
              <input
                autoFocus
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search dishes, soups, biryani…"
                aria-label="Search menu items"
                className="h-8 min-w-0 flex-1 bg-transparent text-sm font-medium text-[#3c2922] outline-none placeholder:text-[#b99b8d]"
              />
              {searchQuery && <button type="button" onClick={() => onSearchChange('')} aria-label="Clear search" title="Clear search" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#fff1ea] text-[#a92e22] transition hover:bg-[#bd3024] hover:text-white"><X className="h-4 w-4" /></button>}
            </div>
            <div className="mt-1 flex items-center justify-between px-1 text-[8px] font-semibold uppercase tracking-[.14em] text-[#a88778]">
              <span>{searchQuery ? 'Searching menu' : 'Find your favourite dish'}</span>
              <button type="button" onClick={() => { onSearchChange(''); setSearchOpen(false); }} className="rounded-full px-2 py-1 text-[#bd3024] hover:bg-[#fff0e9]">Done</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
