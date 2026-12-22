# Suprabhath Digital Menu — Project and Interview Guide

## 1. Explain the project simply

This is a mobile-first restaurant digital menu. A customer opens the menu on a phone, browses categories and dishes, searches/filter items, reads item details and uses the local cart/selection experience. The current product is deliberately a static frontend: its menu and restaurant settings are bundled into the application and it does not need a database for the documented customer-side interactions.

Interview introduction:

> “I built a responsive digital menu for a multi-cuisine restaurant using React, TypeScript and Vite. Menu records and restaurant settings are kept in separate data/configuration modules. React components render categories and dishes, while client-side state supports search, filters, item details and the local cart preview. GitHub Actions runs linting and a production build, and Cloudflare Pages serves the generated static bundle.”

## 2. Technology stack

| Technology | Responsibility |
| --- | --- |
| React | UI composition and interactive components |
| TypeScript | Typed menu/configuration data and compile-time checks |
| Vite | Local development and production bundling |
| Tailwind CSS tooling | Styling/build pipeline |
| lucide-react | UI icons |
| Oxlint | Static code quality checks |
| GitHub Actions | Dependency install, security audit, lint and build checks |
| Cloudflare Pages | Static site hosting and global asset delivery |

The current repository is not a database-backed order management system. Future APIs or D1 tables should only be added for features that genuinely require server-side state.

## 3. Customer workflow

1. A customer scans the QR code or opens the menu link.
2. Cloudflare Pages serves the static production bundle.
3. The React app loads restaurant configuration and menu records.
4. The customer browses categories, searches by dish name, applies Veg/Non-Veg filters and opens item details.
5. The customer adds items to the local selection/cart preview.
6. The browser displays the selected items and local totals according to the current UI behavior.
7. No server order is created and no online payment is processed in this version.

## 4. Source structure

- `src/data/menu.ts`: canonical categories, dish records, prices, variants, food type and availability.
- `src/config/restaurant.ts`: restaurant identity, contact details, signature items and related configuration.
- `src/components/`: reusable page and menu UI elements.
- `src/context/`: shared React state where the application needs it.
- `src/assets/`: imported source images and illustrations.
- `public/`: static assets such as icons, manifest and headers.
- `docs/`: beginner, menu-content, system structure, architecture and deployment documentation.
- `.github/workflows/ci.yml`: lint/build checks.
- `vite.config.ts`, TypeScript configs and `package.json`: build/runtime configuration.

A useful maintenance rule is to edit the canonical menu data for content changes and edit UI components only for behavior/layout changes.

## 5. Local development and deployment

```bash
npm ci
npm run dev
npm run lint
npm run build
```

The production deployment configuration documented in the README uses Cloudflare Pages with the `dist` output directory and `main` branch. Confirm the account's actual Pages connection in the dashboard; repository settings alone cannot prove the live site is connected.

## 6. Interview questions

**Why keep the menu in a data file?**  
It separates business content from rendering logic, so dish and price changes do not require rewriting components.

**Why TypeScript?**  
Typed records make it easier to keep a consistent structure for categories, menu entries, variants and configuration values.

**Why no database?**  
The current product is a static menu. Search, filters and a local selection can run in the browser. A database becomes necessary for real admin editing, cross-device persistence, order submission or customer feedback storage.

**What is Cloudflare Pages doing?**  
It hosts the built static files. The Vite build compiles the source into the `dist` output directory, and Pages serves those files to the visitor.

**What does CI verify?**  
The repository documents installation, npm audit, Oxlint and production-build checks. These do not verify every device layout, owner-approved price, live account setting or business process.

## 7. Future improvements to propose

- Add automated tests for menu data shape, filters, item selection and total calculations.
- Add a server-side API only when live management or order persistence is required.
- Add owner authentication and audit logs before creating an admin editor.
- Keep dynamic customer feedback/reviews behind a server-side API rather than embedding private keys in the browser.
- Measure mobile performance and test keyboard/screen-reader access on real devices.

## 8. Honest limitations

The cart is a local customer-side experience. There is no integrated checkout, payment processing, server-side order submission or owner live editing in the described release. Cloudflare Pages hosting does not automatically supply a backend database or order-management workflow. The live account-level deployment connection must be checked in Cloudflare separately.
