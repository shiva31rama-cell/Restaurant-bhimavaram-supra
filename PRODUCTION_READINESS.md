# Production Readiness — Suprabhath Digital Menu

## Frozen snapshot

- Frozen branch: `production-freeze-2026-09-07`
- Snapshot base commit: `97f07a63087f19338c5825ecc3369bfd8561d1e7`
- Purpose: preserve the current working production candidate before further changes.

## Repository / code audit completed

- [x] React/Vite production build script exists.
- [x] CI installs from `package-lock.json` with `npm ci`.
- [x] CI runs `npm audit --audit-level=high`.
- [x] CI runs lint.
- [x] CI runs the production build.
- [x] Runtime error boundary exists.
- [x] Menu image fallback handling exists.
- [x] Cart data is browser-local and is validated when restored.
- [x] Cart quantity is bounded to 99.
- [x] Menu data is bundled/local rather than fetched from an external API.
- [x] No application `fetch()` calls were found in repository code search.
- [x] Cloudflare `_headers` contains security headers and long-lived immutable caching for `/assets/*`.
- [x] HTML and logo routes are configured for revalidation to reduce stale-branding risk.
- [x] External restaurant links are explicit configuration values rather than runtime API dependencies.

## Performance checks still requiring a real browser/device

These cannot be truthfully marked complete from GitHub alone:

- [ ] Mobile Network-panel measurement of first load.
- [ ] Total transferred bytes and request count measurement.
- [ ] Image-by-image transfer-size measurement.
- [ ] Mobile slow-network test.
- [ ] 100/500/1,000-user load test.
- [ ] Direct QR URL test on a physical phone.
- [ ] Multi-tab test.
- [ ] Cache-hit / cache-miss verification in Cloudflare analytics.
- [ ] Production deployment smoke test after the next Cloudflare deployment.

## Release rule

Do not treat the website as fully production-verified until the browser/device checks above are completed. The frozen branch is the rollback/reference point; future optimizations should be made on a new branch and validated by CI before merging to `main`.

## Cloudflare architecture note

The menu is designed as a static frontend. Static asset requests should remain static and should not be routed through unnecessary Worker application logic. Cloudflare's current documentation states that static asset requests are free and unlimited; Worker invocations remain subject to the applicable Worker request limits.
