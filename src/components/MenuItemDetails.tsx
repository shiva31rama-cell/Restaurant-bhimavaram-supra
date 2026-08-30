import React, { useEffect, useRef } from 'react';
import {
  X,
  Sparkles,
  Star,
  UtensilsCrossed,
  Leaf,
  CircleAlert,
} from 'lucide-react';

import type { MenuItemData } from '../data/menu';
import { RESTAURANT_INFO } from '../config/restaurant';

interface MenuItemDetailsProps {
  item: MenuItemData;
  onClose: () => void;
}

export const MenuItemDetails: React.FC<
  MenuItemDetailsProps
> = ({
  item,
  onClose,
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
   * DIALOG REFERENCE
   * ============================================================
   */

  const dialogRef =
    useRef<HTMLDivElement>(null);

  /*
   * ============================================================
   * CLOSE WITH ESCAPE
   * ============================================================
   */

  useEffect(() => {
    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        'keydown',
        handleKeyDown
      );
    };
  }, [onClose]);

  /*
   * ============================================================
   * PREVENT BACKGROUND SCROLL
   * ============================================================
   */

  useEffect(() => {
    const originalOverflow =
      document.body.style.overflow;

    const originalPaddingRight =
      document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth -
      document.documentElement
        .clientWidth;

    document.body.style.overflow =
      'hidden';

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight =
        `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow =
        originalOverflow;

      document.body.style.paddingRight =
        originalPaddingRight;
    };
  }, []);

  /*
   * ============================================================
   * FOCUS MODAL
   * ============================================================
   */

  useEffect(() => {
    const previousActiveElement =
      document.activeElement;

    window.requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });

    return () => {
      if (
        previousActiveElement instanceof
        HTMLElement
      ) {
        previousActiveElement.focus();
      }
    };
  }, []);

  /*
   * ============================================================
   * PRICE STATE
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
   * IMAGE FALLBACK
   * ============================================================
   */

  const handleImageError = (
    event: React.SyntheticEvent<HTMLImageElement>
  ) => {
    const target =
      event.currentTarget;

    target.style.display = 'none';

    const fallback =
      target.nextElementSibling;

    if (
      fallback instanceof HTMLElement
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
    <div
      className="
        fixed
        inset-0
        z-[100]
        flex
        items-end
        justify-center
        bg-black/80
        p-0
        backdrop-blur-md
        sm:items-center
        sm:p-4
        md:p-6
      "
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-item-title"
      aria-describedby={
        description
          ? 'menu-item-description'
          : undefined
      }
      onMouseDown={(event) => {
        if (
          event.target ===
          event.currentTarget
        ) {
          onClose();
        }
      }}
    >

      {/* ======================================================
          PREMIUM MODAL
          ====================================================== */}

      <div
        ref={dialogRef}
        tabIndex={-1}
        className="
          relative
          flex
          max-h-[94vh]
          w-full
          flex-col
          overflow-hidden
          rounded-t-[2rem]
          border
          border-white/[0.09]
          bg-[#111111]
          shadow-[0_30px_100px_rgba(0,0,0,0.65)]
          outline-none

          sm:max-w-2xl
          sm:rounded-[2rem]

          lg:max-w-3xl
        "
      >

        {/* ====================================================
            TOP ACCENT
            ==================================================== */}

        <div
          className="
            absolute
            inset-x-0
            top-0
            z-30
            h-px
            bg-gradient-to-r
            from-transparent
            via-brand-primary
            to-transparent
          "
          aria-hidden="true"
        />

        {/* ====================================================
            CLOSE BUTTON
            ==================================================== */}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close food details"
          className="
            absolute
            right-4
            top-4
            z-40
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            border
            border-white/[0.12]
            bg-black/55
            text-zinc-300
            shadow-xl
            shadow-black/30
            backdrop-blur-xl
            transition-all
            duration-200
            hover:scale-105
            hover:bg-black/80
            hover:text-white
            active:scale-95
            focus:outline-none
            focus:ring-2
            focus:ring-brand-primary
            focus:ring-offset-2
            focus:ring-offset-[#111111]
          "
        >
          <X className="h-5 w-5" />
        </button>

        {/* ====================================================
            IMAGE HERO
            ==================================================== */}

        <div
          className="
            relative
            h-[270px]
            w-full
            shrink-0
            overflow-hidden
            bg-[#1b1b1b]

            sm:h-[340px]

            md:h-[380px]
          "
        >

          {/* Image */}

          {image ? (
            <img
              src={image}
              alt={name}
              className={`
                h-full
                w-full
                object-cover
                transition-transform
                duration-700
                ${
                  isAvailable
                    ? ''
                    : 'grayscale'
                }
              `}
              onError={
                handleImageError
              }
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
              overflow-hidden
              ${
                image
                  ? 'hidden'
                  : ''
              }
            `}
            aria-hidden="true"
          >

            {/* Decorative glow */}

            <div
              className="
                absolute
                h-48
                w-48
                rounded-full
                bg-brand-primary/10
                blur-3xl
              "
            />

            <div
              className="
                relative
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-3xl
                border
                border-white/[0.08]
                bg-white/[0.035]
                text-zinc-600
                shadow-2xl
              "
            >
              <UtensilsCrossed
                className="
                  h-9
                  w-9
                  stroke-[1.2]
                "
              />
            </div>

            <span
              className="
                relative
                mt-4
                text-[9px]
                font-black
                uppercase
                tracking-[0.2em]
                text-zinc-600
              "
            >
              Food image
            </span>

          </div>

          {/* ==================================================
              IMAGE TOP GRADIENT
              ================================================== */}

          <div
            className="
              pointer-events-none
              absolute
              inset-x-0
              top-0
              h-32
              bg-gradient-to-b
              from-black/50
              to-transparent
            "
            aria-hidden="true"
          />

          {/* ==================================================
              IMAGE BOTTOM GRADIENT
              ================================================== */}

          <div
            className="
              pointer-events-none
              absolute
              inset-x-0
              bottom-0
              h-48
              bg-gradient-to-t
              from-[#111111]
              via-[#111111]/65
              to-transparent
            "
            aria-hidden="true"
          />

          {/* ==================================================
              HERO BADGES
              ================================================== */}

          {(isPopular ||
            isNew ||
            badge) && (
            <div
              className="
                absolute
                left-4
                top-4
                z-20
                flex
                max-w-[calc(100%-5rem)]
                flex-wrap
                gap-2
                sm:left-5
                sm:top-5
              "
            >

              {isPopular && (
                <span
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-full
                    border
                    border-amber-300/20
                    bg-amber-400
                    px-3
                    py-1.5
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.12em]
                    text-black
                    shadow-lg
                    shadow-black/20
                  "
                >
                  <Star
                    className="
                      h-3.5
                      w-3.5
                      fill-current
                    "
                  />
                  Popular
                </span>
              )}

              {isNew && (
                <span
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-full
                    border
                    border-white/10
                    bg-brand-primary
                    px-3
                    py-1.5
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.12em]
                    text-white
                    shadow-lg
                    shadow-black/20
                  "
                >
                  <Sparkles
                    className="
                      h-3.5
                      w-3.5
                    "
                  />
                  New
                </span>
              )}

              {badge && (
                <span
                  className="
                    inline-flex
                    items-center
                    rounded-full
                    border
                    border-white/[0.12]
                    bg-black/55
                    px-3
                    py-1.5
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.12em]
                    text-white
                    backdrop-blur-xl
                  "
                >
                  {badge}
                </span>
              )}

            </div>
          )}

        </div>

        {/* ====================================================
            SCROLLABLE CONTENT
            ==================================================== */}

        <div
          className="
            min-h-0
            flex-1
            overflow-y-auto
            overscroll-contain
          "
        >

          <div
            className="
              px-5
              pb-6
              pt-1

              sm:px-7
              sm:pb-8

              md:px-8
              md:pb-9
            "
          >

            {/* ==================================================
                STATUS ROW
                ================================================== */}

            <div
              className="
                mb-3
                flex
                flex-wrap
                items-center
                gap-2
              "
            >

              {/* Veg / Non-Veg */}

              <span
                className={`
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  px-2.5
                  py-1.5
                  text-[9px]
                  font-black
                  uppercase
                  tracking-[0.12em]
                  ${
                    isVeg
                      ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                      : 'border-red-500/20 bg-red-500/10 text-red-400'
                  }
                `}
              >

                {isVeg ? (
                  <Leaf
                    className="
                      h-3
                      w-3
                    "
                  />
                ) : (
                  <span
                    className="
                      h-2
                      w-2
                      rounded-full
                      bg-red-500
                    "
                  />
                )}

                {isVeg
                  ? 'Vegetarian'
                  : 'Non-Vegetarian'}

              </span>

              {/* Availability */}

              {isAvailable ? (
                <span
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-full
                    border
                    border-emerald-500/15
                    bg-emerald-500/[0.06]
                    px-2.5
                    py-1.5
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.12em]
                    text-emerald-400
                  "
                >
                  <span
                    className="
                      h-1.5
                      w-1.5
                      rounded-full
                      bg-emerald-400
                    "
                  />
                  Available
                </span>
              ) : (
                <span
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-full
                    border
                    border-red-500/15
                    bg-red-500/[0.06]
                    px-2.5
                    py-1.5
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.12em]
                    text-red-400
                  "
                >
                  <CircleAlert
                    className="
                      h-3
                      w-3
                    "
                  />
                  Currently unavailable
                </span>
              )}

            </div>

            {/* ==================================================
                FOOD NAME
                ================================================== */}

            <h2
              id="menu-item-title"
              className="
                max-w-2xl
                text-[1.75rem]
                font-black
                leading-tight
                tracking-[-0.035em]
                text-white

                sm:text-3xl

                md:text-[2.15rem]
              "
            >
              {name}
            </h2>

            {/* ==================================================
                DESCRIPTION
                ================================================== */}

            {description ? (
              <div
                className="
                  mt-4
                  max-w-2xl
                  rounded-2xl
                  border
                  border-white/[0.055]
                  bg-white/[0.018]
                  p-4

                  sm:p-5
                "
              >

                <p
                  className="
                    text-[13px]
                    leading-6
                    text-zinc-400

                    sm:text-sm
                    sm:leading-6
                  "
                  id="menu-item-description"
                >
                  {description}
                </p>

              </div>
            ) : (
              <p
                className="
                  mt-3
                  text-xs
                  italic
                  text-zinc-600
                "
              >
                A delicious selection from
                our menu.
              </p>
            )}

            {/* ==================================================
                PRICE CARD
                ================================================== */}

            <div
              className="
                mt-5
                overflow-hidden
                rounded-2xl
                border
                border-white/[0.07]
                bg-gradient-to-br
                from-white/[0.045]
                to-white/[0.015]
              "
            >

              <div
                className="
                  flex
                  items-center
                  justify-between
                  gap-4
                  border-b
                  border-white/[0.055]
                  px-4
                  py-3
                "
              >

                <span
                  className="
                    text-[9px]
                    font-black
                    uppercase
                    tracking-[0.18em]
                    text-zinc-600
                  "
                >
                  Price
                </span>

                <span
                  className="
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-wider
                    text-zinc-700
                  "
                >
                  {RESTAURANT_INFO.currencyCode}
                </span>

              </div>

              <div
                className="
                  px-4
                  py-4
                "
              >

                {/* Special price label */}

                {hasPriceLabel && (
                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      gap-4
                    "
                  >
                    <span
                      className="
                        text-lg
                        font-black
                        text-white
                        sm:text-xl
                      "
                    >
                      {priceLabel}
                    </span>
                  </div>
                )}

                {/* Full / Half */}

                {!hasPriceLabel &&
                  hasFullHalfPrice && (
                    <div
                      className="
                        grid
                        grid-cols-2
                        divide-x
                        divide-white/[0.07]
                      "
                    >

                      {fullPrice !==
                        undefined && (
                        <div
                          className="
                            pr-4
                          "
                        >

                          <p
                            className="
                              text-[9px]
                              font-black
                              uppercase
                              tracking-[0.18em]
                              text-zinc-600
                            "
                          >
                            Full
                          </p>

                          <p
                            className="
                              mt-1
                              text-2xl
                              font-black
                              tracking-tight
                              text-white
                              sm:text-3xl
                            "
                          >
                            {currencySymbol}
                            {fullPrice}
                          </p>

                        </div>
                      )}

                      {halfPrice !==
                        undefined && (
                        <div
                          className="
                            pl-4
                          "
                        >

                          <p
                            className="
                              text-[9px]
                              font-black
                              uppercase
                              tracking-[0.18em]
                              text-zinc-600
                            "
                          >
                            Half
                          </p>

                          <p
                            className="
                              mt-1
                              text-2xl
                              font-black
                              tracking-tight
                              text-white
                              sm:text-3xl
                            "
                          >
                            {currencySymbol}
                            {halfPrice}
                          </p>

                        </div>
                      )}

                    </div>
                  )}

                {/* Single price */}

                {!hasPriceLabel &&
                  !hasFullHalfPrice &&
                  hasSinglePrice && (
                    <div
                      className="
                        flex
                        items-end
                        justify-between
                        gap-4
                      "
                    >

                      <div>

                        <p
                          className="
                            text-[9px]
                            font-black
                            uppercase
                            tracking-[0.18em]
                            text-zinc-600
                          "
                        >
                          Price
                        </p>

                        <p
                          className="
                            mt-1
                            text-3xl
                            font-black
                            tracking-[-0.04em]
                            text-white
                            sm:text-4xl
                          "
                        >
                          {currencySymbol}
                          {price}
                        </p>

                      </div>

                      {isAvailable && (
                        <span
                          className="
                            rounded-full
                            border
                            border-brand-primary/20
                            bg-brand-primary/10
                            px-3
                            py-1.5
                            text-[8px]
                            font-black
                            uppercase
                            tracking-[0.14em]
                            text-brand-primary
                          "
                        >
                          Available
                        </span>
                      )}

                    </div>
                  )}

                {/* No price */}

                {!hasPriceLabel &&
                  !hasFullHalfPrice &&
                  !hasSinglePrice && (
                    <p
                      className="
                        text-sm
                        font-bold
                        text-zinc-500
                      "
                    >
                      Price unavailable
                    </p>
                  )}

              </div>

            </div>

            {/* ==================================================
                UNAVAILABLE NOTICE
                ================================================== */}

            {!isAvailable && (
              <div
                className="
                  mt-4
                  flex
                  items-start
                  gap-3
                  rounded-2xl
                  border
                  border-red-500/10
                  bg-red-500/[0.045]
                  p-4
                "
              >

                <CircleAlert
                  className="
                    mt-0.5
                    h-4
                    w-4
                    shrink-0
                    text-red-400
                  "
                />

                <div>

                  <p
                    className="
                      text-xs
                      font-black
                      text-red-300
                    "
                  >
                    Currently unavailable
                  </p>

                  <p
                    className="
                      mt-1
                      text-[10px]
                      leading-5
                      text-zinc-600
                    "
                  >
                    Please check with the
                    restaurant for current
                    availability.
                  </p>

                </div>

              </div>
            )}

            {/* ==================================================
                CLOSE ACTION
                ================================================== */}

            <button
              type="button"
              onClick={onClose}
              className="
                mt-6
                flex
                h-12
                w-full
                items-center
                justify-center
                rounded-2xl
                border
                border-white/[0.08]
                bg-white/[0.045]
                text-sm
                font-black
                text-zinc-200
                transition-all
                duration-200
                hover:border-white/[0.13]
                hover:bg-white/[0.075]
                hover:text-white
                active:scale-[0.99]
                focus:outline-none
                focus:ring-2
                focus:ring-brand-primary
                focus:ring-offset-2
                focus:ring-offset-[#111111]
              "
            >
              Close
            </button>

          </div>

        </div>

      </div>

    </div>
  );
};