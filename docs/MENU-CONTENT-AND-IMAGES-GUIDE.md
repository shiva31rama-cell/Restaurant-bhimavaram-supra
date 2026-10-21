# Suprabhath Menu Content & Image Update Guide

This guide explains how to update menu item names, prices, dish photos, category photos, and the first-page **Suprabhath Signature Dishes** section without redesigning the website.

**Repository:** `shiva31rama-cell/Restaurant-bhimavaram-supra`  
**Production branch:** `main`  
**Menu source of truth:** `src/data/menu.ts`  
**Restaurant/signature configuration:** `src/config/restaurant.ts`  
**First-page signature cards:** `src/components/WelcomePage.tsx`  
**Category image mapping:** `src/data/categoryImages.ts`  
**Public images:** `public/images/`

> Important: This website currently bundles menu data into the frontend during a build. Editing the source or uploading a photo does **not** update the live website by itself. The change must be saved, committed and pushed to GitHub, and the latest commit must deploy successfully through Cloudflare.

---

## 1. Quick file map

| What you want to change | File or folder |
|---|---|
| Dish name, price, description, veg/non-veg status, availability | `src/data/menu.ts` |
| Add/remove/reorder first-page signature dishes | `src/config/restaurant.ts` → `specialItemIds` |
| Replace a signature dish photo | `public/images/signature-dishes/` and, if the filename changes, the matching `image` field in `src/data/menu.ts` |
| Add a dish-specific image for another item | Put the file in `public/images/dishes/`, then set the item's `image` field |
| Replace a category heading/representative image | `src/data/categoryImages.ts` and the referenced file under `src/assets/categories/` |
| Change the layout, spacing, colours, or card design | Relevant files under `src/components/` and CSS files; do not change these for a content-only update |
| Change restaurant name, address, phone, Maps/social links or theme | `src/config/restaurant.ts` |

Do not edit the generated `dist/` folder. It is recreated by `npm run build`.

---

## 2. Before making a change

1. Confirm the requested spelling and price from the restaurant's latest approved printed menu or written confirmation.
2. Open the relevant source file in VS Code.
3. Search for the item's **ID** or current name. In VS Code, use **Ctrl+F** to search the open file, or **Ctrl+Shift+F** to search the project.
4. Change only the requested data fields. Keep IDs and category order stable unless the request explicitly changes them.
5. Save the file and run the checks in Section 9.

### Important rule about spellings

Use the restaurant's approved menu wording, even where two common spellings exist (for example, “Chilli” vs “Chilly”). Correct obvious typos only when the owner agrees. Do not globally replace every occurrence of a word: item names, descriptions, IDs, image filenames, and category labels serve different purposes.

---

## 3. Change a dish name or single price

Open `src/data/menu.ts`. An ordinary menu item looks similar to:

```ts
{
  id: "example-dish",
  name: "Example Dish",
  description: "Short description of the dish.",
  price: 250,
  isVeg: true,
  isAvailable: true,
},
```

- `id` is the stable internal key. **Do not change it for a spelling or price correction.**
- `name` is the customer-visible dish name.
- `description` is optional descriptive text.
- `price` is a numeric amount in rupees; do not put the rupee symbol inside the number.
- `isVeg` is `true` for vegetarian or `false` for non-vegetarian.
- `isAvailable` controls whether the item is available.

Example: change the displayed price from ₹250 to ₹270 by changing only:

```ts
price: 270,
```

Do not alter the design or move the item when the request is only a name/price update.

### Full and Half pricing

Follow an existing item that uses Full/Half pricing. The data fields are:

```ts
fullPrice: 300,
halfPrice: 180,
```

Use the exact values approved by the restaurant. Do not swap Full and Half amounts.

### “As per size” or other special price text

Where the UI supports it, use the existing text-price pattern:

```ts
priceLabel: "As per size",
```

Do not invent a numeric amount when the printed menu says “as per size”. Check a nearby item with the same pricing behavior before editing.

### Keep punctuation valid

Every property line that is followed by another property needs a comma. For example:

```ts
{
  id: "example-dish",
  image: "/images/dishes/example-dish.jpg",
  name: "Example Dish",
  price: 250,
  isVeg: true,
  isAvailable: true,
},
```

A missing comma or quotation mark can fail the entire production build.

---

## 4. Add a new food item

1. Open `src/data/menu.ts`.
2. Find the correct category in `MENU_DATA`.
3. Copy one nearby item that uses the same price style.
4. Give the new item a unique ID: lowercase words separated by hyphens.
5. Set the approved name, description, price fields, veg/non-veg flag, and availability.
6. Add an image if it is needed (see Section 6).
7. If it must appear on the first page, also add its exact ID to `specialItemIds` in `src/config/restaurant.ts` (see Section 7).
8. Save and check the build.

Example for a new single-price vegetarian item:

```ts
{
  id: "new-veg-dish",
  name: "New Veg Dish",
  description: "Description approved by the restaurant.",
  price: 250,
  isVeg: true,
  isAvailable: true,
},
```

Example for a non-vegetarian dish:

```ts
{
  id: "new-chicken-dish",
  name: "New Chicken Dish",
  description: "Description approved by the restaurant.",
  price: 350,
  isVeg: false,
  isAvailable: true,
},
```

**Do not paste these examples as real restaurant products without replacing their placeholder names/prices with the owner's confirmed details.**

### Keep the category order

The category list order is defined by the order of category objects in `MENU_DATA`. Item order is the order of objects inside that category's `items: [ ... ]` array. Add the new object where the owner wants it to appear. Avoid accidentally creating a duplicate ID.

### Add a new category

Only add a category when the restaurant confirms a new menu section is required. Copy the structure of a nearby category, and set a unique category ID, a visible category name and an items array. If the category should have a particular category photo, update `src/data/categoryImages.ts` as described in Section 8. Category IDs and names are used by other parts of the app, so search the repository before renaming an existing category ID.

---

## 5. Replace a current signature-dish image

The current signature image folder is:

`public/images/signature-dishes/`

The current naming convention includes:

- `dilkush-biryani.jpg`
- `chitti-mutyalu-chicken-biryani.jpg`
- `apricot-delight.jpg`
- `mango-lassi.jpg`
- `murgi-masala-curry.jpg`

### Safest way: keep the filename the same

1. Prepare the owner's approved, correctly oriented dish photo.
2. Make a backup of the current image outside the project if you may need to restore it.
3. In VS Code's Explorer, open `public/images/signature-dishes/`.
4. Replace the file contents but keep the **exact existing filename and extension**. For example, replace the photo in `dilkush-biryani.jpg` with the new Dilkush Biryani photo.
5. Keep the menu reference unchanged if the filename stays the same.
6. Preview the page locally and check that the image loads.

This method avoids editing the path in code. The new image must actually be saved in the repository and included in the commit.

### If you want to use a new filename

1. Add the image file to `public/images/signature-dishes/`.
2. In `src/data/menu.ts`, find the matching dish object.
3. Update its `image` field so it matches the new filename exactly.

For example:

```ts
image: "/images/signature-dishes/dilkush-biryani.jpg",
```

The path starts with `/` because the file is inside `public/`. The public folder name itself is **not** included in the URL. Do not write `/public/images/...`.

Image path rules:
- Match spelling, hyphens, file extension, and upper/lower case exactly.
- Keep the comma after the `image` property.
- Avoid spaces in new filenames; use lowercase hyphenated names such as `new-special-biryani.jpg`.
- Compress very large photos before uploading so the menu loads quickly.
- Use real dish photos approved by the restaurant; do not silently substitute an unrelated image.

---

## 6. Add a photo to a normal menu item

The menu data supports an optional `image` field. For a new photo:

1. Create or open `public/images/dishes/`.
2. Add the image, for example `chilly-paneer.jpg`.
3. In the correct object in `src/data/menu.ts`, add:

```ts
image: "/images/dishes/chilly-paneer.jpg",
```

4. Keep commas and verify the path and filename match exactly.
5. Run `npm run build` and inspect the page.

**Display note:** An `image` field stores the path; a particular menu list/card only shows the photo if its component is coded to render item images. The welcome-page signature cards use the item's `image` path. The regular menu may use category representative images instead of individual thumbnails. If an individual image path is valid but does not appear in the normal menu list, do not redesign the component as a workaround; first check how that component renders images.

---

## 7. Change the first-page “Suprabhath Signature Dishes” cards

The first page reads its chosen dish IDs from:

`src/config/restaurant.ts` → `specialItemIds`

The array controls **which dishes appear and in what order**. It is not a separate list of prices or names. The actual names and image paths come from the matching items in `src/data/menu.ts`.

Example structure:

```ts
specialItemIds: [
  "tandoori-vanjaram",
  "chicken-tikka",
  "dilkush-biryani",
],
```

### Add another signature dish

1. Make sure the dish already exists in `src/data/menu.ts`.
2. Copy its exact `id` value.
3. Add that ID to `specialItemIds` at the required position.
4. Ensure the item has the correct `image` path if a specific photo is intended.
5. Run the local build.

### Remove a signature dish

Remove only its ID from `specialItemIds`. This removes it from the first-page signature list; it does **not** remove the dish from the full menu.

### Reorder signature cards

Move IDs up or down inside `specialItemIds`. The card order follows the array order. Do not reorder the full category list unless that is also requested.

### Change its name or price

Edit the corresponding object in `src/data/menu.ts`. Keep the ID the same. A spelling or price change should not require a change to `specialItemIds`.

The current welcome-page design intentionally hides the dish prices on signature cards. Changing a menu price does not mean the price should be added to those cards.

---

## 8. Replace a category representative image

Category pictures are mapped by `src/data/categoryImages.ts`. Unlike a signature-dish image, a category image may be imported from `src/assets/categories/` and then chosen by category name/alias.

Two common approaches:

### Approach A — replace an existing image file

If you know which imported file provides the category image, back it up and replace its contents while preserving the exact filename. This avoids changing its import path.

### Approach B — add a new image

1. Put the approved image in `src/assets/categories/`.
2. Add an import at the top of `src/data/categoryImages.ts`, using the exact filename.
3. Add or update the relevant category alias mapping in `categoryImages`.
4. Keep the alias specific enough not to accidentally match a different category.
5. Run lint and build, then preview every place that category image is used.

The `normalize` function already handles case and common dashes/spaces. Do not add duplicate aliases without checking existing ones.

A **category image** and a **signature dish image** are different:
- Signature dish image: specific photo attached to an item via `item.image`.
- Category image: representative picture selected by `getCategoryImage(category.name)`.

---

## 9. Check the work locally in VS Code

Run from the repository root:

```bash
npm ci
npm run dev
```

Open the local URL Vite prints, usually `http://localhost:5173/`. Keep the terminal open while testing.

Before saving changes to GitHub, run:

```bash
npm run lint
npm run build
git diff --check
git status
git diff
```

Inspect the diff to confirm you changed only the intended names, prices, paths, or signature IDs. If the build reports a syntax error, fix the **first** reported source error before proceeding. Pay particular attention to commas after `image`, `name`, and price fields.

---

## 10. Save the updates to GitHub

From the repository folder:

```bash
git add src/data/menu.ts src/config/restaurant.ts public/images/signature-dishes
git commit -m "menu: update dishes and signature images"
git push origin main
```

Use only the paths you actually changed. For example, if you only changed an image and its existing filename/path is unchanged, stage that image file instead of staging unrelated files.

If you added category images, include the relevant `src/assets/categories/` files and `src/data/categoryImages.ts`. If you edited the guide or other documentation, stage those files as well.

If Git says there is nothing to commit, inspect `git status`; do not make an empty commit. If the push is rejected, pull the latest `main` and resolve the changes safely before pushing—do not force-push production.

---

## 11. Verify the Cloudflare deployment

The production setup documented for this project is:

- Production branch: `main`
- Build command: `npm run build`
- Output directory: `dist`
- Root directory: `/`

After pushing:

1. Open Cloudflare → Workers & Pages → the Suprabhath project → Deployments.
2. Open the newest deployment and confirm its commit is the one you just pushed.
3. Check that both **Building** and **Deploying** succeed.
4. Open the live website on desktop and mobile.
5. Verify the updated spelling/price in the full menu, signature dish cards on the first page, and the specific image.
6. If a photo does not appear, inspect its requested URL and ensure it does not return a 404.
7. If older text still appears, check the deployment commit first, then hard-refresh the browser.

A GitHub commit alone is not proof that the live website has been updated. Only report the change as live after the relevant deployment has succeeded and the website has been checked.

---

## 12. Common mistakes to avoid

- **Changing an item ID for a spelling fix:** keep the ID stable; change only `name`.
- **Updating a photo but not its path:** the path and actual filename must match exactly.
- **Uploading to the wrong folder:** signature photos belong in `public/images/signature-dishes/`; category photos are mapped from `src/assets/categories/`.
- **Expecting every uploaded photo to show automatically:** the item must reference it, and the UI component must render it.
- **Adding an item to the signature list without creating it first:** the ID must exist in `MENU_DATA`.
- **Changing only `specialItemIds` to rename a dish:** that array controls membership and order, not display names.
- **Removing an item from the full menu when only removing it from the first page:** remove its ID from `specialItemIds` instead.
- **Changing style files during a data-only request:** do not change layout, colours, spacing, or component markup for a name/price/image-path correction.
- **Assuming GitHub means production is updated:** verify Cloudflare's deployed commit and the live website.
- **Using unconfirmed prices:** use the owner's latest approved printed menu or written confirmation. Flag unclear prices instead of guessing.

## Final checklist

- [ ] Dish name/spelling matches the approved menu.
- [ ] Price and Full/Half values match the approved menu.
- [ ] Item remains in the correct category and order.
- [ ] Existing ID has been preserved for simple edits.
- [ ] Image file is committed and image path matches.
- [ ] Signature-dish ID has been added/reordered/removed only when requested.
- [ ] No unrelated design changes were made.
- [ ] `npm run lint` passes.
- [ ] `npm run build` passes.
- [ ] Latest GitHub commit is present on `main`.
- [ ] Cloudflare deployed that commit successfully.
- [ ] Live website was checked on mobile and desktop.
