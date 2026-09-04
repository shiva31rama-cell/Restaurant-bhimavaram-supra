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

  const { currencySymbol } = RESTAURANT_INFO;

  const hasFullHalfPrice =
    fullPrice !== undefined ||
    halfPrice !== undefined;

  const hasSinglePrice =
    price !== undefined;

  const hasPriceLabel =
    typeof priceLabel === 'string' &&
    priceLabel.trim().length > 0;

  /*
   * ============================================================
   * PRICE
   * ============================================================
   */

  const renderPrice = () => {
    if (hasPriceLabel) {
      return (
        <span className="truncate text-[13px] font-extrabold text-white">
          {priceLabel}
        </span>
      );
    }

    if (hasFullHalfPrice) {
      return (
        <div className="flex flex-wrap items-center gap-1 text-[9px] font-bold leading-4 text-white">
          {fullPrice !== undefined && (
            <span>
              Full {currencySymbol}
              {fullPrice}
            </span>
          )}

          {fullPrice !== undefined &&
            halfPrice !== undefined && (
              <span className="text-zinc-700">•</span>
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

    if (hasSinglePrice) {
      return (
        <span className="text-[15px] font-black tracking-tight text-white">
          {currencySymbol}
          {price}
        </span>
      );
    }

    return (
      <span className="text-[9px] font-semibold text-zinc-600">
        Price unavailable
      </span>
    );
  };

  /*
   * ============================================================
   * CARD
   * ============================================================
   */

  return (
    <article
      className={`
        group
        relative
        min-w-0
        overflow-hidden
        rounded-[15px]
        border
        bg-[#151515]
        transition-transform
        duration-150
        ${ 
          isAvailable
            ? `
              border-white/[0.075]
              active:scale-[0.985]
            `
            : `
              border-white/[0.04]
              opacity-50
            `
        }
      `}
    >
      <button
        type="button"
        disabled={!isAvailable}
        onClick={() => onClick(item)}
        aria-label={`View details for ${name}`}
        className="
          block
          w-full
          text-left
          focus:outline-none
          focus-visible:ring-2
          focus-visible:ring-brand-primary/60
        "
      >
        {/* ====================================================
            IMAGE
        ==================================================== */}

        <div
          className="
            relative
            aspect-[1.12/1]
            w-full
            overflow-hidden
            bg-[#1d1d1d]
          "
        >
          {image ? (
            <img
              src={image}
              alt={name}
              loading="lazy"
              decoding="async"
              className={`
                absolute
                inset-0
                h-full
                w-full
                object-cover
                transition-transform
                duration-300
                ${isAvailable ? 'group-active:scale-[1.025]' : 'grayscale'}
              `}
              onError={(event) => {
                const target = event.currentTarget;

                target.style.display = 'none';

                const fallback =
                  target.nextElementSibling;

                if (fallback instanceof HTMLElement) {
                  fallback.classList.remove('hidden');
                }
              }}
            />
          ) : null}

          {/* Image fallback */}

          <div
            className={`
              absolute
              inset-0
              flex
              flex-col
              items-center
              justify-center
              bg-gradient-to-br
              from-[#242424]
              via-[#191919]
              to-[#111111]
              ${image ? 'hidden' : ''}
            `}
            aria-hidden="true"
          >
            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                border
                border-white/[0.06]
                bg-white/[0.025]
              "
            >
              <UtensilsCrossed
                className="
                  h-[17px]
                  w-[17px]
                  text-zinc-700
                "
              />
            </div>

            <span
              className="
                mt-1.5
                text-[6px]
                font-bold
                uppercase
                tracking-[0.18em]
                text-zinc-700
              "
            >
              Food image
            </span>
          </div>

          {/* ==================================================
              AVAILABILITY DOT
              ================================================== */}

          <span
            className={`
              absolute
              right-2
              top-2
              h-2
              w-2
              rounded-full
              border
              border-black/50
              ${
                isAvailable
                  ? isVeg
                    ? 'bg-emerald-400'
                    : 'bg-red-400'
                  : 'bg-zinc-600'
              }
            `}
            aria-hidden="true"
          />

          {/* ==================================================
              POPULAR / NEW
              ================================================== */}

          {isPopular && (
            <span
              className="
                absolute
                left-2
                top-2
                inline-flex
                items-center
                gap-1
                rounded-full
                border
                border-black/20
                bg-black/65
                px-1.5
                py-1
                text-[6px]
                font-black
                uppercase
                tracking-wide
                text-amber-300
                backdrop-blur-sm
              "
            >
              <Star
                className="
                  h-2
                  w-2
                  fill-current
                "
              />
              Popular
            </span>
          )}

          {!isPopular && isNew && (
            <span
              className="
                absolute
                left-2
                top-2
                inline-flex
                items-center
                gap-1
                rounded-full
                border
                border-black/20
                bg-black/65
                px-1.5
                py-1
                text-[6px]
                font-black
                uppercase
                tracking-wide
                text-brand-primary
                backdrop-blur-sm
              "
            >
              <Sparkles
                className="
                  h-2
                  w-2
                "
              />
              New
            </span>
          )}
        </div>

        {/* ====================================================
            CONTENT
        ==================================================== */}

        <div className="p-2.5">
          {/* Veg indicator + badge */}

          <div
            className="
              mb-1.5
              flex
              min-h-[13px]
              items-center
              gap-1.5
            "
          >
            <span
              className={`
                flex
                h-3.5
                w-3.5
                shrink-0
                items-center
                justify-center
                rounded-[3px]
                border
                ${
                  isVeg
                    ? 'border-emerald-500/80'
                    : 'border-red-500/80'
                }
              `}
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

            {badge && (
              <span
                className="
                  max-w-[70%]
                  truncate
                  rounded-full
                  bg-brand-primary/[0.09]
                  px-1.5
                  py-0.5
                  text-[6px]
                  font-black
                  uppercase
                  tracking-wide
                  text-brand-primary
                "
              >
                {badge}
              </span>
            )}
          </div>

          {/* Dish name */}

          <h3
            className="
              line-clamp-1
              min-h-[18px]
              text-[12px]
              font-extrabold
              leading-[18px]
              tracking-tight
              text-zinc-100
            "
          >
            {name}
          </h3>

          {/* Description */}

          {description && (
            <p
              className="
                mt-0.5
                line-clamp-2
                min-h-[24px]
                text-[8px]
                leading-[12px]
                text-zinc-500
              "
            >
              {description}
            </p>
          )}

          {/* ==================================================
              PRICE + ACTION
              ================================================== */}

          <div
            className="
              mt-2.5
              flex
              min-h-[27px]
              items-center
              justify-between
              gap-2
            "
          >
            <div className="min-w-0">
              {renderPrice()}
            </div>

            {isAvailable ? (
              <span
                className="
                  flex
                  h-7
                  w-7
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  border
                  border-brand-primary/20
                  bg-brand-primary/[0.10]
                  text-brand-primary
                  transition-all
                  duration-150
                  group-active:bg-brand-primary
                  group-active:text-white
                "
                aria-hidden="true"
              >
                <ChevronRight
                  className="
                    h-3.5
                    w-3.5
                  "
                />
              </span>
            ) : (
              <span
                className="
                  rounded-md
                  bg-white/[0.05]
                  px-1.5
                  py-1
                  text-[6px]
                  font-black
                  uppercase
                  tracking-wide
                  text-zinc-600
                "
              >
                Unavailable
              </span>
            )}
          </div>
        </div>
      </button>
    </article>
  );
};

export const MenuItem = React.memo(
  MenuItemComponent
);