import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search, Utensils, Leaf, X } from 'lucide-react';
import type { MenuCategory } from '../data/menu';
import type { MenuFilter } from '../App';

interface Props { categories: MenuCategory[]; searchQuery: string; onSearchChange: (value: string) => void; menuFilter: MenuFilter; onFilterChange: (filter: MenuFilter) => void; }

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
    setActiveId(id); center(id);
    const navBottom = navRef.current?.getBoundingClientRect().bottom ?? 108;
    window.scrollTo({ top: Math.max(0, section.getBoundingClientRect().top + window.scrollY - navBottom - 8), behavior: 'smooth' });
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
        const activationLine = (navRef.current?.getBoundingClientRect().bottom ?? 108) + 16;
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
    return () => { window.removeEventListener('scroll', updateActiveCategory); window.removeEventListener('resize', updateActiveCategory); cancelAnimationFrame(frame); };
  }, [ids]);
  useEffect(() => { if (activeId) center(activeId); }, [activeId, center]);
  const FilterButton = ({ filter }: { filter: MenuFilter }) => {
    const active = menuFilter === filter;
    return <button type="button" aria-pressed={active} onClick={() => onFilterChange(filter)} className={`inline-flex h-7 shrink-0 items-center gap-1 rounded-full border px-2.5 text-[10px] font-bold transition sm:h-8 sm:gap-1.5 sm:px-3.5 sm:text-[11px] ${active ? 'border-[#bf2f24] bg-[#bf2f24] text-white shadow-sm' : 'border-[#eadfd7] bg-white text-[#73594d] hover:border-[#d59a7e] hover:text-[#a72b1f]'}`}>
      {filter === 'all' ? <Utensils className="h-3 w-3" /> : filter === 'veg' ? <Leaf className="h-3 w-3" /> : <span className="h-3 w-3 rounded-full border-2 border-current" />}
      {filter === 'nonveg' ? 'Non-Veg' : filter === 'veg' ? 'Veg' : 'All'}
    </button>;
  };
  return <div ref={navRef} className="sticky top-[66px] z-40 border-b border-[#e9ddd5] bg-white shadow-[0_2px_10px_rgba(73,37,24,.055)] backdrop-blur-md md:top-[59px]">
    <div className="mx-auto max-w-5xl px-3 py-2 sm:px-5 sm:py-2.5">
      <div className="flex w-full min-w-0 items-center gap-1.5 sm:gap-2">
        <div ref={stripRef} className="no-scrollbar flex min-w-0 flex-1 gap-1.5 overflow-x-auto px-0.5 sm:gap-2" role="tablist" aria-label="Menu categories">
          {categories.map((category) => { const active = category.id === activeId; return <button key={category.id} type="button" role="tab" aria-selected={active} data-category-id={category.id} onClick={() => go(category.id)} className={`inline-flex h-8 shrink-0 items-center rounded-full border px-3 text-[10px] font-bold transition sm:px-3.5 sm:text-[11px] ${active ? 'border-[#bd3024] bg-[#bd3024] text-white shadow-sm' : 'border-[#e9ded7] bg-white text-[#73594d] hover:border-[#d79a7e] hover:text-[#a92e22]'}`}>{category.name}</button>; })}
        </div>
        <button type="button" onClick={() => setSearchOpen((value) => !value)} aria-label="Search menu" aria-expanded={searchOpen} title="Search menu" className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition ${searchOpen ? 'border-[#bd3024] bg-[#bd3024] text-white' : 'border-[#eadfd7] bg-white text-[#73594d]'}`}><Search className="h-3.5 w-3.5" /></button>
      </div>
      <div className="mt-1.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar sm:mt-2 sm:gap-2">
        <span className="mr-0.5 shrink-0 text-[7px] font-bold uppercase tracking-[.16em] text-[#a88778] sm:mr-1 sm:text-[8px]">Filter</span>
        <FilterButton filter="all" /><FilterButton filter="veg" /><FilterButton filter="nonveg" />
        {menuFilter !== 'all' && <span className="ml-auto shrink-0 rounded-full bg-[#fff7f2] px-2.5 py-1 text-[8px] font-bold text-[#ae3524] sm:px-3 sm:text-[9px]">{menuFilter === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}</span>}
      </div>
      {searchOpen && <div className="relative mt-1.5 sm:mt-2"><Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#a98a7d]" /><input autoFocus type="search" value={searchQuery} onChange={(e) => onSearchChange(e.target.value)} placeholder="Search dishes…" aria-label="Search menu items" className="h-8 w-full rounded-lg border border-[#e6d7cf] bg-white pl-8 pr-9 text-[11px] text-[#3c2922] outline-none placeholder:text-[#b99b8d] focus:border-[#c64a2d] sm:h-9 sm:pl-9 sm:pr-10 sm:text-xs" /><button type="button" onClick={() => { onSearchChange(''); setSearchOpen(false); }} aria-label="Clear search and close" className="absolute right-1.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-[#8f7062] hover:bg-[#fff7f2]"><X className="h-3.5 w-3.5" /></button></div>}
    </div>
  </div>;
};
