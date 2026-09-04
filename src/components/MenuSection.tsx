import React from 'react';

import type { MenuCategory } from '../data/menu';
import { MenuItem } from './MenuItem';

interface MenuSectionProps {
  category: MenuCategory;
  onItemClick: (
    item: MenuCategory['items'][number]
  ) => void;
}

const MenuSectionComponent: React.FC<
  MenuSectionProps
> = ({
  category,
  onItemClick,
}) => {
  const {
    name,
    id,
    items,
  } = category;

  const itemCount = items.length;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="
        scroll-mt-[145px]
        px-3
        py-5

        sm:px-4
        sm:py-6

        md:px-6
        md:py-7
      "
    >

      {/* =====================================================
          CATEGORY HEADER
      ===================================================== */}

      <header
        className="
          mb-3
          flex
          items-center
          gap-2.5
        "
      >

        {/* small category marker */}

        <div
          className="
            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center
            rounded-lg
            border
            border-brand-primary/15
            bg-brand-primary/[0.07]
            text-brand-primary
          "
          aria-hidden="true"
        >
          <span className="text-xs">
            🍴
          </span>
        </div>

        {/* name */}

        <div className="min-w-0">

          <div
            className="
              flex
              items-center
              gap-2
            "
          >
            <h2
              id={`${id}-heading`}
              className="
                truncate
                text-sm
                font-black
                uppercase
                tracking-[0.08em]
                text-white
              "
            >
              {name}
            </h2>

            <span
              className="
                shrink-0
                rounded-full
                bg-white/[0.05]
                px-1.5
                py-0.5
                text-[7px]
                font-black
                text-zinc-600
              "
            >
              {itemCount}
            </span>
          </div>

        </div>

        {/* divider */}

        <div
          className="
            h-px
            flex-1
            bg-gradient-to-r
            from-white/[0.08]
            to-transparent
          "
          aria-hidden="true"
        />

      </header>

      {/* =====================================================
          COMPACT FOOD GRID
      ===================================================== */}

{/* ======================================================
    ITEMS GRID
    ====================================================== */}

<div
  className="
    relative
    z-10
    grid
    grid-cols-2
    gap-2.5

    sm:gap-3

    md:grid-cols-2
    md:gap-4

    lg:grid-cols-3

    xl:gap-5
  "
>
  {items.map((item) => (
    <div
      key={item.id}
      className="
        min-w-0
        [content-visibility:auto]
        [contain-intrinsic-size:auto_280px]
      "
    >
      <MenuItem
        item={item}
        onClick={onItemClick}
      />
    </div>
  ))}
</div>

    </section>
  );
};

export const MenuSection = React.memo(
  MenuSectionComponent
);