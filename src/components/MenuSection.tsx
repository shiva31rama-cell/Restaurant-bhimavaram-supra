import React from "react";
import type { MenuCategory } from "../data/menu";
import { getCategoryImage } from "../data/categoryImages";
import { MenuItem } from "./MenuItem";

interface MenuSectionProps {
  category: MenuCategory;
  onItemClick: (item: MenuCategory["items"][number]) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = React.memo(
  ({ category, onItemClick }) => {
    const categoryImage = getCategoryImage(category.name);
    // Fill the left column first, top-to-bottom, then continue at the top
    // of the right column. Odd counts give the left column one extra item:
    // 39 items -> 20 left + 19 right. Do not stretch either column to fill
    // unused vertical space.
    const breakAt = Math.ceil(category.items.length / 2);
    const columns = [
      category.items.slice(0, breakAt),
      category.items.slice(breakAt),
    ].filter((items) => items.length > 0);

    return (
      <section
        id={category.id}
        aria-labelledby={`${category.id}-heading`}
        className="classic-menu-section scroll-mt-[112px]"
      >
        <div className="classic-menu-section-inner">
          <header className="classic-category-header">
            <div className="classic-category-image-wrap">
              <img
                src={categoryImage}
                alt=""
                loading="lazy"
                decoding="async"
                width="160"
                height="160"
                className="classic-category-image"
              />
            </div>
            <div className="classic-category-copy">
              <p className="classic-category-kicker">
                Suprabhath · Multi Cuisine
              </p>
              <h2
                id={`${category.id}-heading`}
                className="classic-category-title"
              >
                {category.name}
              </h2>
              <p className="classic-category-count">
                {category.items.length}{" "}
                {category.items.length === 1 ? "dish" : "dishes"}
              </p>
            </div>
            <span className="classic-category-number" aria-hidden="true">
              {String(category.items.length).padStart(2, "0")}
            </span>
          </header>

          <div className="classic-menu-columns">
            {columns.map((items, columnIndex) => (
              <div className="classic-menu-items" role="list" key={columnIndex}>
                {items.map((item) => (
                  <MenuItem
                    key={item.id}
                    item={item}
                    categoryName={category.name}
                    onClick={onItemClick}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  },
);
