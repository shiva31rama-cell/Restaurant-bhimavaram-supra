import React, { useEffect, useRef, useState } from 'react';
import type { MenuCategory } from '../data/menu';
import { getCategoryImage } from '../data/categoryImages';
import { MenuItem } from './MenuItem';

interface MenuSectionProps {
  category: MenuCategory;
  onItemClick: (item: MenuCategory['items'][number]) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = React.memo(({ category, onItemClick }) => {
  const categoryImage = getCategoryImage(category.name);
  const sectionRef = useRef<HTMLElement>(null);
  const [mobileImageScale, setMobileImageScale] = useState(1);

  // Keep the category image beside the item grid while subtly shrinking it as
  // the user moves down through the category. Scrolling upward grows it again.
  // The calculation only runs while this section is near the viewport.
  useEffect(() => {
    let frame = 0;

    const updateImageScale = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section || window.innerWidth >= 640) return;

        const rect = section.getBoundingClientRect();
        if (rect.bottom < -260 || rect.top > window.innerHeight + 260) return;

        const stickyTop = 156;
        const passed = Math.max(0, stickyTop - rect.top);
        const progress = Math.min(1, passed / 220);
        const nextScale = 1 - progress * 0.22;

        setMobileImageScale((previous) => Math.abs(previous - nextScale) < 0.01 ? previous : nextScale);
      });
    };

    updateImageScale();
    window.addEventListener('scroll', updateImageScale, { passive: true });
    window.addEventListener('resize', updateImageScale);
    return () => {
      window.removeEventListener('scroll', updateImageScale);
      window.removeEventListener('resize', updateImageScale);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id={category.id}
      aria-labelledby={`${category.id}-heading`}
      className="menu-performance-section scroll-mt-[156px] bg-white px-1.5 py-2 sm:px-4 sm:py-6"
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-2 flex items-center justify-between gap-2 border-b border-[#eadfd7] pb-1.5 sm:mb-4 sm:pb-3">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <span className="h-5 w-1 shrink-0 rounded-full bg-[#bd3024] sm:h-8" />
            <div className="min-w-0">
              <p className="mb-0 text-[6px] font-bold uppercase tracking-[.2em] text-[#b38a79] sm:text-[9px]">Suprabhath</p>
              <h2 id={`${category.id}-heading`} className="font-display truncate text-[17px] font-bold leading-tight tracking-tight text-[#bd3024] sm:text-[30px]">{category.name}</h2>
            </div>
          </div>
          <span className="hidden shrink-0 text-[9px] font-semibold uppercase tracking-[.16em] text-[#aa897b] sm:block">Multi Cuisine</span>
        </header>

        {/* Mobile: category image stays in its own narrow left column. The item cards
            are completely separate and remain a two-column grid on the right. */}
        <div className="grid grid-cols-[clamp(78px,24vw,108px)_minmax(0,1fr)] items-start gap-1.5 sm:hidden">
          <div className="sticky top-[156px] self-start">
            <div
              className="mx-auto w-full origin-top overflow-hidden rounded-lg border border-[#eadfd7] bg-white shadow-[0_3px_10px_rgba(81,47,31,.08)] transition-transform duration-200 ease-out"
              style={{ transform: `scale(${mobileImageScale})` }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={categoryImage}
                  alt={`${category.name} at Suprabhath`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-1 pb-1 pt-5">
                  <span className="block truncate text-[6px] font-bold uppercase tracking-[.1em] text-white">{category.name}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-1.5">
            {category.items.map((item) => (
              <MenuItem key={item.id} item={item} categoryName={category.name} onClick={onItemClick} />
            ))}
          </div>
        </div>

        {/* Desktop/tablet: preserve the established side image + item grid layout. */}
        <div className="hidden sm:grid sm:grid-cols-[clamp(120px,36vw,150px)_minmax(0,1fr)] sm:items-start sm:gap-4 lg:grid-cols-[150px_minmax(0,1fr)]">
          <div className="overflow-hidden rounded-xl border border-[#eadfd7] bg-white shadow-[0_3px_10px_rgba(81,47,31,.045)] lg:sticky lg:top-[118px]">
            <div className="relative aspect-[3/4] overflow-hidden">
              <img src={categoryImage} alt={`${category.name} at Suprabhath`} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-3 pb-2 pt-5">
                <span className="block truncate text-[9px] font-bold uppercase tracking-[.16em] text-white">{category.name}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-3">
            {category.items.map((item) => <MenuItem key={item.id} item={item} categoryName={category.name} onClick={onItemClick} />)}
          </div>
        </div>
      </div>
    </section>
  );
});
