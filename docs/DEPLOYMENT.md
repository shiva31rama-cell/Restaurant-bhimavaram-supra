# Suprabhath Digital Menu — Deployment Runbook

## Normal production flow

```text
Edit / review change
      ↓
Git branch or production change
      ↓
GitHub
      ↓
GitHub Actions CI
      ↓
main
      ↓
Cloudflare Pages
      ↓
Production website
```

## Before pushing a production change

Run from the repository root:

```bash
git status
npm ci
npm run lint
npm run build
npm audit --audit-level=high
git diff --check
```

Review the exact patch:

```bash
git diff
```

## Cloudflare Pages production settings

```text
Repository: shiva31rama-cell/Restaurant-bhimavaram-supra
Production branch: main
Root directory: /
Build command: npm run build
Output directory: dist
Node.js: 22 recommended
```

## After pushing

1. Confirm GitHub Actions completes successfully.
2. Open Cloudflare Pages and inspect the new deployment.
3. Confirm the deployment uses the expected commit.
4. Open the live website on mobile.
5. Check the changed menu/UI behavior.
6. Check important images and links.

## If deployment fails

Run locally:

```bash
npm ci
npm run lint
npm run build
```

If local build fails, fix the source first.

If local build passes, inspect the Cloudflare build log and verify the Pages settings, Git integration and environment configuration.

## Rollback / emergency recovery

If a recent production commit caused the problem, identify the last known-good commit:

```bash
git log --oneline --decorate -20
```

For shared production history, prefer a revert rather than rewriting history:

```bash
git revert <commit-sha>
npm run lint
npm run build
git push origin main
```

Then confirm the new Cloudflare deployment.

Do not force-push `main` or delete the Cloudflare project as a first response to an outage.

## Manual Pages deployment

Only use this when intentionally bypassing the normal Git-connected deployment:

```bash
npm ci
npm run build
npx wrangler pages deploy dist --project-name <CLOUDFLARE_PROJECT_NAME>
```

The preferred production path remains GitHub `main` → Cloudflare Pages automatic deployment.

## Repository cleanliness

Before committing, check:

```bash
git status
git diff --check
git diff
```

Do not commit:

- `.env` secrets
- API tokens
- Cloudflare tokens
- private keys
- generated `node_modules/`
- unnecessary large files

## Multi-restaurant deployment

When additional restaurants are introduced, keep restaurant-specific menu/configuration/assets separate from reusable UI and deployment logic. Decide explicitly whether each restaurant gets its own Pages project or whether a shared/monorepo architecture is appropriate.

For dynamic shared features such as reviews, use a server-side data layer with a stable `restaurant_id` instead of storing mutable customer data in static frontend files.
