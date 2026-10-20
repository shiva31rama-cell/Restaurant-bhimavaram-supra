# Beginner's Guide to the Suprabhath Digital Menu

This guide is for learning how the website works so you can make normal updates yourself without needing AI for every small change.

Repository: `shiva31rama-cell/Restaurant-bhimavaram-supra`  
Production branch: `main`

## 1. First understand the whole journey

```text
Files you edit on your PC
  ├─ menu names, descriptions and prices
  ├─ restaurant details and signature-dish list
  ├─ images
  └─ React components and CSS
          |
          v
      Git commit/push
          |
          v
        GitHub (main)
          |
          v
  Cloudflare builds the project
          |
          v
  Cloudflare publishes the built website
          |
          v
  Customer opens the website / scans QR
```

The current project is a static React website. Menu data is bundled into the website during the build. There is no live admin panel or menu database in the current setup. Editing a file does not change the live site until the change is committed, pushed to GitHub, and deployed successfully.

## 2. Restore/open the project on your PC

Open PowerShell and run these commands if you have deleted the local folder:

```powershell
git --version
New-Item -ItemType Directory -Force -Path "$HOME\Projects"
cd "$HOME\Projects"
git clone https://github.com/shiva31rama-cell/Restaurant-bhimavaram-supra.git
cd Restaurant-bhimavaram-supra
code .
```

If the folder already exists, do not clone into it again. Instead run:

```powershell
cd "$HOME\Projects\Restaurant-bhimavaram-supra"
git pull origin main
code .
```

In the VS Code terminal, install dependencies and start the local website:

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`. Keep the terminal running while testing. Press Ctrl+C in the terminal to stop the development server.

Before deploying, run:

```powershell
npm run lint
npm run build
```

Fix errors before publishing. A successful local build is a useful check, but Cloudflare deployment must also succeed.

## 3. Important words in simple English

| Word | Meaning in this project |
|---|---|
| Repository / repo | The whole project stored on GitHub. |
| Branch | A line of saved project history. This project uses `main` for production. |
| Commit | A named saved snapshot of file changes. |
| Push | Upload your local commits to GitHub. |
| Pull | Download new commits from GitHub into your local copy. |
| Clone | Download the repository for the first time. |
| Build | Convert the source code into the deployable website files. |
| Deploy | Publish a successful build so customers can use it. |
| React | The UI library used to create page sections and interactive components. |
| TypeScript / TSX | JavaScript with type checking; TSX files can contain React markup. |
| Vite | Runs the local development server and creates the production build. |
| CSS / Tailwind classes | Styling rules such as spacing, colors, fonts, borders and layout. |
| Component | A reusable piece of UI, such as the header, menu category or item card. |
| Config | Settings for the restaurant, theme, contact information and featured items. |
| Asset | An image, logo, icon or other file used by the website. |
| ID | A stable unique code used by the app to identify a menu item or category. Keep IDs stable when only renaming items. |
| Static website | Content is included in the built files; it is not fetched from a live database for each visit. |
| Cache / hard refresh | A browser may keep old files; hard refresh asks it to reload the page assets. |

## 4. Which file does what?

| File/folder | What it controls | Change it when… |
|---|---|---|
| `src/data/menu.ts` | Menu categories, item names, descriptions, prices, veg/non-veg flags, availability and optional item image paths | Changing a dish, price or menu category |
| `src/config/restaurant.ts` | Restaurant name, logo paths, tagline, address, phone, social links, maps, currency, opening hours, theme colours and signature dish IDs | Updating restaurant information or the first-page signature selection |
| `src/data/categoryImages.ts` | Maps category names to representative category photos | Replacing a photo used for a category heading/card |
| `src/App.tsx` | Overall app flow, page state, search and veg/non-veg filters, selected item/cart state and theme CSS variables | Changing how pages or app state behave |
| `src/main.tsx` | Starts React and imports global CSS | Rarely; usually leave it alone |
| `src/components/WelcomePage.tsx` | Welcome/first page, logo/intro and signature-dish cards | Changing the first-page layout or how signature cards appear |
| `src/components/RestaurantHeader.tsx` | Main menu header and restaurant controls | Changing the header |
| `src/components/CategoryNavigation.tsx` | Category tabs/navigation | Changing how category navigation looks or works |
| `src/components/MenuSection.tsx` | Category heading and list/grid of dishes | Changing the menu category layout |
| `src/components/MenuItemDetails.tsx` | Dish details view/modal | Changing what customers see after selecting a dish |
| `src/components/CartBar.tsx`, `CartDrawer.tsx`, `src/context/CartContext.tsx` | Cart display and client-side cart state | Changing cart behavior |
| `src/components/Footer.tsx` | Footer | Changing footer content or appearance |
| `src/index.css` | Global styles and common base styling | Changing global fonts, defaults or general styles |
| `src/classic-menu.css` | Additional menu-specific CSS | Adjusting the menu's visual styles |
| `src/assets/` | Imported source images, logos and category images | Replacing assets imported from TypeScript files |
| `public/` | Public files served using a URL path | Adding images or files referenced as `/images/...` |
| `index.html` | HTML document title and page metadata, if configured there | Changing browser tab title or metadata |
| `package.json` | Scripts and project dependencies | Changing build/run commands or packages; be careful |
| `package-lock.json` | Exact dependency versions installed by npm | Normally update only via npm when dependencies change |
| `vite.config.ts` | Vite build/development configuration | Only when changing build configuration |
| `public/_headers` | HTTP headers for the published static site | Changing deployment headers; be careful |
| `.github/workflows/ci.yml` | Automated checks run by GitHub Actions | Changing CI validation |
| `docs/` | Project explanations and deployment runbooks | Adding or updating documentation |

Do not edit `dist/` as your source. It is generated by the build and can be recreated.

## 5. Change a dish name or price

Open `src/data/menu.ts`. Find the item by its name or ID. A typical item looks like:

```ts
{
  id: "example-dish",
  name: "Example Dish",
  description: "A short description.",
  price: 250,
  isVeg: true,
  isAvailable: true,
},
```

What the fields mean:

- `id`: unique internal key. Keep it unchanged for a simple name/price correction.
- `name`: text shown to customers.
- `description`: optional description.
- `price`: one price in rupees.
- `fullPrice` and `halfPrice`: use when the printed menu has full/half prices, following an existing nearby example.
- `priceLabel`: use for special text such as “As per size”, where the UI supports it.
- `image`: optional image URL/path for an item.
- `isVeg`: `true` for vegetarian, `false` for non-vegetarian.
- `isAvailable`: `true` to show as available, `false` for unavailable.
- `isPopular`, `isNew`, `badge`: optional highlight fields if used by the UI.

Keep commas between object fields. Each menu item object ends with a closing brace and comma when another object follows. A missing comma or quote can fail the whole build.

Example: if the printed price changes from ₹250 to ₹270, change only `price: 250` to `price: 270`. Do not alter the ID or unrelated styles.

## 6. Add or remove a menu item/category

### Add an item
1. Open `src/data/menu.ts`.
2. Find the correct category in `MENU_DATA`.
3. Copy a nearby item object with the same pricing style.
4. Give the new item a unique `id` (lowercase words separated by hyphens).
5. Set the correct `name`, price fields, `isVeg` and `isAvailable`.
6. Add an optional `image` if you want an individual dish photo.
7. If it must appear on the welcome page, also add its exact ID to `specialItemIds` in `src/config/restaurant.ts`.
8. Run `npm run build`.

### Remove an item
Remove the item object from the category in `src/data/menu.ts`. If it is also in `specialItemIds`, remove its ID from `src/config/restaurant.ts`. Do not delete a category image or unrelated item.

### Change the order
Items display in the order they appear in the category's `items: [ ... ]` array. Signature dishes display in the order of `specialItemIds` in `src/config/restaurant.ts`. Move the existing object/ID rather than creating a duplicate.

## 7. Replace the signature/special-dish images

The special-dish image folder is:

`public/images/signature-dishes/`

The existing image naming convention includes files such as:

- `dilkush-biryani.jpg`
- `chitti-mutyalu-chicken-biryani.jpg`
- `apricot-delight.jpg`
- `mango-lassi.jpg`
- `murgi-masala-curry.jpg`

Use the exact existing filename when replacing an image. This is the easiest safe method:

1. Prepare the new dish photo. Prefer a clear, well-lit image cropped to a similar shape; compressed JPG/WebP files load faster than huge camera originals.
2. In VS Code, open `public/images/signature-dishes/`.
3. Back up the existing image outside the project first if you may need it.
4. Replace the image contents but keep the same filename and extension. For example, replace the contents of `dilkush-biryani.jpg` with the real Dilkush Biryani photo.
5. Do not rename it to `dilkush-biryani.png` unless you also update every path that references it.
6. Run `npm run build`, then check the welcome page locally.

The image should be referenced from public assets using a root-relative path, for example:

```ts
image: "/images/signature-dishes/dilkush-biryani.jpg",
```

Important: the photo file and the path in the menu data must match exactly, including spelling, hyphens and extension. On case-sensitive hosting, uppercase/lowercase differences matter.

The welcome page only shows items listed in `specialItemIds`; uploading a photo alone does not automatically add a dish to the welcome page.

## 8. Add or replace an image for a normal menu item

The main menu data supports an optional `image` field on each item.

1. Put the photo in a suitable public folder, for example `public/images/dishes/`. Create the folder if necessary.
2. Use a clear, unique filename such as `chilly-paneer.jpg`.
3. In the matching item in `src/data/menu.ts`, set the path:

```ts
image: "/images/dishes/chilly-paneer.jpg",
```

4. Keep the comma after the image field if another field follows.
5. Run `npm run build`.

The item detail or card will only display that photo if the relevant component is coded to use the item's `image` field. If it does not appear, search the project for `item.image` and inspect the relevant component before changing styles.

### Category photos are different
Category photos are mapped in `src/data/categoryImages.ts`. That file currently imports photos from `src/assets/categories/` and matches them to category names/aliases. If you want to replace a whole category's representative image, either replace the imported image file while preserving its filename or update the import and mapping carefully. A category photo is not the same as a dish-specific photo.

## 9. Change the design/UI/UX yourself

UI means the visible interface: buttons, headings, cards, colours, spacing, fonts and images. UX means how easy it is to use: finding categories, searching, filtering, reading prices, opening item details and using the cart.

Start with small changes:

- Text on the welcome page: `src/components/WelcomePage.tsx`
- Menu card/category layout: `src/components/MenuSection.tsx` and related components
- Header/navigation: `src/components/RestaurantHeader.tsx`, `src/components/CategoryNavigation.tsx`
- Dish details: `src/components/MenuItemDetails.tsx`
- Global styles: `src/index.css`
- Menu-specific styles: `src/classic-menu.css`
- Main theme colours: `theme` in `src/config/restaurant.ts`

Many TSX components use Tailwind CSS utility classes directly in `className`. Examples:
- `text-sm` = small text
- `font-bold` = bold text
- `px-4` = horizontal padding
- `py-2` = vertical padding
- `mt-4` = top margin
- `rounded-xl` = rounded corners
- `shadow-md` = a medium shadow
- `grid` = CSS grid layout
- `gap-4` = spacing between grid/flex children
- `bg-white` = white background
- `text-red-600` = red text
- `w-full` = full available width

Change one or two classes at a time, save the file and inspect the local site. Tailwind class names must be valid. If the desired style is already in a nearby component, copy its pattern instead of inventing a new styling system.

### Safe UI workflow
1. Run `npm run dev`.
2. Keep the browser open at the local URL.
3. Edit one file in VS Code and save.
4. Vite normally refreshes the page automatically.
5. Check desktop and mobile sizes.
6. Run `npm run build` before committing.

Do not start by redesigning `App.tsx` or changing many CSS files at once. Make small, reversible edits.

## 10. Change restaurant details and theme

Open `src/config/restaurant.ts`.

The `RESTAURANT_INFO` object contains the restaurant's name, tagline, address, contact details, social links, Google Maps destination, currency, opening hours, signature item IDs and theme.

Theme properties are colour values:
- `primary`: main brand colour
- `hover`: button colour when hovered
- `light`: pale brand background
- `accent`: secondary highlight colour
- `pageBackground`: page background
- `surface`: card/surface background

Use valid CSS hex colours such as `"#BD3024"`. A typo in quotes or commas can break the TypeScript build.

## 11. Git commands you should know

Check which files changed:

```powershell
git status
git diff
```

Save your changes locally:

```powershell
git add src/data/menu.ts src/config/restaurant.ts
git commit -m "Update menu items"
```

Upload to GitHub:

```powershell
git push origin main
```

For image changes, add the relevant image path too. To add everything after checking `git status`, use `git add .` instead of listing files, but review the staged changes before committing.

If Git says the remote has newer commits:

```powershell
git pull --rebase origin main
```

If there are conflicts, stop and resolve them before pushing. Never use `git push --force` as a beginner recovery shortcut.

## 12. Cloudflare deployment and troubleshooting

Cloudflare Pages builds the code from GitHub; it does not replace the source files in GitHub.

Expected project settings documented for this repository:
- Production branch: `main`
- Build command: `npm run build`
- Output directory: `dist`
- Root directory: `/`

After pushing:
1. Open Cloudflare dashboard and the Pages project.
2. Open Deployments.
3. Confirm the deployment is for the newest `main` commit.
4. Wait for the Build and Deploy steps to finish successfully.
5. Open the live site and hard refresh with Ctrl+Shift+R.

If it fails, read the first TypeScript/Vite error in the build log. Fix that exact error, run `npm run build` locally, then commit and push again. Do not keep retrying an old commit.

## 13. Common mistakes to avoid

- Changing an item's ID when only its visible name needs correction.
- Typing an image filename differently from the path in the source.
- Forgetting commas between object fields or objects.
- Adding a special dish image but forgetting to add its ID to `specialItemIds`.
- Expecting a category image to behave like an individual dish image.
- Editing generated `dist/` files instead of the source.
- Assuming a GitHub commit means the live site has deployed.
- Changing prices based on memory rather than checking the printed menu.
- Changing many components at once, making it hard to find the cause of a problem.

## 14. A beginner's practice plan

1. Change one dish name, build, and verify it locally.
2. Change one price using the printed menu as the source.
3. Replace one signature-dish photo while preserving the filename.
4. Add an image path to one normal menu item and test whether its component displays it.
5. Change a welcome-page heading or button class.
6. Run `npm run lint` and `npm run build`.
7. Commit and push only after checking `git diff`.
8. Verify the Cloudflare deployment commit and live site.

The goal is to learn where the source of truth is for each kind of change. You do not need AI for routine text, price, image replacement or simple styling edits once you are comfortable with these steps.
