import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { RestaurantHeader } from "./components/RestaurantHeader";
import { CategoryNavigation } from "./components/CategoryNavigation";
import { MenuSection } from "./components/MenuSection";
import { Footer } from "./components/Footer";
import { CartBar } from "./components/CartBar";
import { CartDrawer } from "./components/CartDrawer";
import { WelcomePage } from "./components/WelcomePage";
import { MenuItemDetails } from "./components/MenuItemDetails";
import { CartProvider } from "./context/CartContext";
import { AppErrorBoundary } from "./components/AppErrorBoundary";
import { RESTAURANT_INFO } from "./config/restaurant";
import wordmark from "./assets/suprabhath-wordmark.png";
import { MENU_DATA } from "./data/menu";
import type { MenuItemData } from "./data/menu";

export type MenuFilter = "all" | "veg" | "nonveg";
export type AppPage = "welcome" | "menu";

const PAGE_SESSION_KEY = "suprabhath-current-page";

const getInitialPage = (): AppPage => {
  try {
    return sessionStorage.getItem(PAGE_SESSION_KEY) === "menu"
      ? "menu"
      : "welcome";
  } catch {
    return "welcome";
  }
};

const rememberPage = (page: AppPage) => {
  try {
    sessionStorage.setItem(PAGE_SESSION_KEY, page);
  } catch {
    /* Storage unavailable; keep the app usable. */
  }
};

function App() {
  const [page, setPage] = useState<AppPage>(getInitialPage);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuFilter, setMenuFilter] = useState<MenuFilter>("all");
  const [selectedItem, setSelectedItem] = useState<MenuItemData | null>(null);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    rememberPage(page);
  }, [page]);

  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty(
      "--color-primary",
      RESTAURANT_INFO.theme.primary,
    );
    root.style.setProperty(
      "--color-primary-hover",
      RESTAURANT_INFO.theme.hover,
    );
    root.style.setProperty(
      "--color-primary-light",
      RESTAURANT_INFO.theme.light,
    );
    root.style.setProperty(
      "--color-accent",
      RESTAURANT_INFO.theme.accent,
    );
    root.style.setProperty(
      "--menu-bg",
      RESTAURANT_INFO.theme.pageBackground,
    );
    root.style.setProperty(
      "--menu-surface",
      RESTAURANT_INFO.theme.surface,
    );
  }, []);

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return MENU_DATA.map((category) => {
      const items = category.items.filter((item) => {
        const searchable =
          `${category.name} ${item.name} ${item.description ?? ""} ${item.badge ?? ""}`.toLowerCase();

        if (query && !searchable.includes(query)) {
          return false;
        }

        if (menuFilter === "veg") {
          return item.isVeg;
        }

        if (menuFilter === "nonveg") {
          return !item.isVeg;
        }

        return true;
      });

      return items.length ? { ...category, items } : null;
    }).filter(
      (category): category is NonNullable<typeof category> =>
        category !== null,
    );
  }, [searchQuery, menuFilter]);

  const totalVisibleItems = useMemo(
    () =>
      filteredCategories.reduce(
        (total, category) => total + category.items.length,
        0,
      ),
    [filteredCategories],
  );

  const hasActiveFilter =
    searchQuery.trim().length > 0 || menuFilter !== "all";

  const clearFilters = useCallback(() => {
    setSearchQuery("");
    setMenuFilter("all");

    window.requestAnimationFrame(() =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    );
  }, []);

  const handleFilterChange = useCallback((filter: MenuFilter) => {
    setMenuFilter(filter);

    window.requestAnimationFrame(() =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    );
  }, []);

  const handleItemClick = useCallback(
    (item: MenuItemData) => setSelectedItem(item),
    [],
  );

  const handleSpecialItemClick = useCallback(
    (item: MenuItemData) => setSelectedItem(item),
    [],
  );

  const handleCloseDetails = useCallback(() => setSelectedItem(null), []);

  const openMenu = useCallback(() => {
    setPage("menu");
    rememberPage("menu");
    setSelectedItem(null);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const refreshCurrentPage = useCallback(() => {
    rememberPage(page);
    window.location.reload();
  }, [page]);

  const openWelcome = useCallback(() => {
    setPage("welcome");
    rememberPage("welcome");
    setSearchQuery("");
    setMenuFilter("all");
    setSelectedItem(null);
    setCartOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <AppErrorBoundary>
      <CartProvider>
        <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[var(--menu-bg)] text-[var(--menu-text)]">
          {page === "menu" && <RestaurantHeader />}

          {page === "welcome" ? (
            <WelcomePage
              restaurant={RESTAURANT_INFO}
              categories={MENU_DATA}
              onViewMenu={openMenu}
              onRefresh={refreshCurrentPage}
              onSpecialItemClick={handleSpecialItemClick}
            />
          ) : (
            <main
              id="menu"
              className="w-full max-w-full overflow-x-clip bg-[var(--menu-bg)]"
            >
              <div className="sticky top-[66px] z-30 border-b border-[#e6dccd] bg-[#fffdf9]/96 px-3 py-1 md:top-[59px]">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={openWelcome}
                    className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[9px] font-bold text-[#665a4d] transition hover:bg-[#f4eee2] hover:text-[var(--color-primary)]"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    Restaurant Home
                  </button>
                </div>
              </div>

              {/* Suprabhath emblem and original wordmark form one clear brand lockup. */}
              <section className="menu-hero">
                <div className="mx-auto flex max-w-5xl flex-col items-center px-3 py-3 text-center sm:px-5 sm:py-5">
                  <img
                    src={RESTAURANT_INFO.logo}
                    alt="Suprabhath flame emblem"
                    width="112"
                    height="112"
                    className="brand-symbol-image h-20 w-20 object-contain sm:h-24 sm:w-24"
                    decoding="async"
                  />
                  <img
                    src={wordmark}
                    alt="Suprabhath"
                    width={420}
                    className="menu-hero-wordmark mt-1 block h-auto w-[min(78vw,320px)] max-h-14 object-contain sm:w-[min(70vw,380px)] sm:max-h-16"
                    decoding="async"
                  />
                  <p className="mx-auto mt-2 max-w-xl text-[9px] leading-4 text-[#766b5e] sm:mt-3 sm:text-[12px]">
                    Authentic flavours, generous portions and family-style
                    dining in Bhimavaram.
                  </p>
                </div>
              </section>

              <CategoryNavigation
                categories={filteredCategories}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                menuFilter={menuFilter}
                onFilterChange={handleFilterChange}
                onRefresh={refreshCurrentPage}
              />

              {filteredCategories.length > 0 ? (
                <div className="animate-menu-enter">
                  {filteredCategories.map((category) => (
                    <MenuSection
                      key={category.id}
                      category={category}
                      onItemClick={handleItemClick}
                    />
                  ))}
                </div>
              ) : (
                <section className="flex min-h-[40vh] items-center justify-center px-5 py-16">
                  <div className="text-center">
                    <p className="text-xs font-bold uppercase tracking-[.16em] text-[#9a8b78]">
                      Menu search
                    </p>

                    <h2 className="font-display mt-2 text-2xl font-bold">
                      No dishes found
                    </h2>

                    <p className="mt-2 text-sm text-[var(--menu-muted)]">
                      Try another dish name or reset the filters.
                    </p>

                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-5 rounded-full bg-[var(--color-primary)] px-5 py-3 text-sm font-bold text-white"
                    >
                      Show all dishes
                    </button>
                  </div>
                </section>
              )}

              {hasActiveFilter && filteredCategories.length > 0 && (
                <div className="border-t border-[#e6dccd] px-3 py-3">
                  <div className="mx-auto flex max-w-4xl items-center justify-between rounded-xl border border-[#e6dccd] bg-white px-3 py-2">
                    <p className="text-xs text-[var(--menu-muted)]">
                      Showing{" "}
                      <strong className="text-[var(--menu-text)]">
                        {totalVisibleItems}
                      </strong>{" "}
                      {totalVisibleItems === 1 ? "dish" : "dishes"}
                    </p>

                    <button
                      type="button"
                      onClick={clearFilters}
                      className="text-xs font-bold text-[var(--color-primary)]"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              )}
            </main>
          )}

          <Footer logoOverride={RESTAURANT_INFO.logo} />

          <CartBar onOpen={() => setCartOpen(true)} />

          <CartDrawer
            open={cartOpen}
            onClose={() => setCartOpen(false)}
          />

          {selectedItem && (
            <MenuItemDetails
              item={selectedItem}
              onClose={handleCloseDetails}
            />
          )}
        </div>
      </CartProvider>
    </AppErrorBoundary>
  );
}

export default App;
