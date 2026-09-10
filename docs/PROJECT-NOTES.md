# Suprabhath Digital Menu — Project Notes

## Read this first

This project is the digital menu for **Suprabhath Multi Cuisine Restaurant, Bhimavaram**.

The current product is intentionally simple and lightweight:

```text
Restaurant menu data + configuration
                ↓
        React + TypeScript + Vite
                ↓
          Static build (dist)
                ↓
          Cloudflare Pages
                ↓
          Customer browser
```

There is currently no application database or server API required for normal menu browsing.

## What each system does

| System | Responsibility |
|---|---|
| GitHub | Stores source code, menu data, assets, documentation and Git history |
| GitHub Actions | Runs automated checks such as install, audit, lint and production build |
| Cloudflare Pages | Builds/deploys the static site and delivers it globally over HTTPS |
| Browser | Handles search, filters, category navigation, item details and current cart locally |
| Future Worker/D1 | Suitable for genuinely dynamic features such as feedback/reviews |

## Where to make common changes

### Menu item

Edit:

```text
src/data/menu.ts
```

This is the source of truth for the current menu items, prices, descriptions, availability and food type.

### Restaurant information

Edit:

```text
src/config/restaurant.ts
```

This contains restaurant-specific identity and configuration such as name, contact information, address, social links, opening hours, theme and signature-item IDs.

### Category representative image

Edit:

```text
src/data/categoryImages.ts
```

The current design intentionally uses category-level imagery instead of requiring a separate image for every dish.

### UI/component behavior

Most reusable interface code lives in:

```text
src/components/
src/App.tsx
src/context/
```

Only change these for actual behavior or presentation changes; menu data changes should normally stay in the data/config files.

### Images and other assets

Source assets are under:

```text
src/assets/
```

Public deployment assets are under:

```text
public/
```

## Current menu behavior

The browser currently performs these operations locally:

- Search
- Veg / Non-Veg / All filtering
- Category navigation
- Item details
- Current cart experience
- Full/Half portion selection where configured

Because these operations are client-side, they do not need a database request for every customer action.

## Images and performance

The menu contains many items, so giving every item a large individual image would unnecessarily increase the website payload. Category-level representative imagery is the preferred pattern where the UI calls for it.

When replacing an image:

1. Keep the filename/reference correct.
2. Prefer appropriately resized and compressed assets.
3. Avoid multi-megabyte originals when a smaller image is visually sufficient.
4. Run the production build after the change.

## Cloudflare

Cloudflare Pages is the delivery/deployment layer, not the menu database.

For the current setup, the expected production configuration is:

```text
Repository: shiva31rama-cell/Restaurant-bhimavaram-supra
Branch: main
Build command: npm run build
Output directory: dist
Root directory: /
Node.js: 22 recommended
```

The repository also contains `public/_headers` for security and caching rules.

The actual Git-to-Cloudflare account connection must be verified in the Cloudflare dashboard; GitHub source files alone cannot prove that account-level connection.

## Multi-restaurant direction

The long-term product should separate:

```text
Shared UI/components
        +
Restaurant configuration
        +
Restaurant menu data
        +
Restaurant assets
```

This allows Classic, Premium, Moderate, Mass and other visual variants without copying the business logic for every restaurant.

For dynamic features shared by many restaurants, a future backend should partition records by a stable `restaurant_id` rather than creating a separate backend implementation for every restaurant.

## Before changing production

Always answer:

1. Is this a data change or a UI/code change?
2. Which file is the source of truth?
3. Does the change affect only Suprabhath or a future shared product pattern?
4. Is the image item-level or category-level?
5. Does the price use one value, Full/Half values, or a text label?
6. Does another configuration reference this item ID?
7. Will the change increase bundle or image size?
8. Does lint pass?
9. Does the production build pass?
10. Does the deployed Cloudflare site show the intended result?

For commands and recovery procedures, see `docs/COMMANDS-AND-TROUBLESHOOTING.md`.
