import {
  lazy,
  Suspense,
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { RestaurantHeader } from './components/RestaurantHeader';
import { CategoryNavigation } from './components/CategoryNavigation';
import { MenuSection } from './components/MenuSection';
import { Footer } from './components/Footer';

import { RESTAURANT_INFO } from './config/restaurant';
import { MENU_DATA } from './data/menu';

import type { MenuItemData } from './data/menu';

/*
 * ============================================================
 * LAZY-LOADED FOOD DETAILS
 * ============================================================
 *
 * The details modal is loaded only when the customer opens
 * a food item.
 *
 * This keeps the initial menu bundle smaller.
 */

const MenuItemDetails = lazy(
  () =>
    import(
      './components/MenuItemDetails'
    ).then((module) => ({
      default:
        module.MenuItemDetails,
    }))
);

/*
 * ============================================================
 * MENU FILTER
 * ============================================================
 */

export type MenuFilter =
  | 'all'
  | 'veg'
  | 'nonveg';

/*
 * ============================================================
 * APP
 * ============================================================
 */

function App() {

  /*
   * ============================================================
   * SEARCH
   * ============================================================
   *
   * searchQuery:
   * The value currently shown inside the search box.
   *
   * deferredSearchQuery:
   * A deferred version used for filtering the menu.
   *
   * This keeps typing responsive when the menu contains a
   * large number of dishes.
   */

  const [searchQuery, setSearchQuery] =
    useState('');

  const deferredSearchQuery =
    useDeferredValue(searchQuery);

  /*
   * ============================================================
   * FOOD FILTER
   * ============================================================
   */

  const [menuFilter, setMenuFilter] =
    useState<MenuFilter>('all');

  /*
   * ============================================================
   * SELECTED MENU ITEM
   * ============================================================
   *
   * null:
   * No details modal is open.
   *
   * MenuItemData:
   * Details modal is open for this dish.
   */

  const [selectedItem, setSelectedItem] =
    useState<MenuItemData | null>(
      null
    );

  /*
   * ============================================================
   * RESTAURANT THEME
   * ============================================================
   *
   * Theme values are supplied from restaurant.ts.
   *
   * This allows the same menu application to be reused for
   * different restaurants without hard-coding the primary
   * colors throughout the components.
   */

  useEffect(() => {

    const root =
      document.documentElement;

    root.style.setProperty(
      '--color-primary',
      RESTAURANT_INFO.theme.primary
    );

    root.style.setProperty(
      '--color-primary-hover',
      RESTAURANT_INFO.theme.hover
    );

    root.style.setProperty(
      '--color-primary-light',
      RESTAURANT_INFO.theme.light
    );

  }, []);

  /*
   * ============================================================
   * BROWSER SCROLL RESTORATION
   * ============================================================
   *
   * Let the browser restore scroll position naturally when the
   * customer navigates back to the menu.
   */

  useEffect(() => {

    if (
      'scrollRestoration' in
      window.history
    ) {
      window.history.scrollRestoration =
        'manual';
    }

    return () => {

      if (
        'scrollRestoration' in
        window.history
      ) {
        window.history.scrollRestoration =
          'auto';
      }

    };

  }, []);

  /*
   * ============================================================
   * FILTER MENU
   * ============================================================
   *
   * Search works against:
   *
   * - Food name
   * - Description
   * - Badge
   *
   * The original MENU_DATA is never modified.
   *
   * The deferred search value is used so the input itself
   * remains responsive while the menu filtering work happens
   * separately.
   */

  const filteredCategories =
    useMemo(() => {

      const normalizedSearch =
        deferredSearchQuery
          .trim()
          .toLowerCase();

      return MENU_DATA
        .map((category) => {

          const filteredItems =
            category.items.filter(
              (item) => {

                /*
                 * ==================================================
                 * DIET FILTER
                 * ==================================================
                 */

                const matchesDiet =
                  menuFilter === 'all' ||
                  (
                    menuFilter === 'veg' &&
                    item.isVeg
                  ) ||
                  (
                    menuFilter === 'nonveg' &&
                    !item.isVeg
                  );

                /*
                 * ==================================================
                 * SEARCHABLE TEXT
                 * ==================================================
                 */

                const searchableText = [
                  item.name,
                  item.description ?? '',
                  item.badge ?? '',
                ]
                  .join(' ')
                  .toLowerCase();

                /*
                 * ==================================================
                 * SEARCH MATCH
                 * ==================================================
                 */

                const matchesSearch =
                  normalizedSearch.length === 0 ||
                  searchableText.includes(
                    normalizedSearch
                  );

                return (
                  matchesDiet &&
                  matchesSearch
                );
              }
            );

          return {
            ...category,
            items: filteredItems,
          };

        })
        /*
         * Remove empty categories after
         * filtering.
         */
        .filter(
          (category) =>
            category.items.length > 0
        );

    }, [
      deferredSearchQuery,
      menuFilter,
    ]);

  /*
   * ============================================================
   * TOTAL VISIBLE ITEMS
   * ============================================================
   */

  const totalVisibleItems =
    useMemo(
      () =>
        filteredCategories.reduce(
          (
            total,
            category
          ) =>
            total +
            category.items.length,
          0
        ),
      [filteredCategories]
    );

  /*
   * ============================================================
   * ACTIVE FILTER
   * ============================================================
   */

  const hasActiveFilter =
    searchQuery.trim().length > 0 ||
    menuFilter !== 'all';

  /*
   * ============================================================
   * CLEAR FILTERS
   * ============================================================
   */

  const clearFilters = useCallback(() => {

    setSearchQuery('');
    setMenuFilter('all');

  }, []);

  /*
   * ============================================================
   * SEARCH CHANGE
   * ============================================================
   *
   * Kept as a stable callback so CategoryNavigation can remain
   * memoized.
   */

  const handleSearchChange =
    useCallback(
      (value: string) => {
        setSearchQuery(value);
      },
      []
    );

  /*
   * ============================================================
   * FILTER CHANGE
   * ============================================================
   *
   * Stable callback for CategoryNavigation.
   */

  const handleFilterChange =
    useCallback(
      (filter: MenuFilter) => {
        setMenuFilter(filter);
      },
      []
    );

  /*
   * ============================================================
   * OPEN FOOD DETAILS
   * ============================================================
   *
   * Stable callback for MenuSection / MenuItem.
   */

  const handleItemClick =
    useCallback(
      (item: MenuItemData) => {
        setSelectedItem(item);
      },
      []
    );

  /*
   * ============================================================
   * CLOSE FOOD DETAILS
   * ============================================================
   */

  const handleCloseDetails =
    useCallback(() => {
      setSelectedItem(null);
    }, []);

  /*
   * ============================================================
   * BODY SCROLL LOCK
   * ============================================================
   *
   * The modal component also protects background scrolling.
   * This additional state-aware guard prevents a visible
   * background scroll while the modal is being loaded.
   */

  useEffect(() => {

    if (!selectedItem) {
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

  }, [selectedItem]);

  /*
   * ============================================================
   * UI
   * ============================================================
   */

  return (
    <div
      className="
        min-h-screen
        bg-[#070707]
        text-zinc-100
        selection:bg-brand-primary/30
        selection:text-white
      "
    >

      {/* ======================================================
          AMBIENT BACKGROUND
          ====================================================== */}

      <div
        className="
          pointer-events-none
          fixed
          inset-0
          -z-10
          overflow-hidden
        "
        aria-hidden="true"
      >

        <div
          className="
            absolute
            left-1/2
            top-[-260px]
            h-[520px]
            w-[760px]
            -translate-x-1/2
            rounded-full
            bg-brand-primary/[0.055]
            blur-[120px]
          "
        />

        <div
          className="
            absolute
            bottom-[-300px]
            right-[-180px]
            h-[520px]
            w-[520px]
            rounded-full
            bg-brand-primary/[0.035]
            blur-[120px]
          "
        />

      </div>

      {/* ======================================================
          MAIN APPLICATION SURFACE
          ====================================================== */}

      <div
        className="
          mx-auto
          min-h-screen
          w-full
          overflow-hidden
          bg-[#0d0d0d]
          shadow-2xl
          shadow-black/50

          sm:border-x
          sm:border-white/[0.055]

          lg:max-w-[1440px]
          xl:max-w-[1540px]
        "
      >

        {/* ====================================================
            RESTAURANT HEADER
            ==================================================== */}

        <RestaurantHeader />

        {/* ====================================================
            SEARCH + FILTER + CATEGORY NAVIGATION
            ==================================================== */}

        <CategoryNavigation
          categories={
            filteredCategories
          }
          searchQuery={
            searchQuery
          }
          onSearchChange={
            handleSearchChange
          }
          menuFilter={
            menuFilter
          }
          onFilterChange={
            handleFilterChange
          }
        />

        {/* ====================================================
            MAIN MENU
            ==================================================== */}

        <main
          className="
            min-h-[55vh]
            bg-[#0d0d0d]
          "
        >

          {filteredCategories.length >
          0 ? (

            <div
              className="
                animate-menu-enter
              "
            >

              {filteredCategories.map(
                (category) => (

                  <MenuSection
                    key={category.id}
                    category={category}
                    onItemClick={
                      handleItemClick
                    }
                  />

                )
              )}

            </div>

          ) : (

            /* ==================================================
               NO RESULTS
               ================================================== */

            <section
              className="
                flex
                min-h-[55vh]
                items-center
                justify-center
                px-5
                py-20
                md:px-8
                md:py-28
              "
            >

              <div
                className="
                  mx-auto
                  flex
                  max-w-md
                  flex-col
                  items-center
                  text-center
                "
              >

                {/* Search icon */}

                <div
                  className="
                    mb-6
                    flex
                    h-20
                    w-20
                    items-center
                    justify-center
                    rounded-3xl
                    border
                    border-white/[0.08]
                    bg-white/[0.035]
                    text-3xl
                    shadow-2xl
                    shadow-black/20
                  "
                  aria-hidden="true"
                >
                  🔎
                </div>

                <p
                  className="
                    text-[10px]
                    font-black
                    uppercase
                    tracking-[0.2em]
                    text-brand-primary
                  "
                >
                  Menu Search
                </p>

                <h2
                  className="
                    mt-2
                    text-2xl
                    font-black
                    tracking-tight
                    text-white
                    md:text-3xl
                  "
                >
                  No dishes found
                </h2>

                <p
                  className="
                    mt-3
                    max-w-sm
                    text-sm
                    leading-6
                    text-zinc-500
                  "
                >
                  We couldn't find any dishes
                  matching your search or
                  selected food preference.
                </p>

                <button
                  type="button"
                  onClick={
                    clearFilters
                  }
                  className="
                    mt-7
                    rounded-2xl
                    bg-brand-primary
                    px-6
                    py-3.5
                    text-sm
                    font-black
                    text-white
                    shadow-xl
                    shadow-black/30
                    transition-all
                    duration-200
                    hover:-translate-y-0.5
                    hover:bg-brand-primary-hover
                    hover:shadow-2xl
                    active:translate-y-0
                    focus:outline-none
                    focus:ring-2
                    focus:ring-brand-primary
                    focus:ring-offset-2
                    focus:ring-offset-[#0d0d0d]
                  "
                >
                  Show All Dishes
                </button>

              </div>

            </section>

          )}

          {/* ==================================================
              FILTER RESULT BAR
              ================================================== */}

          {hasActiveFilter &&
            filteredCategories.length >
              0 && (

              <div
                className="
                  border-t
                  border-white/[0.055]
                  bg-[#0b0b0b]
                  px-4
                  py-4
                  sm:px-5
                  md:px-8
                  md:py-5
                "
              >

                <div
                  className="
                    mx-auto
                    flex
                    max-w-6xl
                    items-center
                    justify-between
                    gap-4
                    rounded-2xl
                    border
                    border-white/[0.07]
                    bg-white/[0.025]
                    px-4
                    py-3.5
                    shadow-lg
                    shadow-black/10
                  "
                >

                  <div
                    className="
                      min-w-0
                    "
                  >

                    <p
                      className="
                        text-[10px]
                        font-black
                        uppercase
                        tracking-[0.16em]
                        text-zinc-600
                      "
                    >
                      Current selection
                    </p>

                    <p
                      className="
                        mt-0.5
                        text-xs
                        font-medium
                        text-zinc-500
                        md:text-sm
                      "
                    >
                      Showing{' '}

                      <span
                        className="
                          font-black
                          text-zinc-200
                        "
                      >
                        {totalVisibleItems}
                      </span>{' '}

                      {totalVisibleItems ===
                      1
                        ? 'dish'
                        : 'dishes'}
                    </p>

                  </div>

                  <button
                    type="button"
                    onClick={
                      clearFilters
                    }
                    className="
                      shrink-0
                      rounded-xl
                      px-3
                      py-2
                      text-xs
                      font-black
                      text-brand-primary
                      transition-all
                      duration-200
                      hover:bg-brand-primary/10
                      hover:text-brand-primary-hover
                      focus:outline-none
                      focus:ring-2
                      focus:ring-brand-primary
                    "
                  >
                    Clear filters
                  </button>

                </div>

              </div>
            )}

        </main>

        {/* ====================================================
            FOOTER
            ==================================================== */}

        <Footer />

      </div>

      {/* ======================================================
          FOOD DETAILS MODAL
          ====================================================== */}

      {selectedItem && (

        <Suspense
          fallback={

            <div
              className="
                fixed
                inset-0
                z-[100]
                flex
                items-center
                justify-center
                bg-black/80
                p-5
                backdrop-blur-md
              "
              role="status"
              aria-live="polite"
              aria-label="
                Loading food details
              "
            >

              <div
                className="
                  flex
                  min-w-[190px]
                  flex-col
                  items-center
                  gap-4
                  rounded-3xl
                  border
                  border-white/[0.08]
                  bg-[#151515]
                  px-8
                  py-8
                  shadow-2xl
                  shadow-black/50
                "
              >

                <div
                  className="
                    h-9
                    w-9
                    animate-spin
                    rounded-full
                    border-2
                    border-white/10
                    border-t-brand-primary
                  "
                />

                <div
                  className="
                    text-center
                  "
                >

                  <p
                    className="
                      text-sm
                      font-black
                      text-white
                    "
                  >
                    Loading dish
                  </p>

                  <p
                    className="
                      mt-1
                      text-[10px]
                      font-semibold
                      text-zinc-600
                    "
                  >
                    Preparing details...
                  </p>

                </div>

              </div>

            </div>
          }
        >

          <MenuItemDetails
            item={
              selectedItem
            }
            onClose={
              handleCloseDetails
            }
          />

        </Suspense>

      )}

    </div>
  );
}

export default App;