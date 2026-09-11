# Suprabhath Digital Menu — Cloudflare Notes

## Current role of Cloudflare

Cloudflare Pages is the production deployment and delivery layer for this static React/Vite menu.

The current flow is:

```text
GitHub main
   ↓
Cloudflare Pages Git integration
   ↓
Cloudflare build
   ↓
npm run build
   ↓
dist/
   ↓
Cloudflare edge delivery
   ↓
Customer browser
```

Cloudflare is **not currently storing the restaurant menu in a database**. The menu and restaurant configuration are bundled into the frontend build.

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

These settings match the current Vite project and the repository CI environment.

## Current Cloudflare capability check

Cloudflare's current Pages documentation still supports GitHub/GitLab Git integration, automatic deployments, preview deployments and GitHub deployment status checks.

The repository's `public/_headers` approach is also current: Cloudflare Pages supports a plain `_headers` file in the static asset directory and applies the rules to matching static responses.

The important account-level limitation is that repository files cannot prove that the Cloudflare GitHub App is actually connected to this specific Pages project. That must be verified from the Cloudflare dashboard.

## What Cloudflare handles

For this project Cloudflare primarily handles:

- Production builds from the connected Git repository
- Static asset delivery
- HTTPS/TLS delivery
- Edge caching and global distribution
- Deployment history
- Preview deployments
- Rollback/deployment management

The amount of runtime work is small because the public menu is static.

## What Cloudflare does NOT currently handle

The current site does not use Cloudflare as a live menu database or application server for normal browsing.

Search, filtering, category navigation, item details and the current cart experience happen in the customer browser.

There is no database request for every menu click.

## Cloudflare data in the current architecture

The Pages deployment contains built website assets such as:

```text
HTML
JavaScript
CSS
restaurant logos
category images
other public assets
```

It does not currently contain a live database table for:

```text
menu_items
prices
reviews
ratings
restaurant_admin_users
```

Those dynamic records are future architecture, not the current public menu implementation.

## Current burden and cost model

Cloudflare currently states that **static asset requests on Pages are free and unlimited** on both Free and paid plans.

Therefore, normal customer traffic to this static menu does not create a per-request Pages Functions charge.

The practical things to control are:

1. Image sizes
2. Number of deployed files
3. Deployment/build frequency
4. Future Worker/Pages Function requests
5. Future database reads/writes

Current Pages limits include up to 20,000 files on the Free plan and a 25 MiB maximum individual asset size.

For this restaurant-menu architecture, optimizing images is more important than worrying about normal static menu visits.

## If we add reviews or an admin panel

Use a small dynamic layer instead of turning the whole site into a backend application:

```text
Customer/admin browser
        ↓
Cloudflare Worker / Pages Function
        ↓
Cloudflare D1
        ↓
restaurant_id + dynamic records
```

Cloudflare currently treats Pages Functions as Workers for billing. The Workers Free plan currently includes 100,000 requests per day, and D1 Free currently includes 5 million rows read/day, 100,000 rows written/day, and 5 GB total storage.

These limits are account/plan-level limits, so for a multi-restaurant backend we should monitor the shared usage rather than assuming every restaurant receives an independent 100,000-request pool.

## Caching

The repository contains:

```text
public/_headers
```

These headers are included in the Pages output and provide the project's security/caching rules.

Current rules include:

- Security headers for the site
- No long cache for `index.html`
- Long immutable cache for `/assets/*`
- Revalidation for the restaurant logo files

This is appropriate for a Vite static build where hashed assets can be cached aggressively while the HTML entry point is revalidated.

## Verifying the Git connection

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

Confirm:

```text
Production branch: main
Automatic production deployments: enabled
Root directory: /
Build command: npm run build
Output directory: dist
```

Cloudflare's current Git integration supports preview deployments for branches/PRs, so preview deployment behavior can also be checked there.

## Build watch paths

Cloudflare Pages triggers builds for repository changes by default. For a future multi-project monorepo, build watch paths can be used to avoid unnecessary builds for unrelated files.

For the current single-restaurant repository, there is no need to introduce complicated watch rules yet.

## Troubleshooting a failed deployment

First check the deployment build log. Then compare the Cloudflare settings with the expected values above.

Local validation:

```bash
npm ci
npm audit --audit-level=high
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

Normal production flow should remain:

```text
GitHub main → Cloudflare Pages automatic deployment
```

Do not switch the project casually to Direct Upload. Cloudflare's current Git integration documentation states that a Git-integrated Pages project cannot later be switched to Direct Upload.

## Future feedback/reviews

If customer feedback or reviews are added, do not turn the entire menu into a server-rendered application unnecessarily.

Use:

```text
Static menu on Pages
        +
Cloudflare Worker/API
        +
Cloudflare D1
```

Dynamic records should include a stable `restaurant_id` so the same backend can support multiple restaurants safely.

## Multi-restaurant scaling

Using the same Cloudflare account/project strategy for multiple restaurants does not mean the menu data automatically becomes one shared database. Each static deployment consists of its own built assets.

For a larger product, choose deliberately between:

1. Separate Pages projects per restaurant
2. A monorepo with multiple deployments
3. A shared application that resolves restaurant configuration by domain/path/QR URL

For the long-term SaaS model, keep restaurant-specific configuration/data separate from reusable UI and use `restaurant_id` for shared dynamic records.

## Final status

```text
Static menu architecture:        READY
GitHub source control:            READY
GitHub CI:                        PASSING
Cloudflare Pages settings:        DOCUMENTED/CORRECT
Cloudflare _headers:              PRESENT
Cloudflare live Git connection:   NEEDS DASHBOARD VERIFICATION
Cloudflare database:              NOT USED YET
Admin backend:                    FUTURE
Reviews/ratings backend:         FUTURE
```
