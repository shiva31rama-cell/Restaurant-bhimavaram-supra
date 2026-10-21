# Suprabhath Multi Cuisine Restaurant — Digital Menu

Production digital-menu project for **Suprabhath Multi Cuisine Restaurant, Bhimavaram**.

This is a mobile-first React + TypeScript + Vite menu. The current menu is intentionally static: menu content and restaurant configuration are bundled with the frontend, while Cloudflare Pages handles production deployment and global delivery.

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS tooling
- GitHub + GitHub Actions
- Cloudflare Pages

## How it works

```text
Menu/config data
      |
      v
GitHub main
      |
      v
Cloudflare Pages
      |
      v
Built static website
      |
      v
Customer browser
```

The browser handles search, Veg/Non-Veg filtering, category navigation, item details, and the current cart experience locally. No database is required for those operations.

## Start here

If you want to understand the complete system before changing anything, read:

- [`docs/BEGINNER-GUIDE.md`](docs/BEGINNER-GUIDE.md) — beginner-friendly guide to files, menu edits, UI/UX, image replacement, Git and Cloudflare
- [`docs/MENU-CONTENT-AND-IMAGES-GUIDE.md`](docs/MENU-CONTENT-AND-IMAGES-GUIDE.md) — step-by-step guide to updating names, prices, item photos, category photos, signature dishes, adding items, and deploying changes
- [`docs/SYSTEM-STRUCTURE.md`](docs/SYSTEM-STRUCTURE.md) — complete working structure, data flow, Cloudflare burden, multi-restaurant plan, and current-vs-future status
- [`docs/PROJECT-NOTES.md`](docs/PROJECT-NOTES.md) — plain-language notes
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — technical architecture
- [`docs/CLOUDFLARE.md`](docs/CLOUDFLARE.md) — Cloudflare deployment notes
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — deployment runbook
- [`docs/COMMANDS-AND-TROUBLESHOOTING.md`](docs/COMMANDS-AND-TROUBLESHOOTING.md) — commands, recovery, and troubleshooting

## Important locations

| Purpose | Location |
|---|---|
| Menu data | `src/data/menu.ts` |
| Restaurant configuration | `src/config/restaurant.ts` |
| UI components | `src/components/` |
| Client state | `src/context/` |
| Source assets | `src/assets/` |
| Public/deploy assets | `public/` |
| Cloudflare headers | `public/_headers` |
| CI | `.github/workflows/ci.yml` |
| Complete system notes | `docs/SYSTEM-STRUCTURE.md` |
| Architecture notes | `docs/ARCHITECTURE.md` |
| Cloudflare notes | `docs/CLOUDFLARE.md` |
| Deployment runbook | `docs/DEPLOYMENT.md` |
| Plain-language project notes | `docs/PROJECT-NOTES.md` |
| Commands & troubleshooting | `docs/COMMANDS-AND-TROUBLESHOOTING.md` |

## Local commands

```bash
npm ci
npm run dev
npm run lint
npm run build
```

For menu editing, Git/GitHub recovery, Cloudflare deployment errors, performance checks, automatic safe fixes, and production checklists, read [`docs/COMMANDS-AND-TROUBLESHOOTING.md`](docs/COMMANDS-AND-TROUBLESHOOTING.md).

## Cloudflare Pages settings

- Repository: `shiva31rama-cell/Restaurant-bhimavaram-supra`
- Production branch: `main`
- Build command: `npm run build`
- Output directory: `dist`
- Root directory: `/`
- Node.js: 22 recommended to match CI

The repository already contains `public/_headers` for Cloudflare Pages security and caching rules.

The live Cloudflare account-level Git connection must be verified in the Cloudflare dashboard; repository files alone cannot prove that connection.

## CI

GitHub Actions validates pushes and pull requests by installing dependencies, running a high-severity npm audit, running Oxlint, and building the production bundle.

## Future architecture

Dynamic features such as customer feedback/reviews should be added separately through a server-side API, such as a Cloudflare Worker with a D1 database. The static menu should remain static unless a feature genuinely needs server-side state.

For multi-restaurant expansion, keep reusable UI separate from restaurant configuration/data so one product architecture can support Classic, Premium, Moderate, Mass, and other visual variants without duplicating business logic.

## Commercial scope note

A quoted restaurant price should match the features actually implemented. A QR menu and static hosting are part of the current product. Live admin editing, cloud menu management, customer reviews, and ratings require the planned dynamic backend and should not be presented as completed until they are implemented and tested.
