import React from 'react';
import {
  ChevronRight,
  Sparkles,
  Star,
  UtensilsCrossed,
} from 'lucide-react';

import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';

interface MenuItemProps {
  item: MenuItemData;
  onClick: (item: MenuItemData) => void;
}

/*
 * ============================================================
 * MENU ITEM
 * ============================================================
 *
 * Premium responsive food card.
 *
 * Existing functionality preserved:
 *
 * - Original food name
 * - Description
 * - Single price
 * - Full / Half price
 * - Custom price label
 * - Veg / Non-Veg
 * - Popular badge
 * - New badge
 * - Custom badge
 * - Availability
 * - Image fallback
 * - Click-to-details
 * - React.memo
 *
 * No translation or transliteration is performed.
 */

const MenuItemComponent: React.FC<MenuItemProps> = ({
  item,
  onClick,
}) => {
  const {
    name,
    description,
    price,
    fullPrice,
    halfPrice,
    priceLabel,
    image,
    isVeg,
    isPopular,
    isNew,
    badge,
    isAvailable,
  } = item;

  const {
    currencySymbol,
  } = RESTAURANT_INFO;

  /*
   * ============================================================
   * ORIGINAL NAME
   * ============================================================
   */

  const displayName = name;

  /*
   * ============================================================
   * PRICE CHECKS
   * ============================================================
   */

  const hasFullHalfPrice =
    fullPrice !== undefined ||
    halfPrice !== undefined;

  const hasSinglePrice =
    price !== undefined;

  const hasPriceLabel =
    priceLabel !== undefined &&
    priceLabel.trim() !== '';

  /*
   * ============================================================
   * PRICE RENDERER
   * ============================================================
   */

  const renderPrice = () => {

    /*
     * Special price label
     */

    if (hasPriceLabel) {
      return (
        <span
          className="
            text-sm
            font-black
            tracking-tight
            text-white
            md:text-base
          "
        >
          {priceLabel}
        </span>
      );
    }

    /*
     * Full / Half
     */

    if (hasFullHalfPrice) {
      return (
        <div
          className="
            flex
            flex-wrap
            items-center
            gap-2
            text-sm
            font-black
            tracking-tight
            text-white
            md:text-base
          "
        >

          {fullPrice !== undefined && (
            <span>
              Full {currencySymbol}
              {fullPrice}
            </span>
          )}

          {fullPrice !== undefined &&
            halfPrice !== undefined && (
              <span
                className="
                  text-zinc-700
                "
                aria-hidden="true"
              >
                |
              </span>
            )}

          {halfPrice !== undefined && (
            <span>
              Half {currencySymbol}
              {halfPrice}
            </span>
          )}

        </div>
      );
    }

    /*
     * Single price
     */

    if (hasSinglePrice) {
      return (
        <span
          className="
            text-base
            font-black
            tracking-tight
            text-white
            md:text-lg
          "
        >
          {currencySymbol}
          {price}
        </span>
      );
    }

    /*
     * No price
     */

    return (
      <span
        className="
          text-sm
          font-bold
          text-zinc-500
        "
      >
        Price unavailable
      </span>
    );
  };

  /*
   * ============================================================
   * IMAGE ERROR
   * ============================================================
   */

  const handleImageError = (
    event: React.SyntheticEvent<HTMLImageElement>
  ) => {
    const target =
      event.currentTarget;

    target.style.display =
      'none';

    const fallback =
      target.nextElementSibling;

    if (
      fallback instanceof
      HTMLElement
    ) {
      fallback.classList.remove(
        'hidden'
      );
    }
  };

  /*
   * ============================================================
   * UI
   * ============================================================
   */

  return (
    <button
      type="button"
      onClick={() => onClick(item)}
      disabled={!isAvailable}
      aria-label={`View details for ${displayName}`}
      className={`
        group
        relative
        flex
        min-h-[152px]
        w-full
        overflow-hidden
        rounded-[1.35rem]
        border
        p-3
        text-left
        outline-none
        transition-all
        duration-300

        sm:min-h-[158px]
        sm:p-3.5

        md:min-h-[170px]
        md:p-4

        ${
          isAvailable
            ? `
              cursor-pointer
              border-white/[0.07]
              bg-[#161616]

              hover:-translate-y-1
              hover:border-white/[0.14]
              hover:bg-[#191919]
              hover:shadow-2xl
              hover:shadow-black/35

              focus-visible:ring-2
              focus-visible:ring-brand-primary
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[#0d0d0d]

              active:translate-y-0
              active:scale-[0.995]
            `
            : `
              cursor-not-allowed
              border-white/[0.045]
              bg-[#121212]
              opacity-55
            `
        }
      `}
    >

      {/* ======================================================
          PREMIUM BACKGROUND GLOW
          ====================================================== */}

      {isAvailable && (
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            opacity-0
            transition-opacity
            duration-500
            group-hover:opacity-100
          "
          style={{
            background:
              'radial-gradient(circle at 100% 0%, rgba(198,40,40,0.13), transparent 42%)',
          }}
          aria-hidden="true"
        />
      )}

      {/* ======================================================
          SUBTLE TOP HIGHLIGHT
          ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-x-4
          top-0
          h-px
          bg-gradient-to-r
          from-transparent
          via-white/[0.10]
          to-transparent
        "
        aria-hidden="true"
      />

      {/* ======================================================
          CONTENT
          ====================================================== */}

      <div
        className="
          relative
          z-10
          flex
          min-w-0
          flex-1
          flex-col
          pr-0.5
        "
      >

        {/* ====================================================
            BADGES
            ==================================================== */}

        <div
          className="
            mb-2.5
            flex
            min-h-[18px]
            flex-wrap
            items-center
            gap-1.5
          "
        >

          {/* Veg / Non-Veg */}

          <span
            className={`
              flex
              h-4
              w-4
              shrink-0
              items-center
              justify-center
              rounded-[4px]
              border

              ${
                isVeg
                  ? 'border-emerald-500/80'
                  : 'border-red-500/80'
              }
            `}
            title={
              isVeg
                ? 'Vegetarian'
                : 'Non-Vegetarian'
            }
            role="img"
            aria-label={
              isVeg
                ? 'Vegetarian'
                : 'Non-Vegetarian'
            }
          >
            <span
              className={`
                h-1.5
                w-1.5
                rounded-full

                ${
                  isVeg
                    ? 'bg-emerald-500'
                    : 'bg-red-500'
                }
              `}
            />
          </span>

          {/* Popular */}

          {isPopular && (
            <span
              className="
                inline-flex
                items-center
                gap-1
                rounded-full
                border
                border-amber-500/20
                bg-amber-500/10
                px-2
                py-0.5
                text-[8px]
                font-black
                uppercase
                tracking-[0.08em]
                text-amber-400
              "
            >
              <Star
                className="
                  h-3
                  w-3
                  fill-current
                "
              />

              Popular
            </span>
          )}

          {/* New */}

          {isNew && (
            <span
              className="
                inline-flex
                items-center
                gap-1
                rounded-full
                border
                border-brand-primary/20
                bg-brand-primary/10
                px-2
                py-0.5
                text-[8px]
                font-black
                uppercase
                tracking-[0.08em]
                text-brand-primary
              "
            >
              <Sparkles
                className="
                  h-3
                  w-3
                "
              />

              New
            </span>
          )}

          {/* Custom badge */}

          {badge && (
            <span
              className="
                max-w-[65%]
                truncate
                rounded-full
                border
                border-brand-primary/20
                bg-brand-primary/10
                px-2
                py-0.5
                text-[8px]
                font-black
                uppercase
                tracking-[0.08em]
                text-brand-primary
              "
            >
              {badge}
            </span>
          )}

        </div>

        {/* ====================================================
            FOOD NAME
            ==================================================== */}

        <h3
          className="
            line-clamp-2
            text-[15px]
            font-black
            leading-[20px]
            tracking-[-0.015em]
            text-zinc-100

            sm:text-base
            sm:leading-[21px]

            md:text-[16px]
            md:leading-[22px]

            group-hover:text-white
          "
        >
          {displayName}
        </h3>

        {/* ====================================================
            DESCRIPTION
            ==================================================== */}

        {description ? (
          <p
            className="
              mt-1.5
              line-clamp-2
              max-w-[95%]
              text-[10px]
              leading-[15px]
              text-zinc-500

              sm:text-[11px]
              sm:leading-[16px]

              md:text-[11px]
              md:leading-[17px]
            "
          >
            {description}
          </p>
        ) : (
          <p
            className="
              mt-1.5
              text-[10px]
              italic
              leading-4
              text-zinc-700
            "
          >
            Tap to view dish details.
          </p>
        )}

        {/* ====================================================
            BOTTOM INFORMATION
            ==================================================== */}

        <div
          className="
            mt-auto
            flex
            min-h-[30px]
            flex-wrap
            items-end
            gap-2
            pt-3
          "
        >

          {/* Price */}

          <div className="min-w-0">
            {renderPrice()}
          </div>

          {/* Availability */}

          {!isAvailable && (
            <span
              className="
                rounded-md
                bg-white/[0.06]
                px-2
                py-1
                text-[8px]
                font-black
                uppercase
                tracking-wider
                text-zinc-500
              "
            >
              Unavailable
            </span>
          )}

        </div>

      </div>

      {/* ======================================================
          FOOD IMAGE
          ====================================================== */}

      <div
        className="
          relative
          z-10
          h-[118px]
          w-[118px]
          shrink-0
          overflow-hidden
          rounded-[1rem]
          border
          border-white/[0.07]
          bg-[#202020]

          sm:h-[126px]
          sm:w-[126px]

          md:h-[138px]
          md:w-[138px]
        "
      >

        {/* ====================================================
            IMAGE
            ==================================================== */}

        {image ? (
          <img
            src={image}
            alt={displayName}
            className={`
              h-full
              w-full
              object-cover
              transition-transform
              duration-700
              ease-out

              ${
                isAvailable
                  ? `
                    group-hover:scale-110
                  `
                  : `
                    grayscale
                  `
              }
            `}
            loading="lazy"
            decoding="async"
            onError={
              handleImageError
            }
          />
        ) : null}

        {/* ====================================================
            IMAGE FALLBACK
            ==================================================== */}

        <div
          className={`
            absolute
            inset-0
            flex
            flex-col
            items-center
            justify-center
            overflow-hidden
            text-zinc-600

            ${
              image
                ? 'hidden'
                : ''
            }
          `}
          aria-hidden="true"
        >

          {/* Glow */}

          <div
            className="
              absolute
              h-24
              w-24
              rounded-full
              bg-brand-primary/[0.08]
              blur-2xl
            "
          />

          <div
            className="
              relative
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl
              border
              border-white/[0.07]
              bg-white/[0.025]
            "
          >
            <UtensilsCrossed
              className="
                h-6
                w-6
                stroke-[1.2]
              "
            />
          </div>

          <span
            className="
              relative
              mt-2
              text-[7px]
              font-black
              uppercase
              tracking-[0.16em]
              text-zinc-700
            "
          >
            Food image
          </span>

        </div>

        {/* ====================================================
            IMAGE GRADIENT
            ==================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            inset-0
            bg-gradient-to-t
            from-black/45
            via-transparent
            to-transparent
            opacity-70
          "
          aria-hidden="true"
        />

        {/* ====================================================
            IMAGE SHINE
            ==================================================== */}

        {isAvailable && (
          <div
            className="
              pointer-events-none
              absolute
              inset-y-0
              -left-1/2
              w-1/2
              skew-x-[-18deg]
              bg-gradient-to-r
              from-transparent
              via-white/[0.08]
              to-transparent
              opacity-0
              transition-all
              duration-700
              group-hover:left-[130%]
              group-hover:opacity-100
            "
            aria-hidden="true"
          />
        )}

        {/* ====================================================
            DETAILS ARROW
            ==================================================== */}

        {isAvailable && (
          <div
            className="
              pointer-events-none
              absolute
              bottom-2
              right-2
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-full
              border
              border-white/[0.10]
              bg-black/60
              text-white
              opacity-0
              shadow-lg
              backdrop-blur-xl
              transition-all
              duration-300

              group-hover:scale-105
              group-hover:opacity-100
              group-focus-visible:scale-105
              group-focus-visible:opacity-100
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
        )}

      </div>

      {/* ======================================================
          CARD EDGE GLOW
          ====================================================== */}

      {isAvailable && (
        <div
          className="
            pointer-events-none
            absolute
            bottom-0
            left-1/2
            h-px
            w-0
            -translate-x-1/2
            bg-brand-primary
            opacity-0
            shadow-[0_0_18px_rgba(198,40,40,0.7)]
            transition-all
            duration-500
            group-hover:w-1/3
            group-hover:opacity-100
          "
          aria-hidden="true"
        />
      )}

    </button>
  );
};

/*
 * ============================================================
 * REACT MEMO
 * ============================================================
 *
 * Prevent unnecessary card re-renders when the parent menu
 * updates.
 */

export const MenuItem = React.memo(
  MenuItemComponent
);