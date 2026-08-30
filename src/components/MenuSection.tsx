import React from 'react';
import {
  ChevronRight,
  Utensils,
} from 'lucide-react';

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

  const itemCount =
    items.length;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="
        relative
        scroll-mt-[150px]
        overflow-hidden
        border-b
        border-white/[0.055]
        px-4
        py-8
        last:border-b-0

        sm:px-5
        sm:py-9

        md:px-8
        md:py-11

        lg:px-10
        lg:py-12

        [content-visibility:auto]
        [contain-intrinsic-size:auto_560px]
      "
    >

      {/* ======================================================
          SECTION AMBIENT GLOW
          ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          -right-32
          -top-32
          h-64
          w-64
          rounded-full
          bg-brand-primary/[0.025]
          blur-[90px]
        "
        aria-hidden="true"
      />

      {/* ======================================================
          SECTION HEADING
          ====================================================== */}

      <header
        className="
          relative
          z-10
          mb-6
          flex
          items-center
          gap-3

          sm:mb-7

          md:mb-8
        "
      >

        {/* Category icon */}

        <div
          className="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-xl
            border
            border-brand-primary/15
            bg-brand-primary/[0.07]
            text-brand-primary
            shadow-lg
            shadow-black/10

            sm:h-11
            sm:w-11
          "
          aria-hidden="true"
        >
          <Utensils
            className="
              h-4
              w-4
              stroke-[1.8]

              sm:h-[18px]
              sm:w-[18px]
            "
          />
        </div>

        {/* Category information */}

        <div
          className="
            min-w-0
          "
        >

          <div
            className="
              flex
              min-w-0
              items-center
              gap-2.5
            "
          >

            <h2
              id={`${id}-heading`}
              className="
                line-clamp-1
                text-[15px]
                font-black
                uppercase
                tracking-[0.10em]
                text-white

                sm:text-base

                md:text-lg
                md:tracking-[0.12em]
              "
            >
              {name}
            </h2>

            {/* Count badge */}

            <span
              className="
                shrink-0
                rounded-full
                border
                border-white/[0.07]
                bg-white/[0.035]
                px-2
                py-1
                text-[8px]
                font-black
                uppercase
                tracking-[0.12em]
                text-zinc-600
              "
            >
              {itemCount}
            </span>

          </div>

          <p
            className="
              mt-1
              text-[9px]
              font-bold
              uppercase
              tracking-[0.18em]
              text-zinc-600

              sm:text-[10px]
            "
          >
            {itemCount === 1
              ? '1 dish available'
              : `${itemCount} dishes available`}
          </p>

        </div>

        {/* Heading divider */}

        <div
          className="
            ml-auto
            h-px
            min-w-[30px]
            flex-1
            bg-gradient-to-r
            from-white/[0.10]
            via-white/[0.045]
            to-transparent

            sm:min-w-[60px]
          "
          aria-hidden="true"
        />

        {/* Small decorative arrow */}

        <div
          className="
            hidden
            h-8
            w-8
            shrink-0
            items-center
            justify-center
            rounded-full
            border
            border-white/[0.06]
            bg-white/[0.025]
            text-zinc-700

            md:flex
          "
          aria-hidden="true"
        >
          <ChevronRight
            className="
              h-4
              w-4
            "
          />
        </div>

      </header>

      {/* ======================================================
          ITEMS GRID
          ====================================================== */}

      <div
        className="
          relative
          z-10
          grid
          grid-cols-1
          gap-3.5

          sm:gap-4

          md:grid-cols-2
          md:gap-4

          xl:gap-5
        "
      >

        {items.map((item) => (

          <div
            key={item.id}
            className="
              min-w-0
              [content-visibility:auto]
              [contain-intrinsic-size:auto_170px]
            "
          >

            <MenuItem
              item={item}
              onClick={onItemClick}
            />

          </div>

        ))}

      </div>

      {/* ======================================================
          SECTION FOOTER
          ====================================================== */}

      <div
        className="
          relative
          z-10
          mt-6
          flex
          items-center
          gap-3

          md:mt-7
        "
        aria-hidden="true"
      >

        <div
          className="
            h-px
            flex-1
            bg-gradient-to-r
            from-transparent
            to-white/[0.05]
          "
        />

        <span
          className="
            text-[7px]
            font-black
            uppercase
            tracking-[0.22em]
            text-zinc-800
          "
        >
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </span>

        <div
          className="
            h-px
            flex-1
            bg-gradient-to-l
            from-transparent
            to-white/[0.05]
          "
        />

      </div>

    </section>
  );
};

/*
 * ============================================================
 * REACT MEMO
 * ============================================================
 *
 * Prevent unnecessary category re-renders when the category
 * object and item-click callback remain unchanged.
 */

export const MenuSection = React.memo(
  MenuSectionComponent
);