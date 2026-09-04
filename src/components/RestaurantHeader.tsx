import React, {
  useEffect,
  useState,
} from 'react';

import {
  ArrowUpRight,
  Camera,
  Check,
  Clock3,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Share2,
  Sparkles,
} from 'lucide-react';

import { RESTAURANT_INFO } from '../config/restaurant';

export const RestaurantHeader: React.FC = () => {
  const {
    name,
    logo,
    tagline,
    description,
    address,
    phone,
    instagramUrl,
    openingHours,
    googleMapsUrl,
  } = RESTAURANT_INFO;

  /*
   * ============================================================
   * SHARE STATE
   * ============================================================
   */

  const [shareCompleted, setShareCompleted] =
    useState(false);

  /*
   * ============================================================
   * CURRENT TIME / OPEN STATUS
   * ============================================================
   *
   * Monday - Sunday
   * 11:00 AM - 11:00 PM
   */

  const [isOpen, setIsOpen] =
    useState<boolean | null>(null);

  useEffect(() => {
    const updateOpenStatus = () => {
      const now = new Date();

      const currentMinutes =
        now.getHours() * 60 +
        now.getMinutes();

      const openingMinutes =
        11 * 60;

      const closingMinutes =
        23 * 60;

      setIsOpen(
        currentMinutes >=
          openingMinutes &&
        currentMinutes <
          closingMinutes
      );
    };

    updateOpenStatus();

    const interval =
      window.setInterval(
        updateOpenStatus,
        60_000
      );

    return () => {
      window.clearInterval(
        interval
      );
    };
  }, []);

  /*
   * ============================================================
   * SHARE MENU
   * ============================================================
   *
   * During local development:
   *
   * localhost -> computer Wi-Fi IP
   *
   * Current Vite LAN:
   * http://10.22.206.105:5174/
   *
   * This allows the URL shared through WhatsApp to open
   * on another device connected to the same network.
   */

  const showShareSuccess = () => {
    setShareCompleted(true);

    window.setTimeout(() => {
      setShareCompleted(false);
    }, 2200);
  };

  const handleShare = async () => {
    /*
     * ==========================================================
     * BUILD SHARE URL
     * ==========================================================
     */

    const isLocalhost =
      window.location.hostname ===
        'localhost' ||
      window.location.hostname ===
        '127.0.0.1';

    const hostname =
      isLocalhost
        ? '10.22.206.105'
        : window.location.hostname;

    const port =
      window.location.port ||
      '5174';

    const menuUrl =
      `${window.location.protocol}//${hostname}:${port}${window.location.pathname}${window.location.search}${window.location.hash}`;

    const shareData = {
      title: `${name} - Menu`,
      text: `${name} - ${tagline}`,
      url: menuUrl,
    };

    try {
      /*
       * ========================================================
       * NATIVE DEVICE SHARE
       * ========================================================
       */

      if (
        navigator.share &&
        typeof navigator.share ===
          'function'
      ) {
        await navigator.share(
          shareData
        );

        showShareSuccess();

        return;
      }

      /*
       * ========================================================
       * CLIPBOARD API
       * ========================================================
       */

      if (
        navigator.clipboard &&
        typeof navigator.clipboard
          .writeText ===
          'function'
      ) {
        await navigator.clipboard.writeText(
          menuUrl
        );

        showShareSuccess();

        return;
      }

      /*
       * ========================================================
       * OLDER BROWSER FALLBACK
       * ========================================================
       */

      const textArea =
        document.createElement(
          'textarea'
        );

      textArea.value =
        menuUrl;

      textArea.style.position =
        'fixed';

      textArea.style.left =
        '-9999px';

      textArea.style.top =
        '-9999px';

      document.body.appendChild(
        textArea
      );

      textArea.focus();
      textArea.select();

      document.execCommand(
        'copy'
      );

      document.body.removeChild(
        textArea
      );

      showShareSuccess();
    } catch (error) {
      /*
       * User cancelled sharing or sharing
       * is unavailable.
       */

      console.log(
        'Menu sharing cancelled or unavailable.',
        error
      );
    }
  };

  /*
   * ============================================================
   * PHONE NUMBERS
   * ============================================================
   *
   * Supports one or multiple comma-separated numbers.
   */

  const phoneNumbers =
    phone
      ? phone
          .split(',')
          .map(
            (number) =>
              number.trim()
          )
          .filter(Boolean)
      : [];

  /*
   * ============================================================
   * UI
   * ============================================================
   */

  return (
    <header
      className="
        relative
        overflow-hidden
        border-b
        border-white/[0.06]
        bg-[#0c0c0c]
      "
    >

      {/* ======================================================
          PREMIUM BACKGROUND
          ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          overflow-hidden
        "
        aria-hidden="true"
      >

        {/* Main glow */}

        <div
          className="
            absolute
            left-1/2
            top-[-180px]
            h-[420px]
            w-[420px]
            -translate-x-1/2
            rounded-full
            bg-brand-primary/[0.08]
            blur-[110px]
          "
        />

        {/* Right glow */}

        <div
          className="
            absolute
            -right-40
            top-20
            h-80
            w-80
            rounded-full
            bg-brand-primary/[0.045]
            blur-[100px]
          "
        />

        {/* Left glow */}

        <div
          className="
            absolute
            -left-40
            bottom-[-120px]
            h-80
            w-80
            rounded-full
            bg-brand-primary/[0.035]
            blur-[100px]
          "
        />

        {/* Grid texture */}

        <div
          className="
            absolute
            inset-0
            opacity-[0.035]
          "
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize:
              '42px 42px',
          }}
        />

      </div>

      {/* ======================================================
          TOP BRAND LINE
          ====================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          max-w-6xl
          items-center
          justify-center
          px-5
          pt-4

          sm:pt-5
        "
      >

        <div
          className="
            flex
            items-center
            gap-2
            rounded-full
            border
            border-white/[0.07]
            bg-white/[0.025]
            px-3
            py-1.5
            backdrop-blur-xl
          "
        >

          <Sparkles
            className="
              h-3
              w-3
              text-brand-primary
            "
          />

          <span
            className="
              text-[8px]
              font-black
              uppercase
              tracking-[0.22em]
              text-zinc-500

              sm:text-[9px]
            "
          >
            Authentic Multi-Cuisine
          </span>

        </div>

      </div>

      {/* ======================================================
          MAIN HERO
          ====================================================== */}

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-6xl
          px-5
          pb-7
          pt-7

          sm:px-8
          sm:pb-9
          sm:pt-8

          md:px-10
          md:pb-10
          md:pt-9

          lg:pb-11
        "
      >

        <div
          className="
            flex
            flex-col
            items-center
          "
        >

          {/* ==================================================
              LOGO
              ================================================== */}

          <div
            className="
              relative
              flex
              items-center
              justify-center
            "
          >

            {/* Outer glow */}

            <div
              className="
                absolute
                -inset-5
                rounded-full
                bg-brand-primary/[0.08]
                blur-2xl
              "
              aria-hidden="true"
            />

            {/* Outer ring */}

            <div
              className="
                relative
                h-28
                w-28
                rounded-full
                border
                border-brand-primary/50
                bg-[#151515]
                p-1
                shadow-[0_15px_50px_rgba(0,0,0,0.45)]

                sm:h-32
                sm:w-32

                md:h-36
                md:w-36
              "
            >

              {/* Inner ring */}

              <div
                className="
                  absolute
                  -inset-1
                  rounded-full
                  border
                  border-brand-primary/15
                "
                aria-hidden="true"
              />

              <div
                className="
                  h-full
                  w-full
                  overflow-hidden
                  rounded-full
                  bg-white
                "
              >

                <img
                  src={logo}
                  alt={`${name} logo`}
                  className="
                    h-full
                    w-full
                    object-cover
                  "
                  loading="eager"
                  decoding="async"
                />

              </div>

            </div>

          </div>

          {/* ==================================================
              BRAND IDENTITY
              ================================================== */}

          <div
            className="
              mt-5
              text-center
            "
          >

            <h1
              className="
                text-[2rem]
                font-black
                leading-none
                tracking-[-0.045em]
                text-white

                sm:text-4xl

                md:text-5xl
              "
            >
              {name}
            </h1>

            {tagline && (
              <p
                className="
                  mt-2
                  text-xs
                  font-bold
                  italic
                  tracking-wide
                  text-brand-primary

                  sm:text-sm

                  md:text-base
                "
              >
                {tagline}
              </p>
            )}

            {description && (
              <p
                className="
                  mx-auto
                  mt-3
                  max-w-xl
                  text-[11px]
                  leading-5
                  text-zinc-500

                  sm:text-xs
                  sm:leading-6

                  md:text-sm
                "
              >
                {description}
              </p>
            )}

          </div>

          {/* ==================================================
              OPEN STATUS
              ================================================== */}

          {openingHours && (
            <div
              className="
                mt-5
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-white/[0.07]
                bg-white/[0.025]
                px-3
                py-1.5
                backdrop-blur-xl
              "
            >

              <span
                className={`
                  h-1.5
                  w-1.5
                  rounded-full
                  ${
                    isOpen === true
                      ? 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]'
                      : isOpen === false
                        ? 'bg-red-400'
                        : 'bg-zinc-500'
                  }
                `}
              />

              <span
                className="
                  text-[8px]
                  font-black
                  uppercase
                  tracking-[0.15em]
                  text-zinc-500
                "
              >
                {isOpen === true
                  ? 'Open now'
                  : isOpen === false
                    ? 'Closed now'
                    : 'Opening hours'}
              </span>

              <span
                className="
                  text-[8px]
                  font-bold
                  text-zinc-700
                "
              >
                •
              </span>

              <span
                className="
                  text-[8px]
                  font-bold
                  text-zinc-400
                "
              >
                {openingHours}
              </span>

            </div>
          )}

          {/* ==================================================
              INFORMATION GRID
              ================================================== */}

          <div
            className="
              mx-auto
              mt-6
              grid
              w-full
              max-w-3xl
              grid-cols-1
              gap-2.5

              sm:grid-cols-2

              lg:grid-cols-3
            "
          >

            {/* LOCATION */}

            {address && (
              <div
                className="
                  group
                  rounded-2xl
                  border
                  border-white/[0.065]
                  bg-white/[0.025]
                  p-4
                  text-left
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-brand-primary/20
                  hover:bg-white/[0.04]
                "
              >

                <div
                  className="
                    flex
                    items-start
                    gap-3
                  "
                >

                  <div
                    className="
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-brand-primary/15
                      bg-brand-primary/[0.07]
                      text-brand-primary
                    "
                  >
                    <MapPin
                      className="
                        h-4
                        w-4
                      "
                    />
                  </div>

                  <div className="min-w-0">

                    <p
                      className="
                        text-[8px]
                        font-black
                        uppercase
                        tracking-[0.18em]
                        text-zinc-600
                      "
                    >
                      Location
                    </p>

                    <p
                      className="
                        mt-1
                        line-clamp-3
                        text-[10px]
                        font-medium
                        leading-5
                        text-zinc-400
                      "
                    >
                      {address}
                    </p>

                  </div>

                </div>

              </div>
            )}

            {/* HOURS */}

            {openingHours && (
              <div
                className="
                  group
                  rounded-2xl
                  border
                  border-white/[0.065]
                  bg-white/[0.025]
                  p-4
                  text-left
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-brand-primary/20
                  hover:bg-white/[0.04]
                "
              >

                <div
                  className="
                    flex
                    items-start
                    gap-3
                  "
                >

                  <div
                    className="
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-brand-primary/15
                      bg-brand-primary/[0.07]
                      text-brand-primary
                    "
                  >
                    <Clock3
                      className="
                        h-4
                        w-4
                      "
                    />
                  </div>

                  <div>

                    <p
                      className="
                        text-[8px]
                        font-black
                        uppercase
                        tracking-[0.18em]
                        text-zinc-600
                      "
                    >
                      Hours
                    </p>

                    <p
                      className="
                        mt-1
                        text-[10px]
                        font-semibold
                        leading-5
                        text-zinc-400
                      "
                    >
                      Monday - Sunday
                    </p>

                    <p
                      className="
                        text-[10px]
                        font-bold
                        text-zinc-200
                      "
                    >
                      {openingHours}
                    </p>

                  </div>

                </div>

              </div>
            )}

            {/* PHONE */}

            {phoneNumbers.length > 0 && (
              <div
                className="
                  group
                  rounded-2xl
                  border
                  border-white/[0.065]
                  bg-white/[0.025]
                  p-4
                  text-left
                  backdrop-blur-xl
                  transition-all
                  duration-300
                  hover:border-brand-primary/20
                  hover:bg-white/[0.04]
                "
              >

                <div
                  className="
                    flex
                    items-start
                    gap-3
                  "
                >

                  <div
                    className="
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-xl
                      border
                      border-brand-primary/15
                      bg-brand-primary/[0.07]
                      text-brand-primary
                    "
                  >
                    <Phone
                      className="
                        h-4
                        w-4
                      "
                    />
                  </div>

                  <div className="min-w-0">

                    <p
                      className="
                        text-[8px]
                        font-black
                        uppercase
                        tracking-[0.18em]
                        text-zinc-600
                      "
                    >
                      Contact
                    </p>

                    <div
                      className="
                        mt-1
                        flex
                        flex-col
                        gap-1
                      "
                    >

                      {phoneNumbers.map(
                        (
                          number
                        ) => (
                          <a
                            key={number}
                            href={`tel:${number}`}
                            className="
                              w-fit
                              text-[11px]
                              font-bold
                              text-zinc-300
                              transition-colors
                              hover:text-brand-primary
                              focus:outline-none
                              focus-visible:text-brand-primary
                            "
                          >
                            {number}
                          </a>
                        )
                      )}

                    </div>

                  </div>

                </div>

              </div>
            )}

          </div>

          {/* ==================================================
              ACTIONS
              ================================================== */}

          <div
            className="
              mt-5
              flex
              w-full
              max-w-3xl
              flex-wrap
              justify-center
              gap-2
            "
          >

            {/* CALL BUTTONS */}

            {phoneNumbers.map(
              (
                number,
                index
              ) => (
                <a
                  key={number}
                  href={`tel:${number}`}
                  className="
                    inline-flex
                    min-h-11
                    flex-1
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-brand-primary
                    px-4
                    text-[10px]
                    font-black
                    uppercase
                    tracking-[0.08em]
                    text-white
                    shadow-lg
                    shadow-brand-primary/15
                    transition-all
                    duration-200
                    hover:-translate-y-0.5
                    hover:bg-brand-primary-hover
                    hover:shadow-xl
                    hover:shadow-brand-primary/20
                    active:translate-y-0
                    focus:outline-none
                    focus:ring-2
                    focus:ring-brand-primary
                    focus:ring-offset-2
                    focus:ring-offset-[#0c0c0c]

                    sm:flex-none
                  "
                  aria-label={`Call ${name} at ${number}`}
                >

                  <Phone
                    className="
                      h-4
                      w-4
                    "
                  />

                  <span>
                    {phoneNumbers.length >
                    1
                      ? `Call ${index + 1}`
                      : 'Call Restaurant'}
                  </span>

                </a>
              )
            )}

            {/* DIRECTIONS */}

            {googleMapsUrl && (
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  min-h-11
                  flex-1
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-white/[0.10]
                  bg-white/[0.045]
                  px-4
                  text-[10px]
                  font-black
                  uppercase
                  tracking-[0.08em]
                  text-zinc-200
                  backdrop-blur-xl
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:border-brand-primary/30
                  hover:bg-white/[0.07]
                  hover:text-white
                  active:translate-y-0
                  focus:outline-none
                  focus:ring-2
                  focus:ring-brand-primary
                  focus:ring-offset-2
                  focus:ring-offset-[#0c0c0c]

                  sm:flex-none
                "
              >

                <Navigation
                  className="
                    h-4
                    w-4
                  "
                />

                <span>
                  Directions
                </span>

                <ExternalLink
                  className="
                    h-3
                    w-3
                    text-zinc-600
                  "
                />

              </a>
            )}

            {/* SHARE */}

            <button
              type="button"
              onClick={handleShare}
              className="
                inline-flex
                min-h-11
                flex-1
                items-center
                justify-center
                gap-2
                rounded-xl
                border
                border-white/[0.10]
                bg-white/[0.045]
                px-4
                text-[10px]
                font-black
                uppercase
                tracking-[0.08em]
                text-zinc-200
                backdrop-blur-xl
                transition-all
                duration-200
                hover:-translate-y-0.5
                hover:border-brand-primary/30
                hover:bg-white/[0.07]
                hover:text-white
                active:translate-y-0
                focus:outline-none
                focus:ring-2
                focus:ring-brand-primary
                focus:ring-offset-2
                focus:ring-offset-[#0c0c0c]

                sm:flex-none
              "
              aria-label={
                shareCompleted
                  ? 'Menu link copied'
                  : 'Share restaurant menu'
              }
            >

              {shareCompleted ? (
                <Check
                  className="
                    h-4
                    w-4
                    text-emerald-400
                  "
                />
              ) : (
                <Share2
                  className="
                    h-4
                    w-4
                  "
                />
              )}

              <span>
                {shareCompleted
                  ? 'Link Copied'
                  : 'Share Menu'}
              </span>

            </button>

            {/* INSTAGRAM */}

            {instagramUrl && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex
                  min-h-11
                  flex-1
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-white/[0.10]
                  bg-white/[0.045]
                  px-4
                  text-[10px]
                  font-black
                  uppercase
                  tracking-[0.08em]
                  text-zinc-200
                  backdrop-blur-xl
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  hover:border-brand-primary/30
                  hover:bg-white/[0.07]
                  hover:text-white
                  active:translate-y-0
                  focus:outline-none
                  focus:ring-2
                  focus:ring-brand-primary
                  focus:ring-offset-2
                  focus:ring-offset-[#0c0c0c]

                  sm:flex-none
                "
              >

                <Camera
                  className="
                    h-4
                    w-4
                  "
                />

                <span>
                  Instagram
                </span>

                <ArrowUpRight
                  className="
                    h-3
                    w-3
                    text-zinc-600
                  "
                />

              </a>
            )}

          </div>

          {/* ==================================================
              LOCATION QUICK LINK
              ================================================== */}

          {googleMapsUrl && (
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group
                mt-5
                inline-flex
                items-center
                gap-2
                text-[9px]
                font-bold
                uppercase
                tracking-[0.14em]
                text-zinc-600
                transition-colors
                hover:text-brand-primary
                focus:outline-none
                focus-visible:text-brand-primary
              "
            >

              <MapPin
                className="
                  h-3
                  w-3
                "
              />

              <span>
                View restaurant location
              </span>

              <ArrowUpRight
                className="
                  h-3
                  w-3
                  transition-transform
                  duration-200
                  group-hover:-translate-y-0.5
                  group-hover:translate-x-0.5
                "
              />

            </a>
          )}

          {/* ==================================================
              MENU DIVIDER
              ================================================== */}

          <div
            className="
              mt-7
              flex
              w-full
              max-w-4xl
              items-center
              gap-4
            "
          >

            <div
              className="
                h-px
                flex-1
                bg-gradient-to-r
                from-transparent
                to-white/[0.08]
              "
            />

            <div
              className="
                flex
                items-center
                gap-2
              "
            >

              <span
                className="
                  h-1
                  w-1
                  rounded-full
                  bg-brand-primary
                "
              />

              <span
                className="
                  text-[9px]
                  font-black
                  uppercase
                  tracking-[0.25em]
                  text-zinc-600
                "
              >
                Explore Our Menu
              </span>

              <span
                className="
                  h-1
                  w-1
                  rounded-full
                  bg-brand-primary
                "
              />

            </div>

            <div
              className="
                h-px
                flex-1
                bg-gradient-to-l
                from-transparent
                to-white/[0.08]
              "
            />

          </div>

        </div>

      </div>

      {/* ======================================================
          BOTTOM ACCENT
          ====================================================== */}

      <div
        className="
          absolute
          bottom-0
          left-1/2
          h-px
          w-1/3
          -translate-x-1/2
          bg-brand-primary/50
          shadow-[0_0_20px_rgba(198,40,40,0.45)]
        "
        aria-hidden="true"
      />

    </header>
  );
};