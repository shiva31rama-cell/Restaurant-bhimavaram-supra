# Suprabhath Digital Menu — Commands & Troubleshooting

> Read this before changing production code. These commands are for the current static React + Vite + Cloudflare Pages architecture.
>
> **Important:** there is no single command that can safely auto-fix every bug. Automatic fixes can change dependency versions or source files. Always inspect `git diff` and run the production checks before pushing.

---

## 1. Fast health check — run first

From the repository root:

```bash
git status
npm ci
npm run lint
npm run build
npm audit --audit-level=high
git diff --check
```

If all five checks pass, the local project is in a good baseline state.

For a quick repeat after dependencies are already installed:

```bash
npm run lint && npm run build && npm audit --audit-level=high && git diff --check
```

---

## 2. What each important command does

| Command | Purpose |
|---|---|
| `npm ci` | Clean, lockfile-based dependency installation |
| `npm run dev` | Start local Vite development server |
| `npm run lint` | Find code-quality/lint problems |
| `npm run build` | Type-check/build the production website |
| `npm audit --audit-level=high` | Check high/critical dependency vulnerabilities |
| `npm audit fix` | Automatically apply compatible audit fixes when possible |
| `git diff --check` | Find whitespace/errors in changed patches |
| `git status` | Show changed/untracked files |
| `git diff` | Review exactly what changed |

The repository's CI already runs `npm ci`, a high-severity audit, lint, and production build. See `.github/workflows/ci.yml`.

---

# 3. Menu data commands / procedures

## Add a menu item

Edit:

```text
src/data/menu.ts
```

Add the item inside the correct category.

Example structure:

```ts
{
  id: "new-dish",
  name: "New Dish",
  description: "Short description",
  price: 250,
  isVeg: true,
  isAvailable: true,
}
```

Then run:

```bash
npm run lint
npm run build
git diff -- src/data/menu.ts
git status
```

Then commit:

```bash
git add src/data/menu.ts
git commit -m "menu: add New Dish"
git push origin main
```

Prefer a pull request/feature branch for important production changes.

### If the item has Full/Half pricing

Use:

```ts
fullPrice: 300,
halfPrice: 180,
```

Do not invent a `price` value if the application logic expects Full/Half pricing for that item.

### If pricing is text

Use:

```ts
priceLabel: "As per size",
```

---

## Remove a menu item

Edit:

```text
src/data/menu.ts
```

Remove the complete item object from its category.

Then search the repository for the old ID/name to make sure another configuration still references it:

```bash
git grep -n "old-item-id"
git grep -n "Old Dish Name"
```

If it was also a signature dish, remove its ID from:

```text
src/config/restaurant.ts
```

Then validate:

```bash
npm run lint
npm run build
git diff --check
```

---

## Replace a menu dish image

There are two common cases.

### Case A — the item has its own image

1. Put the replacement image in the appropriate `src/assets/` location.
2. Update the item's `image` reference in `src/data/menu.ts`.
3. Do not leave a broken import or old filename.
4. Run:

```bash
git grep -n "old-image-name"
npm run lint
npm run build
```

### Case B — the menu uses a category-level representative image

The current product intentionally prefers category-level imagery for the menu section design rather than requiring one image for every dish.

Update the relevant mapping in:

```text
src/data/categoryImages.ts
```

Then run:

```bash
npm run lint
npm run build
```

### Image performance rule

Before adding a large image, compress/resize it appropriately. Image size is one of the easiest ways to increase page download size and Cloudflare bandwidth.

Do not replace a small optimized asset with a multi-megabyte original unless there is a clear reason.

---

# 4. Git errors and fixes

## `git push` rejected

First:

```bash
git status
git fetch origin
git log --oneline --decorate -5
```

If the remote `main` has commits you do not have:

```bash
git pull --rebase origin main
```

Resolve conflicts, then:

```bash
git add <resolved-files>
git rebase --continue
git push origin main
```

Never use `git push --force` on production `main` unless you deliberately understand the repository protection/history consequences.

## Merge conflict

```bash
git status
```

Open each conflicted file and remove the conflict markers:

```text
<<<<<<<
=======
>>>>>>>
```

Then:

```bash
git add <resolved-files>
git rebase --continue
```

Run:

```bash
npm run lint
npm run build
```

## Accidentally changed files

Before committing:

```bash
git diff
git status
```

To discard an unstaged change in one file:

```bash
git restore path/to/file
```

Use carefully. This discards local changes.

## Need to return to a known good commit

Find it:

```bash
git log --oneline --decorate --all -20
```

For a safe shared-history correction, prefer `git revert`:

```bash
git revert <commit-sha>
```

Then validate and push.

---

# 5. GitHub Actions / CI errors

## See recent workflow runs

With GitHub CLI installed and authenticated:

```bash
gh run list -R shiva31rama-cell/Restaurant-bhimavaram-supra --limit 10
```

View a run:

```bash
gh run view <RUN_ID> -R shiva31rama-cell/Restaurant-bhimavaram-supra
```

Watch a running workflow:

```bash
gh run watch <RUN_ID> -R shiva31rama-cell/Restaurant-bhimavaram-supra
```

Rerun a failed workflow:

```bash
gh run rerun <RUN_ID> -R shiva31rama-cell/Restaurant-bhimavaram-supra --failed
```

GitHub's current CLI supports `gh run list`, `gh run view`, `gh run watch`, and `gh run rerun`. urlGitHub CLI workflow/run commandshttps://cli.github.com/manual/gh_run

### If CI fails at `npm ci`

```bash
rm -rf node_modules
npm ci
```

If the lockfile and package manifest are inconsistent, regenerate intentionally with:

```bash
npm install
npm run lint
npm run build
git diff -- package.json package-lock.json
```

Do not blindly commit a large lockfile change without reviewing it.

### If CI fails at lint

```bash
npm run lint
```

Fix the reported source file, then rerun:

```bash
npm run lint
npm run build
```

### If CI fails at build

```bash
npm run build
```

Read the first real TypeScript/Vite error. Fix that error before chasing later errors; later messages are often consequences of the first failure.

### If CI fails at audit

```bash
npm audit --audit-level=high
npm audit fix
npm audit --audit-level=high
npm run lint
npm run build
```

**Do not start with `npm audit fix --force`.** It can introduce breaking dependency changes. npm documents that some vulnerabilities cannot be fixed automatically and require manual review. citeturn0search8

---

# 6. Cloudflare Pages errors

## First check

Cloudflare dashboard:

```text
Workers & Pages
→ Suprabhath project
→ Deployments
→ View details
→ Build log
```

Cloudflare's current Pages troubleshooting guidance recommends checking the build log and then verifying build command, output directory, environment variables, repository integration, and Cloudflare status when appropriate. citeturn0search0

## Expected Pages build settings

```text
Production branch: main
Build command: npm run build
Output directory: dist
Node.js: 22 recommended
Root directory: /
```

Cloudflare determines whether a Pages build succeeded from the build command's exit code, so `npm run build` must succeed. citeturn0search14

## Cloudflare Git integration disconnected

Check:

```text
Cloudflare
→ Workers & Pages
→ Project
→ Settings
→ Builds
→ Git Repository
```

Reconnect/repair the Git integration if the dashboard reports a disconnected repository.

Cloudflare documents Git integration problems such as disconnected Git accounts and repositories already connected to another Cloudflare account. citeturn0search6

## Check deployments from terminal

Install/use Wrangler through `npx` rather than depending on a global install:

```bash
npx wrangler --version
npx wrangler pages deployment list --project-name <CLOUDFLARE_PROJECT_NAME>
```

Cloudflare's current Wrangler Pages commands include deployment listing, deployment tailing, and Pages deployment. citeturn0search3

## Manual emergency Pages deployment

Only use this if you deliberately want to deploy the locally built static output and understand that it bypasses the normal Git-connected deployment flow:

```bash
npm ci
npm run build
npx wrangler pages deploy dist --project-name <CLOUDFLARE_PROJECT_NAME>
```

Normal production flow should remain:

```text
GitHub main → Cloudflare Pages automatic deployment
```

## Local Cloudflare Pages-style test

For static output:

```bash
npm run build
npx wrangler pages dev dist
```

Cloudflare currently documents `wrangler pages dev` for local Pages development. citeturn0search3

---

# 7. Website opens but shows a blank page

Run:

```bash
npm run build
npm run dev
```

Then check the browser developer console.

Typical causes:

- JavaScript runtime error
- broken import
- missing asset
- wrong asset path
- malformed menu data
- component exception

Also check:

```bash
git status
git diff
```

If the production build passes but the deployed site is blank, inspect the deployed browser console and Cloudflare deployment details.

---

# 8. Image not showing

Search for the filename:

```bash
git grep -n "image-file-name"
```

Check whether the file exists in Git:

```bash
git ls-files | grep "image-file-name"
```

Then:

```bash
npm run build
```

If build passes but the deployed image fails, check the browser Network tab and whether the requested URL returns 404.

---

# 9. CSS/style problem

First:

```bash
npm run build
```

Then check for accidental conflicting CSS/classes:

```bash
git diff -- src/App.css src/classic-menu.css
```

Do not randomly add duplicate CSS rules. Find the rule that owns the behavior and correct it there.

---

# 10. Page feels slow

Do this first:

```bash
npm run build
```

Then inspect the generated `dist/` size locally.

Check especially:

- large PNG/JPEG files
- duplicate images
- unnecessary food images
- oversized logos
- unneeded libraries
- very large JavaScript chunks

The current architecture already avoids needing a server request for normal search/filter/cart interactions.

### Safe performance rules

1. Keep category images reasonably compressed.
2. Prefer one representative image per category where the design calls for it.
3. Avoid loading hundreds of individual food images when they are not required.
4. Keep hashed build assets cacheable.
5. Keep `index.html` revalidating.
6. Do not add a backend request for a feature that can safely remain client-side.

The existing `public/_headers` already uses long immutable caching for `/assets/*` and revalidation for `index.html`.

---

# 11. Automatic repair / validation commands

These are the safest automatic helpers for the current project.

## Automatic dependency vulnerability fix

```bash
npm audit fix
```

Then immediately verify:

```bash
npm audit --audit-level=high
npm run lint
npm run build
git diff
```

## Automatic clean dependency reinstall

```bash
rm -rf node_modules
npm ci
```

## Automatic production verification

```bash
npm run lint && npm run build && npm audit --audit-level=high && git diff --check
```

## Automatic failed-CI retry

```bash
gh run rerun <RUN_ID> -R shiva31rama-cell/Restaurant-bhimavaram-supra --failed
```

Only retry after understanding why the previous run failed. A rerun does not fix source-code bugs.

## Important limitation

There is intentionally **no `auto-fix-everything` command** in this repository. A command that blindly edits application code, dependencies, Cloudflare settings, and Git history could make a production menu worse.

The correct automation pattern is:

```text
Detect
  ↓
Run safe automatic check/fix
  ↓
Review diff
  ↓
Lint
  ↓
Build
  ↓
Audit
  ↓
Deploy
```

---

# 12. Cloudflare emergency checklist

If the website is down:

```text
1. Open the live site.
2. Check Cloudflare Status.
3. Open Cloudflare Pages → Deployments.
4. Inspect the latest deployment.
5. Inspect Build Log.
6. Check the last GitHub commit.
7. Run local npm run build.
8. If a recent commit caused the issue, revert it through Git.
9. Push the corrected main.
10. Confirm the new Cloudflare deployment.
```

Do not immediately delete Cloudflare projects, rewrite DNS, or force-push Git history.

---

# 13. Secrets and security errors

Never commit:

```text
API tokens
Cloudflare tokens
GitHub tokens
database passwords
private keys
production secrets
```

Check for accidental environment files before committing:

```bash
git status
```

If a secret was accidentally committed, removing it from the latest file is not enough. Treat the secret as compromised and rotate/revoke it through the service that issued it.

---

# 14. What should NOT be changed casually

Do not casually change:

- `package-lock.json`
- Vite configuration
- Cloudflare `_headers`
- asset folder structure
- item IDs
- category IDs
- production branch
- Cloudflare project settings
- domain/DNS settings

These can have effects outside the visible UI.

---

# 15. Questions we should always answer before a production change

Before changing the menu, ask:

1. Is this a **data** change or a **UI/code** change?
2. Which exact file is the source of truth?
3. Does the item ID already exist?
4. Is the item referenced by signature dishes or another component?
5. Is the image category-level or item-level?
6. Does the price use one price, Full/Half, or a text label?
7. Is the item available?
8. Does the change affect all restaurants or only this restaurant?
9. Does the change require Cloudflare/backend support, or can it remain client-side?
10. Will the change increase page/image size?
11. Did lint pass?
12. Did production build pass?
13. Did security audit pass?
14. Did the deployed site update successfully?
15. Was the actual mobile UI checked after deployment?

For a multi-restaurant product, also ask:

16. Is this behavior reusable across restaurants?
17. Should this live in shared UI, restaurant config, or restaurant menu data?
18. Does a future feedback/review feature need persistent server-side storage?
19. Is `restaurant_id` required for future shared backend data?
20. Can the feature remain static/client-side to keep the system lightweight?

---

# 16. Final production checklist

```bash
git status
git diff
npm ci
npm run lint
npm run build
npm audit --audit-level=high
git diff --check
git status
git push origin main
```

Then verify:

```text
GitHub Actions → success
Cloudflare Pages → deployment success
Live website → loads
Mobile layout → checked
Images → checked
Search → checked
Veg/Non-Veg filter → checked
Item details → checked
Cart → checked
```

Only after those checks should the change be considered complete.
