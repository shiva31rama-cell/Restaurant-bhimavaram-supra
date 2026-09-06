import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, Filter, Leaf, Menu as MenuIcon, Search, Utensils, X } from 'lucide-react';
import type { MenuCategory } from '../data/menu';
import type { MenuFilter } from '../App';
import { getCategoryImage } from '../data/foodImages';

interface Props {
  categories: MenuCategory[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  menuFilter: MenuFilter;
  onFilterChange: (filter: MenuFilter) => void;
}

export const CategoryNavigation: React.FC<Props> = ({ categories, searchQuery, onSearchChange, menuFilter, onFilterChange }) => {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? '');
  const [mobileOpen, setMobileOpen] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const ids = useMemo(() => categories.map((c) => c.id), [categories]);
  const previousFilter = useRef(menuFilter);

  const center = useCallback((id: string) => {
    const box = stripRef.current;
    const item = box?.querySelector<HTMLElement>(`[data-category-id="${id}"]`);
    if (!box || !item) return;
    box.scrollTo({ left: Math.max(0, item.offsetLeft - box.clientWidth / 2 + item.clientWidth / 2), behavior: 'smooth' });
  }, []);

  const go = useCallback((id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    setActiveId(id);
    center(id);
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  }, [center]);

  useEffect(() => {
    if (categories.length && !categories.some((c) => c.id === activeId)) setActiveId(categories[0].id);
  }, [categories, activeId]);

  useEffect(() => {
    if (previousFilter.current === menuFilter) return;
    previousFilter.current = menuFilter;
    if (categories[0]) requestAnimationFrame(() => go(categories[0].id));
  }, [menuFilter, categories, go]);

  useEffect(() => {
    if (!ids.length) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
      const id = visible[0]?.target.id;
      if (id) { setActiveId(id); center(id); }
    }, { rootMargin: '-14% 0px -72% 0px', threshold: 0 });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [ids, center]);

  useEffect(() => {
    if (!mobileOpen) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', close);
    return () => { document.body.style.overflow = old; window.removeEventListener('keydown', close); };
  }, [mobileOpen]);

  const FilterButton = ({ filter }: { filter: MenuFilter }) => {
    const active = menuFilter === filter;
    return <button type="button" aria-pressed={active} onClick={() => onFilterChange(filter)} className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition active:scale-[.98] ${active ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'}`}>
      {filter === 'all' ? <Utensils className="h-4 w-4" /> : filter === 'veg' ? <Leaf className="h-4 w-4" /> : <span className="h-3.5 w-3.5 rounded-full border-2 border-current" />}
      {filter === 'nonveg' ? 'Non-Veg' : filter === 'veg' ? 'Veg' : 'All'}
    </button>;
  };

  const Thumb = ({ category, large = false }: { category: MenuCategory; large?: boolean }) => <span className={`block shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 ${large ? 'h-12 w-12' : 'h-9 w-9'}`}><img src={getCategoryImage(category.name)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" /></span>;

  return <>
    <nav className="sticky top-0 z-50 border-y border-slate-200 bg-white/95 backdrop-blur" aria-label="Menu navigation">
      <div className="mx-auto max-w-6xl px-3 py-2.5 sm:px-5">
        <div className="flex gap-2">
          <label className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input type="search" value={searchQuery} onChange={(e) => onSearchChange(e.target.value)} placeholder="Search dishes" aria-label="Search menu items" className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-400 focus:bg-white" />
          </label>
          <button type="button" onClick={() => setMobileOpen(true)} aria-expanded={mobileOpen} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-bold text-slate-800 shadow-sm md:hidden"><MenuIcon className="h-5 w-5" /> Categories</button>
        </div>
        <div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">
          <span className="inline-flex h-10 shrink-0 items-center gap-1.5 px-1 text-xs font-semibold uppercase tracking-[.14em] text-slate-400"><Filter className="h-3.5 w-3.5" /> Filter</span>
          <FilterButton filter="all" /><FilterButton filter="veg" /><FilterButton filter="nonveg" />
        </div>
        <div ref={stripRef} className="mt-2 flex gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="Menu categories">
          {categories.map((category) => { const active = category.id === activeId; return <button key={category.id} type="button" role="tab" aria-selected={active} data-category-id={category.id} onClick={() => go(category.id)} className={`flex h-12 shrink-0 items-center gap-2 rounded-xl border px-2.5 pr-3 text-left transition ${active ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'}`}><Thumb category={category} /><span className="max-w-[145px] truncate text-xs font-semibold">{category.name}</span></button>; })}
        </div>
      </div>
    </nav>

    {mobileOpen && <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Menu categories">
      <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close categories" className="absolute inset-0 bg-slate-900/20" />
      <aside className="animate-mobile-drawer absolute inset-y-0 left-0 flex w-[88%] max-w-[390px] flex-col border-r border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Suprabhath</p><h2 className="mt-1 text-xl font-black text-slate-900">Menu categories</h2></div><button type="button" onClick={() => setMobileOpen(false)} aria-label="Close categories" className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600"><X className="h-5 w-5" /></button></div>
        <div className="border-b border-slate-200 p-4"><div className="flex gap-2 overflow-x-auto no-scrollbar"><FilterButton filter="all" /><FilterButton filter="veg" /><FilterButton filter="nonveg" /></div></div>
        <div className="min-h-0 flex-1 overflow-y-auto p-3"><p className="px-2 pb-2 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Browse quickly</p><div className="space-y-1.5">
          {categories.map((category) => { const active = category.id === activeId; return <button key={category.id} type="button" onClick={() => go(category.id)} className={`flex min-h-16 w-full items-center gap-3 rounded-2xl border p-2.5 text-left ${active ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-800'}`}><Thumb category={category} large /><span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold">{category.name}</span><span className={`mt-0.5 block text-xs ${active ? 'text-slate-300' : 'text-slate-400'}`}>{category.items.length} dishes</span></span><ChevronRight className="h-4 w-4 shrink-0" /></button>; })}
        </div></div>
      </aside>
    </div>}
  </>;
};
