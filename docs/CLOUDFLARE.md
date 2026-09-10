# Suprabhath Digital Menu — Cloudflare Notes

## Current role of Cloudflare

Cloudflare Pages is the production deployment and delivery layer for this static React/Vite menu.

The current flow is:

```text
GitHub main
   ↓
Cloudflare Pages build
   ↓
npm run build
   ↓
dist/
   ↓
Cloudflare edge delivery
   ↓
Customer browser
```

Cloudflare is not currently storing the restaurant menu in a database. The menu and restaurant configuration are bundled into the frontend build.

## Expected Pages settings

Use these values for the current repository:

| Setting | Value |
|---|---|
| Git provider | GitHub |
| Repository | `shiva31rama-cell/Restaurant-bhimavaram-supra` |
| Production branch | `main` |
| Root directory | `/` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js | 22 recommended |

No Functions or environment variables are required for the current static menu unless a future feature introduces them.

## What Cloudflare handles

For this project Cloudflare primarily handles:

- Production builds from the connected Git repository
- Static asset delivery
- HTTPS/TLS delivery
- Edge caching and global distribution
- Deployment history and rollback options

The amount of work depends mainly on customer traffic, requests, bandwidth, asset sizes and deployment activity.

## What Cloudflare does NOT currently handle

The current site does not use Cloudflare as a live menu database or application server for normal browsing.

Search, filtering, category navigation, item details and the current cart experience happen in the customer browser.

## Caching

The repository contains:

```text
public/_headers
```

These headers are included in the Pages output and provide the project's security/caching rules. Keep them under review when changing deployment behavior.

## Verifying the Git connection

Account-level Git integration cannot be proven from repository files alone.

In the Cloudflare dashboard, verify:

```text
Workers & Pages
→ Suprabhath project
→ Settings
→ Builds
→ Git Repository
```

Confirm that the connected repository is:

```text
shiva31rama-cell/Restaurant-bhimavaram-supra
```

and that automatic deployments are enabled for `main`.

## Troubleshooting a failed deployment

First check the deployment build log. Then compare the Cloudflare settings with the expected values above.

Local validation:

```bash
npm ci
npm run lint
npm run build
```

If the local production build fails, fix that before investigating Cloudflare.

If local build passes but Cloudflare fails, check:

1. Cloudflare build command
2. Output directory
3. Node.js version
4. Git connection
5. Environment variables, if any
6. Latest GitHub commit
7. Cloudflare deployment/build log
8. Cloudflare service status

## Wrangler emergency commands

Check Wrangler:

```bash
npx wrangler --version
```

List Pages deployments:

```bash
npx wrangler pages deployment list --project-name <CLOUDFLARE_PROJECT_NAME>
```

Local Pages-style test:

```bash
npm run build
npx wrangler pages dev dist
```

Manual deployment should only be used deliberately:

```bash
npm ci
npm run build
npx wrangler pages deploy dist --project-name <CLOUDFLARE_PROJECT_NAME>
```

Normal production flow should remain GitHub `main` → Cloudflare Pages automatic deployment.

## Future feedback/reviews

If customer feedback or reviews are added, do not turn the entire menu into a server-rendered application unnecessarily.

A lightweight future design can be:

```text
Static menu on Pages
        +
Cloudflare Worker API
        +
Cloudflare D1
```

Dynamic records should include a stable `restaurant_id` so the same backend can support multiple restaurants safely.

## Multi-restaurant scaling

Using the same Cloudflare account/project strategy for multiple restaurants does not mean the menu data automatically becomes one shared database. Each static deployment still consists of its built assets.

For a larger product, choose deliberately between separate Pages projects, a monorepo with multiple deployments, or a shared application architecture. Keep restaurant-specific configuration/data separate from reusable UI.
