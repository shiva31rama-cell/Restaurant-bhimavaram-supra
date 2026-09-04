import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  Search,
  X,
  Leaf,
  Utensils,
  Menu as MenuIcon,
  ChevronRight,
  Check,
} from 'lucide-react';

import type { MenuCategory } from '../data/menu';
import type { MenuFilter } from '../App';

interface CategoryNavigationProps {
  categories: MenuCategory[];

  searchQuery: string;

  onSearchChange: (
    value: string
  ) => void;

  menuFilter: MenuFilter;

  onFilterChange: (
    filter: MenuFilter
  ) => void;
}

/*
 * ============================================================
 * CATEGORY NAVIGATION
 * ============================================================
 *
 * Responsibilities:
 *
 * 1. Search menu
 * 2. All / Veg / Non-Veg filters
 * 3. Desktop horizontal category navigation
 * 4. Mobile category side menu
 * 5. Active category detection while scrolling
 * 6. Smooth category scrolling
 * 7. Keep active category visible
 *
 * ============================================================
 */

const CategoryNavigationComponent: React.FC<
  CategoryNavigationProps
> = ({
  categories,
  searchQuery,
  onSearchChange,
  menuFilter,
  onFilterChange,
}) => {
  /*
   * ============================================================
   * ACTIVE CATEGORY
   * ============================================================
   */

  const [activeId, setActiveId] =
    useState<string>(
      categories[0]?.id || ''
    );

  /*
   * ============================================================
   * MOBILE SIDE MENU
   * ============================================================
   */

  const [isMenuOpen, setIsMenuOpen] =
    useState(false);

  /*
   * ============================================================
   * CLICK SCROLL LOCK
   * ============================================================
   *
   * Prevents IntersectionObserver from immediately
   * overriding the category selected by the customer.
   */

  const isClickScrolling =
    useRef(false);

  /*
   * ============================================================
   * HORIZONTAL CATEGORY CONTAINER
   * ============================================================
   */

  const navContainerRef =
    useRef<HTMLDivElement>(null);

  /*
   * ============================================================
   * NAVIGATION HEIGHT
   * ============================================================
   */

  const navRef =
    useRef<HTMLElement>(null);

  /*
   * ============================================================
   * KEEP ACTIVE CATEGORY VALID
   * ============================================================
   */

  useEffect(() => {
    if (categories.length === 0) {
      setActiveId('');
      return;
    }

    const activeStillExists =
      categories.some(
        (category) =>
          category.id === activeId
      );

    if (!activeStillExists) {
      setActiveId(
        categories[0].id
      );
    }
  }, [
    categories,
    activeId,
  ]);

  /*
   * ============================================================
   * LOCK BODY WHEN MOBILE SIDE MENU IS OPEN
   * ============================================================
   */

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      'hidden';

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isMenuOpen]);

  /*
   * ============================================================
   * CLOSE SIDE MENU WITH ESCAPE
   * ============================================================
   */

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      );
    };
  }, [isMenuOpen]);

  /*
   * ============================================================
   * CENTER ACTIVE CATEGORY
   * ============================================================
   */

  const centerNavButton =
    useCallback(
      (id: string) => {
        const navItem =
          document.getElementById(
            `nav-item-${id}`
          );

        const container =
          navContainerRef.current;

        if (
          !navItem ||
          !container
        ) {
          return;
        }

        const navItemRect =
          navItem.getBoundingClientRect();

        const containerRect =
          container.getBoundingClientRect();

        const scrollOffset =
          navItemRect.left -
          containerRect.left -
          containerRect.width / 2 +
          navItemRect.width / 2;

        container.scrollTo({
          left:
            container.scrollLeft +
            scrollOffset,
          behavior: 'smooth',
        });
      },
      []
    );

  /*
   * ============================================================
   * SCROLL TO CATEGORY
   * ============================================================
   */

  const scrollToCategory =
    useCallback(
      (id: string) => {
        const section =
          document.getElementById(id);

        if (!section) {
          return;
        }

        const navigationHeight =
          navRef.current
            ?.getBoundingClientRect()
            .height ?? 0;

        const sectionTop =
          section.getBoundingClientRect()
            .top +
          window.scrollY;

        const targetPosition =
          Math.max(
            sectionTop -
              navigationHeight -
              10,
            0
          );

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      },
      []
    );

  /*
   * ============================================================
   * CATEGORY CLICK
   * ============================================================
   */

  const handleCategoryClick =
    useCallback(
      (id: string) => {
        isClickScrolling.current =
          true;

        setActiveId(id);

        scrollToCategory(id);

        centerNavButton(id);

        setIsMenuOpen(false);

        window.setTimeout(() => {
          isClickScrolling.current =
            false;
        }, 900);
      },
      [
        scrollToCategory,
        centerNavButton,
      ]
    );

  /*
   * ============================================================
   * INTERSECTION OBSERVER
   * ============================================================
   *
   * Automatically changes the active category while the
   * customer scrolls through the menu.
   */

  useEffect(() => {
    if (categories.length === 0) {
      return;
    }

    const observerOptions:
      IntersectionObserverInit = {
      root: null,

      /*
       * Sticky navigation occupies the top part
       * of the viewport.
       */

      rootMargin:
        '-20% 0px -65% 0px',

      threshold: 0,
    };

    const handleIntersection =
      (
        entries: IntersectionObserverEntry[]
      ) => {
        if (
          isClickScrolling.current
        ) {
          return;
        }

        const visibleEntries =
          entries.filter(
            (entry) =>
              entry.isIntersecting
          );

        if (
          visibleEntries.length === 0
        ) {
          return;
        }

        /*
         * Choose the category closest to
         * the top of the visible area.
         */

        const closestEntry =
          visibleEntries.reduce(
            (
              closest,
              current
            ) => {
              const closestDistance =
                Math.abs(
                  closest.boundingClientRect
                    .top
                );

              const currentDistance =
                Math.abs(
                  current.boundingClientRect
                    .top
                );

              return currentDistance <
                closestDistance
                ? current
                : closest;
            }
          );

        const id =
          closestEntry.target.id;

        if (!id) {
          return;
        }

        setActiveId(id);

        centerNavButton(id);
      };

    const observer =
      new IntersectionObserver(
        handleIntersection,
        observerOptions
      );

    categories.forEach(
      (category) => {
        const element =
          document.getElementById(
            category.id
          );

        if (element) {
          observer.observe(element);
        }
      }
    );

    return () => {
      observer.disconnect();
    };
  }, [
    categories,
    centerNavButton,
  ]);

  /*
   * ============================================================
   * CLEAR SEARCH
   * ============================================================
   */

  const handleClearSearch =
    useCallback(() => {
      onSearchChange('');
    }, [
      onSearchChange,
    ]);

  /*
   * ============================================================
   * SEARCH CHANGE
   * ============================================================
   */

  const handleSearchChange =
    useCallback(
      (
        event: React.ChangeEvent<HTMLInputElement>
      ) => {
        onSearchChange(
          event.target.value
        );
      },
      [
        onSearchChange,
      ]
    );

  /*
   * ============================================================
   * FILTER HANDLERS
   * ============================================================
   */

  const handleAllFilter =
    useCallback(() => {
      onFilterChange('all');
    }, [
      onFilterChange,
    ]);

  const handleVegFilter =
    useCallback(() => {
      onFilterChange('veg');
    }, [
      onFilterChange,
    ]);

  const handleNonVegFilter =
    useCallback(() => {
      onFilterChange('nonveg');
    }, [
      onFilterChange,
    ]);

  /*
   * ============================================================
   * FILTER LABEL
   * ============================================================
   */

  const filterLabel =
    menuFilter === 'veg'
      ? 'Vegetarian'
      : menuFilter === 'nonveg'
        ? 'Non-Vegetarian'
        : '';

  /*
   * ============================================================
   * UI
   * ============================================================
   */

  return (
    <>
      {/* ======================================================
          MAIN STICKY NAVIGATION
      ====================================================== */}

      <nav
        ref={navRef}
        className="
          sticky
          top-0
          z-40
          w-full
          border-b
          border-white/[0.07]
          bg-[#111111]/95
          shadow-2xl
          shadow-black/20
          backdrop-blur-2xl
        "
      >

        {/* ====================================================
            SEARCH + FILTER AREA
        ==================================================== */}

        <div
          className="
            px-3
            pb-3
            pt-3

            sm:px-4

            md:px-6
            md:pb-4
            md:pt-4
          "
        >
          <div
            className="
              mx-auto
              max-w-6xl
            "
          >

            {/* ==================================================
                SEARCH
            ================================================== */}

            <div
              className="
                flex
                flex-col
                gap-3

                md:flex-row
                md:items-center
              "
            >

              {/* Search box */}

              <div
                className="
                  relative
                  min-w-0
                  flex-1
                "
              >

                <Search
                  className="
                    pointer-events-none
                    absolute
                    left-4
                    top-1/2
                    h-[18px]
                    w-[18px]
                    -translate-y-1/2
                    text-zinc-500
                  "
                  aria-hidden="true"
                />

                <input
                  type="search"
                  value={searchQuery}
                  onChange={
                    handleSearchChange
                  }
                  placeholder="Search dishes..."
                  aria-label="Search menu items"
                  className="
                    h-11
                    w-full
                    rounded-2xl
                    border
                    border-white/[0.08]
                    bg-white/[0.045]
                    pl-11
                    pr-11
                    text-sm
                    font-medium
                    text-white
                    outline-none
                    transition-all
                    duration-200

                    placeholder:text-zinc-600

                    hover:border-white/[0.12]
                    hover:bg-white/[0.06]

                    focus:border-brand-primary/70
                    focus:bg-white/[0.07]
                    focus:ring-4
                    focus:ring-brand-primary/10

                    md:h-12
                  "
                />

                {/* Clear button */}

                {searchQuery && (
                  <button
                    type="button"
                    onClick={
                      handleClearSearch
                    }
                    aria-label="Clear search"
                    className="
                      absolute
                      right-2
                      top-1/2
                      flex
                      h-8
                      w-8
                      -translate-y-1/2
                      items-center
                      justify-center
                      rounded-xl
                      text-zinc-500
                      transition-all
                      hover:bg-white/10
                      hover:text-white
                      active:scale-90
                    "
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}

              </div>

              {/* ==================================================
                  DESKTOP FOOD FILTER
              ================================================== */}

              <div
                className="
                  hidden
                  h-12
                  shrink-0
                  items-center
                  rounded-2xl
                  border
                  border-white/[0.08]
                  bg-white/[0.035]
                  p-1

                  md:flex
                "
                role="group"
                aria-label="Food type filter"
              >

                {/* ALL */}

                <button
                  type="button"
                  onClick={
                    handleAllFilter
                  }
                  aria-pressed={
                    menuFilter === 'all'
                  }
                  className={`
                    flex
                    h-10
                    items-center
                    justify-center
                    gap-1.5
                    rounded-xl
                    px-4
                    text-xs
                    font-extrabold
                    transition-all
                    duration-200

                    ${
                      menuFilter === 'all'
                        ? 'bg-white text-zinc-950 shadow-lg'
                        : 'text-zinc-500 hover:bg-white/[0.06] hover:text-zinc-200'
                    }
                  `}
                >
                  <Utensils
                    className="h-3.5 w-3.5"
                  />

                  All
                </button>

                {/* VEG */}

                <button
                  type="button"
                  onClick={
                    handleVegFilter
                  }
                  aria-pressed={
                    menuFilter === 'veg'
                  }
                  className={`
                    flex
                    h-10
                    items-center
                    justify-center
                    gap-1.5
                    rounded-xl
                    px-4
                    text-xs
                    font-extrabold
                    transition-all
                    duration-200

                    ${
                      menuFilter === 'veg'
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-950/30'
                        : 'text-zinc-500 hover:bg-white/[0.06] hover:text-emerald-300'
                    }
                  `}
                >
                  <Leaf
                    className="h-3.5 w-3.5"
                  />

                  Veg
                </button>

                {/* NON VEG */}

                <button
                  type="button"
                  onClick={
                    handleNonVegFilter
                  }
                  aria-pressed={
                    menuFilter === 'nonveg'
                  }
                  className={`
                    flex
                    h-10
                    items-center
                    justify-center
                    gap-1.5
                    rounded-xl
                    px-4
                    text-xs
                    font-extrabold
                    transition-all
                    duration-200

                    ${
                      menuFilter === 'nonveg'
                        ? 'bg-red-500 text-white shadow-lg shadow-red-950/30'
                        : 'text-zinc-500 hover:bg-white/[0.06] hover:text-red-300'
                    }
                  `}
                >

                  <span
                    className="
                      h-3.5
                      w-3.5
                      rounded-full
                      border-2
                      border-current
                    "
                    aria-hidden="true"
                  />

                  Non-Veg

                </button>

              </div>

              {/* ==================================================
                  MOBILE CATEGORY BUTTON
              ================================================== */}

              <button
                type="button"
                onClick={() =>
                  setIsMenuOpen(true)
                }
                aria-label="Open menu categories"
                aria-expanded={
                  isMenuOpen
                }
                className="
                  flex
                  h-11
                  w-full
                  items-center
                  justify-between
                  rounded-2xl
                  border
                  border-white/[0.08]
                  bg-white/[0.035]
                  px-3.5
                  text-zinc-300
                  transition-all

                  active:scale-[0.985]

                  md:hidden
                "
              >

                <span
                  className="
                    flex
                    items-center
                    gap-2.5
                  "
                >

                  <span
                    className="
                      flex
                      h-7
                      w-7
                      items-center
                      justify-center
                      rounded-lg
                      bg-brand-primary/10
                      text-brand-primary
                    "
                  >
                    <MenuIcon
                      className="h-4 w-4"
                    />
                  </span>

                  <span
                    className="
                      text-[11px]
                      font-extrabold
                    "
                  >
                    Browse Categories
                  </span>

                </span>

                <ChevronRight
                  className="
                    h-4
                    w-4
                    text-zinc-600
                  "
                />

              </button>

            </div>

            {/* ==================================================
                FILTER STATUS
            ================================================== */}

            {(searchQuery ||
              menuFilter !== 'all') && (
              <div
                className="
                  mt-2
                  flex
                  min-h-5
                  items-center
                  gap-2
                  px-1
                "
              >

                <span
                  className="
                    text-[10px]
                    font-semibold
                    text-zinc-600
                  "
                >
                  Showing:
                </span>

                {searchQuery && (
                  <span
                    className="
                      max-w-[160px]
                      truncate
                      rounded-full
                      bg-white/[0.06]
                      px-2.5
                      py-1
                      text-[9px]
                      font-bold
                      text-zinc-300
                    "
                  >
                    “{searchQuery}”
                  </span>
                )}

                {menuFilter !== 'all' && (
                  <span
                    className={`
                      rounded-full
                      px-2.5
                      py-1
                      text-[9px]
                      font-bold

                      ${
                        menuFilter === 'veg'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-red-500/10 text-red-400'
                      }
                    `}
                  >
                    {filterLabel}
                  </span>
                )}

              </div>
            )}

          </div>
        </div>

        {/* ======================================================
            DESKTOP / TABLET CATEGORY BAR
        ====================================================== */}

        <div
          ref={navContainerRef}
          className="
            no-scrollbar
            flex
            overflow-x-auto
            border-t
            border-white/[0.045]
            px-3
            py-2.5
            scroll-smooth

            sm:px-4

            md:px-6
          "
          role="tablist"
          aria-label="Menu categories"
        >

          <div
            className="
              mx-auto
              flex
              min-w-max
              gap-1.5

              md:w-full
              md:max-w-6xl
              md:gap-2
            "
          >

            {categories.map(
              (category) => {
                const isActive =
                  activeId ===
                  category.id;

                return (
                  <button
                    key={category.id}
                    id={`nav-item-${category.id}`}
                    type="button"
                    onClick={() =>
                      handleCategoryClick(
                        category.id
                      )
                    }
                    className={`
                      relative
                      shrink-0
                      rounded-xl
                      px-3
                      py-2
                      text-[10px]
                      font-extrabold
                      tracking-wide
                      transition-all
                      duration-200

                      md:px-4
                      md:text-xs

                      ${
                        isActive
                          ? 'bg-brand-primary text-white shadow-lg shadow-black/20'
                          : 'bg-white/[0.045] text-zinc-500 hover:bg-white/[0.08] hover:text-zinc-200'
                      }
                    `}
                    role="tab"
                    aria-selected={
                      isActive
                    }
                    aria-controls={
                      category.id
                    }
                  >
                    {category.name}

                    {/* Active indicator */}

                    {isActive && (
                      <span
                        className="
                          absolute
                          bottom-0.5
                          left-1/2
                          h-0.5
                          w-5
                          -translate-x-1/2
                          rounded-full
                          bg-white/80
                        "
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              }
            )}

          </div>

        </div>

      </nav>

      {/* ========================================================
          MOBILE SIDE MENU OVERLAY
      ======================================================== */}

      {isMenuOpen && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            md:hidden
          "
          role="dialog"
          aria-modal="true"
          aria-label="Menu categories"
        >

          {/* ====================================================
              BACKDROP
          ==================================================== */}

          <button
            type="button"
            aria-label="Close categories"
            onClick={() =>
              setIsMenuOpen(false)
            }
            className="
              absolute
              inset-0
              bg-black/70
              backdrop-blur-[3px]
              animate-in
              fade-in
              duration-200
            "
          />

          {/* ====================================================
              SIDE PANEL
          ==================================================== */}

          <aside
            className="
              absolute
              bottom-0
              left-0
              top-0
              flex
              w-[86%]
              max-w-[360px]
              flex-col
              border-r
              border-white/[0.08]
              bg-[#111111]
              shadow-2xl
              shadow-black/50
              animate-in
              slide-in-from-left
              duration-300
            "
          >

            {/* ==================================================
                PANEL HEADER
            ================================================== */}

            <div
              className="
                flex
                shrink-0
                items-center
                justify-between
                border-b
                border-white/[0.07]
                px-4
                py-4
              "
            >

              <div>
                <p
                  className="
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.2em]
                    text-brand-primary
                  "
                >
                  Menu
                </p>

                <h2
                  className="
                    mt-1
                    text-lg
                    font-black
                    tracking-tight
                    text-white
                  "
                >
                  Browse Categories
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setIsMenuOpen(false)
                }
                aria-label="Close categories"
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-xl
                  border
                  border-white/[0.07]
                  bg-white/[0.04]
                  text-zinc-400
                  transition-all
                  hover:bg-white/[0.08]
                  hover:text-white
                  active:scale-90
                "
              >
                <X className="h-4 w-4" />
              </button>

            </div>

            {/* ==================================================
                MOBILE FILTERS
            ================================================== */}

            <div
              className="
                shrink-0
                border-b
                border-white/[0.06]
                px-4
                py-3
              "
            >

              <div
                className="
                  grid
                  grid-cols-3
                  gap-2
                "
              >

                {/* ALL */}

                <button
                  type="button"
                  onClick={
                    handleAllFilter
                  }
                  className={`
                    flex
                    h-9
                    items-center
                    justify-center
                    gap-1
                    rounded-xl
                    text-[9px]
                    font-black
                    transition-all

                    ${
                      menuFilter === 'all'
                        ? 'bg-white text-zinc-950'
                        : 'border border-white/[0.06] bg-white/[0.035] text-zinc-500'
                    }
                  `}
                >
                  <Utensils
                    className="h-3 w-3"
                  />
                  All
                </button>

                {/* VEG */}

                <button
                  type="button"
                  onClick={
                    handleVegFilter
                  }
                  className={`
                    flex
                    h-9
                    items-center
                    justify-center
                    gap-1
                    rounded-xl
                    text-[9px]
                    font-black
                    transition-all

                    ${
                      menuFilter === 'veg'
                        ? 'bg-emerald-500 text-white'
                        : 'border border-white/[0.06] bg-white/[0.035] text-zinc-500'
                    }
                  `}
                >
                  <Leaf
                    className="h-3 w-3"
                  />
                  Veg
                </button>

                {/* NON VEG */}

                <button
                  type="button"
                  onClick={
                    handleNonVegFilter
                  }
                  className={`
                    flex
                    h-9
                    items-center
                    justify-center
                    gap-1
                    rounded-xl
                    text-[9px]
                    font-black
                    transition-all

                    ${
                      menuFilter === 'nonveg'
                        ? 'bg-red-500 text-white'
                        : 'border border-white/[0.06] bg-white/[0.035] text-zinc-500'
                    }
                  `}
                >
                  <span
                    className="
                      h-3
                      w-3
                      rounded-full
                      border-2
                      border-current
                    "
                  />
                  Non-Veg
                </button>

              </div>

            </div>

            {/* ==================================================
                CATEGORY LIST
            ================================================== */}

            <div
              className="
                no-scrollbar
                min-h-0
                flex-1
                overflow-y-auto
                overscroll-contain
                px-3
                py-3
              "
            >

              <div
                className="
                  mb-2
                  px-2
                  text-[8px]
                  font-black
                  uppercase
                  tracking-[0.2em]
                  text-zinc-600
                "
              >
                Food Categories
              </div>

              <div
                className="
                  space-y-1
                "
              >

                {categories.map(
                  (category) => {
                    const isActive =
                      activeId ===
                      category.id;

                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() =>
                          handleCategoryClick(
                            category.id
                          )
                        }
                        className={`
                          group
                          flex
                          w-full
                          items-center
                          gap-3
                          rounded-xl
                          px-3
                          py-3
                          text-left
                          transition-all
                          duration-200

                          ${
                            isActive
                              ? 'bg-brand-primary text-white shadow-lg shadow-black/20'
                              : 'text-zinc-400 hover:bg-white/[0.05] hover:text-white'
                          }
                        `}
                      >

                        {/* Category number */}

                        <span
                          className={`
                            flex
                            h-7
                            w-7
                            shrink-0
                            items-center
                            justify-center
                            rounded-lg
                            text-[9px]
                            font-black

                            ${
                              isActive
                                ? 'bg-white/15 text-white'
                                : 'bg-white/[0.04] text-zinc-600'
                            }
                          `}
                        >
                          {String(
                            categories.indexOf(
                              category
                            ) + 1
                          ).padStart(
                            2,
                            '0'
                          )}
                        </span>

                        {/* Category name */}

                        <span
                          className="
                            min-w-0
                            flex-1
                            truncate
                            text-[12px]
                            font-extrabold
                          "
                        >
                          {category.name}
                        </span>

                        {/* Active check */}

                        {isActive ? (
                          <Check
                            className="
                              h-4
                              w-4
                              shrink-0
                              text-white
                            "
                          />
                        ) : (
                          <ChevronRight
                            className="
                              h-4
                              w-4
                              shrink-0
                              text-zinc-700
                              transition-transform
                              group-hover:translate-x-0.5
                              group-hover:text-zinc-400
                            "
                          />
                        )}

                      </button>
                    );
                  }
                )}

              </div>

            </div>

            {/* ==================================================
                PANEL FOOTER
            ================================================== */}

            <div
              className="
                shrink-0
                border-t
                border-white/[0.06]
                px-4
                py-3
              "
            >

              <p
                className="
                  text-center
                  text-[8px]
                  font-bold
                  uppercase
                  tracking-[0.16em]
                  text-zinc-700
                "
              >
                Tap a category to jump
              </p>

            </div>

          </aside>

        </div>
      )}
    </>
  );
};

/*
 * ============================================================
 * MEMOIZED COMPONENT
 * ============================================================
 */

export const CategoryNavigation =
  React.memo(
    CategoryNavigationComponent
  );