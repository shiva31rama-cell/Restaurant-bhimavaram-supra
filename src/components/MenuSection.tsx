import React, { useEffect, useRef } from 'react';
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
  const imageShellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const updateImageScale = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const section = sectionRef.current;
        const imageShell = imageShellRef.current;
        if (!section || !imageShell || window.innerWidth >= 640) return;

        const rect = section.getBoundingClientRect();
        if (rect.bottom < -260 || rect.top > window.innerHeight + 260) return;

        // Keep the existing visual behavior, but update the transform directly
        // so scrolling does not cause a React re-render for every category.
        const stickyTop = 126;
        const passed = Math.max(0, stickyTop - rect.top);
        const progress = Math.min(1, passed / 220);
        const nextScale = 1 - progress * 0.16;
        imageShell.style.transform = `scale(${nextScale})`;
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

  const handleCategoryImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    image.onerror = null;
    image.src = '/suprabhath-logo.png';
    image.alt = `${category.name} image unavailable`;
  };

  return (
    <section
      ref={sectionRef}
      id={category.id}
      aria-labelledby={`${category.id}-heading`}
      className="menu-performance-section scroll-mt-[126px] bg-white px-1.5 py-2 sm:px-4 sm:py-6"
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

        {/* MOBILE: fixed-width vertical category image on the left; menu items stay in two columns on the right. */}
        <div className="category-mobile-layout grid grid-cols-[clamp(104px,30vw,150px)_minmax(0,1fr)] items-start gap-2 sm:hidden">
          <div className="category-mobile-image-column sticky top-[126px] self-start">
            <div
              ref={imageShellRef}
              className="category-mobile-image-shell w-full origin-top overflow-hidden rounded-xl border border-[#eadfd7] bg-white shadow-[0_3px_10px_rgba(81,47,31,.08)] transition-transform duration-200 ease-out"
            >
              <div className="category-mobile-image-frame relative w-full overflow-hidden">
                <img
                  src={categoryImage}
                  alt={`${category.name} at Suprabhath`}
                  loading="lazy"
                  decoding="async"
                  onError={handleCategoryImageError}
                  className="category-mobile-image block h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-1.5 pb-1.5 pt-8">
                  <span className="block truncate text-[7px] font-bold uppercase tracking-[.08em] text-white">{category.name}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="category-mobile-items grid min-w-0 grid-cols-2 items-start gap-1.5">
            {category.items.map((item) => (
              <MenuItem key={item.id} item={item} categoryName={category.name} onClick={onItemClick} />
            ))}
          </div>
        </div>

        {/* DESKTOP/TABLET: preserve the established side image + item grid layout. */}
        <div className="hidden sm:grid sm:grid-cols-[clamp(120px,36vw,150px)_minmax(0,1fr)] sm:items-start sm:gap-4 lg:grid-cols-[150px_minmax(0,1fr)]">
          <div className="overflow-hidden rounded-xl border border-[#eadfd7] bg-white shadow-[0_3px_10px_rgba(81,47,31,.045)] lg:sticky lg:top-[118px]">
            <div className="relative aspect-[3/4] overflow-hidden">
              <img src={categoryImage} alt={`${category.name} at Suprabhath`} loading="lazy" decoding="async" onError={handleCategoryImageError} className="h-full w-full object-cover transition duration-500 hover:scale-[1.02]" />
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
