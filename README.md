# Meridian Collective — COMP 4513 Assignment 2

Modern single-page retail experience built with Vite, React, TypeScript, React Router, Tailwind CSS, MUI, Recharts, and react-hot-toast. The project demonstrates authenticated admin tooling, data visualization, responsive merchandising views, and rich cart interactions, all powered by context-based state management and the COMP 4513 clothing dataset.

---

## Table of Contents
1. [Project Goals](#project-goals)  
2. [Feature Overview](#feature-overview)  
3. [Architecture & Key Directories](#architecture--key-directories)  
4. [Design System & UI Decisions](#design-system--ui-decisions)  
5. [State Management](#state-management)  
6. [Data & Utilities](#data--utilities)  
7. [Getting Started](#getting-started)  
8. [Available Scripts](#available-scripts)  
9. [Testing & QA Notes](#testing--qa-notes)  
10. [Accessibility Checklist](#accessibility-checklist)  
11. [Deployment Considerations](#deployment-considerations)  
12. [Credits](#credits)

---

## Project Goals
- Align every view with the instructor’s PowerPoint sketches: shared header/footer, clear layout hierarchy, responsive hero sections, dashboard, and modal experiences.
- Preserve all business logic (context providers, filtering, sorting, cart math) while dramatically improving visual polish and usability.
- Demonstrate real-world patterns: mobile-first responsive nav, context-based authentication, data-driven dashboards, and toast-based UX feedback.

---

## Feature Overview
- **Global Layout**: `AppLayout` renders the sticky header, responsive navigation pills, cart badge, About dialog trigger, and footer with GitHub link.
- **Routing**: React Router handles public pages plus a protected `/admin/sales` route guarded by `ProtectedRoute`.
- **Auth Simulation**: Hardcoded credentials (`admin@comp4513.ca` / `fashion-forward`) stored via `useLocalStorage` to unlock the admin drawer and dashboard.
- **Product Data**: Loaded from the COMP 4513 clothing dataset, enriched with computed metrics (gross margin, profit, inventory turns, monthly sales) on the fly.
- **Browse Experience**:
  - AND-filtering across gender, category, size, color.
  - Sort menu with result counts.
  - Active filter chips with clear-all option.
  - Mobile filter drawer that mirrors the desktop sidebar.
- **Landing Pages**:
  - Home hero with stat callouts and featured products.
  - Women/Men pages with hero banners, category tiles, and quick journeys linking into pre-filtered browse states.
- **Product Detail View**:
  - Two-column layout, color swatches, size/color selectors, quantity control.
  - Related products rail.
  - Admin drawer exposing metrics, area chart, and market split bar chart (authenticated users only).
- **Cart & Checkout**:
  - Grid-style cart rows with responsive table head, quantity controls, remove buttons.
  - Shipping selector, destination selector (Canada/US/International), free-shipping threshold, tax rules, and order summary with checkout-to-toast flow.
- **Dashboard**:
  - Overview stats, leaderboards, category table with caption, and pie charts by gender/category.
  - Product names link back into their PDP for quick admin analysis.
- **About Dialog**: MUI dialog describing the project, tech stack, team, and GitHub repository.

---

## Architecture & Key Directories
```
src/
├─ assets/                # Static assets (loading gif, logos)
├─ components/            # Reusable UI (hero, cards, dialogs, dashboard widgets, cart modules)
│  ├─ browse/             # Active filters, sidebar, sort menu
│  ├─ cart/               # Cart item row, summary, shipping, destination
│  └─ dashboard/          # Leaderboard, pie charts, tables
├─ context/               # Auth, Cart, Product providers
├─ data/                  # Category definitions, shipping tiers, destinations, product JSON
├─ hooks/                 # `useLocalStorage`
├─ layout/                # `AppLayout`
├─ utils/                 # Filters, image helpers, sales computations
└─ views/                 # Route-level pages (Home, Men, Women, Browse, Product, Cart, Login, Dashboard, NotFound)
```

Notable architectural decisions:
- **Context Providers** (Auth, Product, Cart) wrap `<App />` in `main.tsx` to keep access simple throughout the component tree.
- **Pure Utilities** handle filtering, sorting, metrics, and image URL selection, keeping view components lean.
- **Componentized Sections** allow reusing logic (e.g., `ProductCard` used by Home, Browse, Related Products).

---

## Design System & UI Decisions
- **Typography**: Space Grotesk (display) and Inter (body) pulled in via `index.css`.
- **Color Tokens**: Centralized under the `brand` namespace in `tailwind.config.js` (default, accent, muted, light).
- **Layout Primitives**:
  - Large rounded containers (`rounded-[2.5rem]`, `rounded-3xl`) to echo the presentation sketches.
  - Generous spacing (`py-8`, `space-y-6`, `gap-6`) to maintain hierarchy.
- **Navigation**: Full-width pill row on mobile to keep primary links visible without a hamburger interaction, as requested.
- **Feedback**:
  - Loading overlay while product data fetches.
  - Toast notifications for cart actions and checkout.
  - Disabled states and inline helper text for selectors.

---

## State Management
- **ProductContext**:
  - Fetches dataset once, enriches each product with `withMetrics`, exposes `refresh` and `getProductById`.
  - Provides `loading` state for layout overlay.
- **CartContext**:
  - Persists items, shipping selection, and destination via `useLocalStorage`.
  - Computes subtotal, shipping cost (with free-shipping threshold), GST for Canadian destinations, and total.
  - Exposes methods: `addItem`, `updateQuantity`, `removeItem`, `setShipping`, `setDestination`, `clearCart`.
- **AuthContext**:
  - Stores boolean `loggedIn` flag in local storage.
  - `login` validates hardcoded credentials, `logout` clears state, `user` object surfaces metadata for future personalization.

---

## Data & Utilities
- **Dataset**: Retrieved from Ryan Connolly’s clothing JSON via `ProductContext`. Files in `src/data` include minified and pretty versions for reference.
- **Categories**: `data/categories.ts` defines preset tile content (name, description, imagery, filter values) for Women/Men landing pages.
- **Shipping & Destinations**:
  - `data/shipping.ts` includes tier definitions and the free-shipping threshold constant.
  - `data/destinations.ts` drives the destination selector and corresponding tax rules.
- **Filtering Helpers**: `utils/filters.ts` contains functions for AND filtering, toggling filter state, computing active chips, and sort labels.
- **Sales Helpers**: `utils/sales.ts` adds derived analytics for dashboard widgets and related products.

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation
```bash
git clone https://github.com/skylarw/comp4513-a2.git
cd comp4513-a2
npm install
```

### Development
```bash
npm run dev
```
The app runs at `http://localhost:5173` with Vite’s HMR. Login credentials are displayed on the login view and documented below.

### Production Build
```bash
npm run build
npm run preview   # optional: serves the production bundle locally
```

---

## Available Scripts
| Command            | Description |
| ------------------ | ----------- |
| `npm run dev`      | Start Vite dev server with HMR. |
| `npm run build`    | Type-check via `tsc -b` then build the optimized bundle with Vite/Rollup. |
| `npm run preview`  | Serve the build output locally for smoke testing. |
| `npm run lint`     | (Optional) Hook to extend ESLint checks; not currently configured but easy to enable. |

---

## Testing & QA Notes
- **Manual Flows**:
  1. Browse: toggle filters, verify URL params sync, ensure active chips update, confirm zero-state messaging.
  2. Product detail: change size, color, quantity, add to cart, open admin drawer when authenticated.
  3. Cart: adjust quantities, switch shipping tiers, toggle destination to observe tax changes, confirm free shipping threshold and checkout toast.
  4. Auth: visit `/admin/sales` while logged out (should redirect to `/login`), log in with `admin@comp4513.ca` / `fashion-forward`, confirm dashboard access, logout returns to public routes.
  5. Dashboard: verify product links navigate to PDP, charts render without console errors.
- **Automated Tests**: Not part of the assignment scope; all logic is covered via manual validation. Future work could add component tests with React Testing Library and Vitest.
- **Build**: `npm run build` passes; Vite warns about bundle size > 500 kB due to data/visualization libs (expected for this SPA).

---

## Accessibility Checklist
- Semantic regions (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`).
- Buttons and interactive chips include visible focus styles (Tailwind defaults + custom classes).
- Color contrast tuned via brand palette (dark text on light backgrounds, white text on brand backgrounds).
- Icons include `aria-hidden` when decorative or `aria-label` when interactive.
- Breadcrumbs use `<nav aria-label="Breadcrumb">` and `<ol>` for assistive tech.
- Dialogs and drawers leverage MUI’s accessibility primitives.

---

## Deployment Considerations
- The app is static and can be deployed to any static host (Vercel, Netlify, GitHub Pages) without server-side code.
- Environment variables are not required; all data is public and fetched client-side.
- If you need to point to a self-hosted dataset, update `PRODUCT_URL` in `src/context/ProductContext.tsx`.
- For multi-user auth, replace the simulated AuthContext with a backend-backed solution (Firebase, Supabase, Auth0, etc.) and adjust `ProtectedRoute`.

---

## Credits
- **Dataset**: Ryan Connolly’s public clothing dataset.
- **Photography**: Curated Unsplash editorials and street-style imagery.
- **Developer**: Skylar W — front-end build, UX polish, and coursework delivery.
- **Tooling**: Vite, React, TypeScript, Tailwind, MUI, Recharts, react-hot-toast, lucide-react.

Feel free to adapt this repository for future COMP 4513 cohorts or as a starting point for more advanced commerce prototypes. Contributions and feedback are welcome via pull requests or GitHub issues.
