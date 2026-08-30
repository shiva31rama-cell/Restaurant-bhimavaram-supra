import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  Search,
  X,
  SlidersHorizontal,
  Leaf,
  Utensils,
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
 * CATEGORY NAVIGATION COMPONENT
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
   * CLICK SCROLL STATE
   * ============================================================
   *
   * Prevents IntersectionObserver from fighting with manual
   * category navigation.
   */

  const isClickScrolling =
    useRef(false);

  /*
   * ============================================================
   * NAVIGATION CONTAINER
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
   * CENTER ACTIVE NAVIGATION BUTTON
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
              8,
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

        /*
         * Give smooth scrolling enough time
         * to complete before IntersectionObserver
         * becomes active again.
         */

        window.setTimeout(() => {
          isClickScrolling.current =
            false;
        }, 800);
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
   */

  useEffect(() => {

    if (categories.length === 0) {
      return;
    }

    const observerOptions:
      IntersectionObserverInit = {
      root: null,

      /*
       * Account for the sticky navigation.
       */

      rootMargin:
        '-22% 0px -62% 0px',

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

        /*
         * Get currently intersecting sections.
         */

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
         * Pick the section closest to
         * the top of the viewport.
         */

        const closestEntry =
          visibleEntries.reduce(
            (
              closest,
              current
            ) => {

              const closestDistance =
                Math.abs(
                  closest
                    .boundingClientRect
                    .top
                );

              const currentDistance =
                Math.abs(
                  current
                    .boundingClientRect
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

        if (id) {
          setActiveId(id);

          centerNavButton(id);
        }
      };

    const observer =
      new IntersectionObserver(
        handleIntersection,
        observerOptions
      );

    /*
     * Observe current categories.
     */

    categories.forEach(
      (category) => {

        const element =
          document.getElementById(
            category.id
          );

        if (element) {
          observer.observe(
            element
          );
        }
      }
    );

    /*
     * Cleanup.
     */

    return () => {

      categories.forEach(
        (category) => {

          const element =
            document.getElementById(
              category.id
            );

          if (element) {
            observer.unobserve(
              element
            );
          }
        }
      );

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
   * SEARCH INPUT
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
   * UI
   * ============================================================
   */

  return (
    <nav
      ref={navRef}
      className="
        sticky
        top-0
        z-40
        w-full
        border-b
        border-white/[0.07]
        bg-[#111111]/90
        shadow-2xl
        shadow-black/20
        backdrop-blur-2xl
      "
    >

      {/* ======================================================
          SEARCH + FOOD FILTER
          ====================================================== */}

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

          <div
            className="
              flex
              flex-col
              gap-3
              md:flex-row
              md:items-center
            "
          >

            {/* ==================================================
                SEARCH
                ================================================== */}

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
                placeholder="
                  Search dishes, biryani,
                  chicken, lassi...
                "
                aria-label="
                  Search menu items
                "
                className="
                  h-12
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
                "
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={
                    handleClearSearch
                  }
                  aria-label="
                    Clear search
                  "
                  className="
                    absolute
                    right-3
                    top-1/2
                    flex
                    h-8
                    w-8
                    -translate-y-1/2
                    items-center
                    justify-center
                    rounded-xl
                    text-zinc-500
                    transition-colors
                    hover:bg-white/10
                    hover:text-white
                    focus:outline-none
                    focus:ring-2
                    focus:ring-brand-primary
                  "
                >
                  <X
                    className="h-4 w-4"
                  />
                </button>
              )}

            </div>

            {/* ==================================================
                FOOD FILTER
                ================================================== */}

            <div
              className="
                flex
                h-12
                shrink-0
                items-center
                rounded-2xl
                border
                border-white/[0.08]
                bg-white/[0.035]
                p-1
              "
              role="group"
              aria-label="
                Food type filter
              "
            >

              <div
                className="
                  pointer-events-none
                  hidden
                  pl-2
                  pr-1
                  text-zinc-600
                  md:block
                "
              >
                <SlidersHorizontal
                  className="h-4 w-4"
                />
              </div>

              {/* ==================================================
                  ALL
                  ================================================== */}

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

              {/* ==================================================
                  VEG
                  ================================================== */}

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

              {/* ==================================================
                  NON VEG
                  ================================================== */}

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
                  text-[11px]
                  font-semibold
                  text-zinc-600
                "
              >
                Filtering:
              </span>

              {searchQuery && (
                <span
                  className="
                    max-w-[180px]
                    truncate
                    rounded-full
                    bg-white/[0.06]
                    px-2.5
                    py-1
                    text-[10px]
                    font-bold
                    text-zinc-300
                  "
                >
                  “{searchQuery}”
                </span>
              )}

              {menuFilter === 'veg' && (
                <span
                  className="
                    rounded-full
                    bg-emerald-500/10
                    px-2.5
                    py-1
                    text-[10px]
                    font-bold
                    text-emerald-400
                  "
                >
                  Vegetarian
                </span>
              )}

              {menuFilter === 'nonveg' && (
                <span
                  className="
                    rounded-full
                    bg-red-500/10
                    px-2.5
                    py-1
                    text-[10px]
                    font-bold
                    text-red-400
                  "
                >
                  Non-Vegetarian
                </span>
              )}

            </div>
          )}

        </div>

      </div>

      {/* ========================================================
          CATEGORY NAVIGATION
          ======================================================== */}

      {categories.length > 0 && (

        <div
          ref={navContainerRef}
          className="
            no-scrollbar
            flex
            overflow-x-auto
            border-t
            border-white/[0.045]
            px-4
            py-2.5
            scroll-smooth
            md:px-6
          "
          role="tablist"
          aria-label="
            Menu categories
          "
        >

          <div
            className="
              mx-auto
              flex
              min-w-max
              gap-2
              md:w-full
              md:max-w-6xl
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
                      rounded-xl
                      px-3.5
                      py-2
                      text-[11px]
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
                  </button>
                );
              }
            )}

          </div>

        </div>

      )}

    </nav>
  );
};

/*
 * ============================================================
 * REACT MEMO
 * ============================================================
 *
 * Prevents CategoryNavigation from rendering when all of its
 * props remain referentially unchanged.
 */

export const CategoryNavigation =
  React.memo(
    CategoryNavigationComponent
  );