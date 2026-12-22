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

---

## Step-by-step: manage the restaurant menu yourself

Use this section as the quick reference. For full examples and troubleshooting, open [docs/MENU-CONTENT-AND-IMAGES-GUIDE.md](docs/MENU-CONTENT-AND-IMAGES-GUIDE.md).

### Which file should I edit?

| Task | Where to go | What it is for |
|---|---|---|
| Change a dish name or spelling | `src/data/menu.ts` | Updates the name customers see. Keep the existing `id` unchanged for a simple rename. |
| Change a single dish price | `src/data/menu.ts` | Change the item's `price` number to the restaurant-approved price. |
| Change Full/Half prices | `src/data/menu.ts` | Update the existing `fullPrice` and `halfPrice` fields; copy the structure of a similar item. |
| Mark an item unavailable/available | `src/data/menu.ts` | Set `isAvailable: false` or `isAvailable: true`, after checking how the UI handles unavailable items. |
| Add a new dish | `src/data/menu.ts` | Add a new object inside the correct category's `items` array, with a unique `id`. |
| Remove a dish from the menu | `src/data/menu.ts` | Remove only that item's object. Also remove its ID from `specialItemIds` if it was featured. |
| Change the order of dishes in a category | `src/data/menu.ts` | Move the existing item object to the desired position in that category's `items` array. |
| Add/remove/reorder Signature Dishes on the first page | `src/config/restaurant.ts` → `specialItemIds` | This list selects featured dish IDs and controls their order. It does not create new menu items. |
| Change a Signature Dish name or price | `src/data/menu.ts` | Edit the dish itself. Keep its ID so the Signature Dishes list still finds it. |
| Replace a Signature Dish photo | `public/images/signature-dishes/` and, if needed, the item's `image` in `src/data/menu.ts` | Safest method: replace the image but keep the exact same filename and extension. |
| Add/replace a normal dish photo | `public/images/dishes/` and the item's `image` field in `src/data/menu.ts` | Put the file in the public folder and use a path such as `/images/dishes/chilly-paneer.jpg`. The relevant component must render item images for the photo to be visible. |
| Replace a category representative photo | `src/assets/categories/` and `src/data/categoryImages.ts` | The mapping connects category names/aliases to imported category pictures. |
| Add a new category | `src/data/menu.ts` and possibly `src/data/categoryImages.ts` | Add a category with a unique ID, name and items array. Add a category-image mapping if it needs its own picture. |
| Change restaurant address, phone, social links, theme or signature list | `src/config/restaurant.ts` | Updates restaurant settings used by the app. |
| Change header, footer, card layout, spacing or appearance | Relevant files in `src/components/` and CSS | Use these for design changes only; do not edit them for a simple price or spelling correction. |
| Change the brand wordmark image | The file referenced by the header/footer imports, commonly under `src/assets/` | Keep the filename/extension unchanged when replacing the image, or update every import that refers to it. |

### Step 1 — Open the project

Open the `Restaurant-bhimavaram-supra` folder in VS Code. Use **Ctrl+Shift+F** to search the whole project for a dish name or ID.

### Step 2 — Edit the correct source

- For names, prices, descriptions, item availability and menu order, edit `src/data/menu.ts`.
- For the first-page Signature Dishes selection/order, edit `specialItemIds` in `src/config/restaurant.ts`.
- For images, add or replace the actual image file and make sure its path matches the code exactly.
- For design/layout, edit the relevant component/CSS only when the design itself must change.

### Step 3 — Follow the existing data format

Copy a nearby item with the same pricing style before adding a new one. This project supports single-price items (`price`), Full/Half prices (`fullPrice` and `halfPrice`), optional `priceLabel`, optional `image`, vegetarian status (`isVeg`) and availability (`isAvailable`). Do not invent fields or change an item's ID for a simple spelling/price correction.

Example only:

```ts
{
  id: "new-veg-dish",
  name: "New Veg Dish",
  price: 250,
  isVeg: true,
  isAvailable: true,
},
```

Replace the example name and price with the restaurant-approved details and include any other fields required by the nearby items.

### Step 4 — Save and test locally

Run these commands from the project root in the VS Code terminal:

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173/`). Check the spelling, price, photo, category, filters, search and Signature Dishes order. Stop the dev server with **Ctrl+C**, then run:

```powershell
npm run lint
npm run build
```

Fix errors before publishing. Do not edit the generated `dist/` folder.

### Step 5 — Publish the change

If the project is already connected to GitHub and Cloudflare Pages deploys from `main`, use:

```powershell
git status
git add <the-files-you-changed>
git commit -m "Update restaurant menu"
git push origin main
```

Replace `<the-files-you-changed>` with the exact changed paths; do not type the angle brackets literally. Include new/changed image files as well. Wait for the Cloudflare deployment to succeed, then refresh the live site. A local edit alone does not update the public menu.

### Step 6 — If the change does not appear

1. Confirm you edited the source file, not `dist/`.
2. Confirm the image file exists and its filename, extension, spelling and letter case exactly match the path.
3. Run `npm run build` and read the first error if it fails.
4. Confirm the latest commit was pushed to the expected branch.
5. Confirm Cloudflare deployed that commit successfully.
6. Hard-refresh the website with **Ctrl+F5**.

### Safety rules

- Confirm all names and prices against the restaurant's latest approved menu before publishing.
- Keep IDs unique and stable.
- Do not globally replace words like “Chilli” or “Chilly” without checking every match; category names, dish names, IDs and filenames can be different.
- Keep a backup of images before replacing them.
- Do not commit passwords, API keys, or other secrets.
- The current menu is static, so changes require a new build/deployment. This is not a live admin panel.

## Interview walkthrough

For the customer journey, data model, deployment flow, architecture choices and interview questions, see [docs/INTERVIEW_GUIDE.md](docs/INTERVIEW_GUIDE.md).
