# Suprabhath Digital Menu — Architecture

## 1. Current architecture

```text
                    GitHub repository
                           │
                           ▼
                  GitHub Actions / CI
                           │
                           ▼
                    npm run build
                           │
                           ▼
                     dist/ static files
                           │
                           ▼
                    Cloudflare Pages
                           │
                           ▼
                    Customer browser
```

The application is a React + TypeScript + Vite frontend. The current menu is static and bundled into the frontend build.

## 2. Runtime responsibilities

### Customer browser

The browser handles:

- Menu rendering
- Search
- Veg/Non-Veg/All filtering
- Category navigation
- Item details
- Current cart state
- Full/Half portion selection where configured

These interactions do not require a database in the current architecture.

### Cloudflare Pages

Cloudflare Pages provides the production build/deployment path and edge delivery of the generated static website.

It serves the built HTML, JavaScript, CSS and image assets to customers. It is not currently the source of truth for menu data.

### GitHub

GitHub is the source-control and collaboration layer. `main` is the production branch for the current project.

GitHub Actions validates changes before/after production pushes using the repository workflow.

## 3. Data model

Menu data is stored in:

```text
src/data/menu.ts
```

A menu item can contain fields such as:

```ts
{
  id,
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
}
```

Not every field is required for every item. Pricing should follow the existing item/application conventions.

Restaurant-specific settings are stored in:

```text
src/config/restaurant.ts
```

Category representative images are mapped in:

```text
src/data/categoryImages.ts
```

## 4. Why the menu is static

The current product does not need server-side state for normal browsing. Keeping menu data in the frontend makes the system:

- Fast to load
- Simple to deploy
- Easy to maintain
- Cheap to operate
- Easy to scale across restaurant visits

A backend should only be introduced when a feature genuinely needs persistent shared state.

## 5. Future dynamic architecture

For features such as customer feedback/reviews, the recommended direction is:

```text
Customer browser
      │
      ▼
Cloudflare Worker / API
      │
      ▼
Cloudflare D1
      │
      └── records partitioned by restaurant_id
```

The static menu can remain on Pages while only dynamic operations use the API.

## 6. Multi-restaurant architecture

For multiple restaurants, avoid copying the entire application for every restaurant. Prefer:

```text
Shared components/UI
        │
        ├── Restaurant A config + menu + assets
        ├── Restaurant B config + menu + assets
        ├── Restaurant C config + menu + assets
        └── ...
```

Visual variants such as Classic, Premium, Moderate and Mass should be represented as reusable UI/theme options rather than duplicated business logic.

## 7. Performance principles

- Keep menu interactions client-side where possible.
- Prefer category-level images where individual dish images are unnecessary.
- Compress large images before committing them.
- Keep generated static assets cacheable.
- Avoid adding libraries for functionality already handled by the browser or existing code.
- Do not introduce API calls simply to render static menu data.

## 8. Production safety

Before production changes:

```bash
npm ci
npm run lint
npm run build
npm audit --audit-level=high
git diff --check
```

For detailed recovery and troubleshooting procedures, see `docs/COMMANDS-AND-TROUBLESHOOTING.md`.
