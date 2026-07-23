# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project overview

**Fusion Fillings** is a marketing + ordering website for a home-kitchen dumpling ("momos") business in Karachi, Pakistan (`fusionfillings.com`). It's a Next.js App Router site with **no backend/database** — the cart and checkout form send an order email via EmailJS, and payment is manual bank transfer confirmed by the business over phone/WhatsApp. Deployed on Vercel from the `master` branch (auto-deploy on push).

## Commands

```
npm run dev     # start dev server
npm run build   # production build
npm run start   # run production build
npm run lint    # next lint
```

There is **no test suite** in this repo (no Jest/Vitest/Playwright, no `*.test.*` files) and no committed ESLint config file.

## Tech stack

- **Next.js 15** (App Router, `src/app`), **React 19**, plain **JavaScript/JSX** (no TypeScript — see `jsconfig.json`, not `tsconfig.json`)
- **Tailwind CSS v4** via `@tailwindcss/postcss` — no `tailwind.config.js`; theme tokens/fonts are defined inline in `src/app/globals.css` under `@theme inline`
- `@emailjs/browser` — sends the order email from checkout
- `react-toastify` — success/failure toasts (mounted in `layout.js`)
- `swiper` — testimonials carousel (`globalComponents/Slider.jsx`)
- `react-icons` — icon sets (Tabler/FontAwesome/Material)
- Path alias: `@/*` → `./src/*` (set in `jsconfig.json`)

Note: `react-swiper` and `react-toast` are also listed as dependencies but appear unused (swiper + react-toastify are what's actually used).

## Directory structure

```
src/
  app/                  Next.js routes: "/" (page.js), "/menu", "/checkout"
                         + root layout.js (SEO metadata, JSON-LD, providers)
  Components/           page-scoped components, grouped by page
    Home/                About, AboutCTA, Banner, Gallery, MenuOverview, Testimonials
    Menu/                Banner, ItemCard, List
    Checkout/            Main.jsx (the order form)
  globalComponents/     shared UI used on every page: Navbar, Footer, Cart,
                         CartItem, Modal (region picker), Button, Slider
  context/
    CartContext.js       global cart state + delivery-region/fee rules
public/assets/          product photos, logo, icons
```

Directory casing is inconsistent on purpose-by-history, not a typo to "fix": `Components/` (capital C) vs `globalComponents/` (camelCase) vs `app/` (lowercase Next.js convention). Match whichever directory you're editing in.

## Architecture

- `src/app/layout.js` wraps every route in `CartProvider` and always renders the `Cart` drawer, `Navbar`, `Footer`, and `FirstVisitModal` — so cart/nav/footer are present globally, not per-page.
- **`src/context/CartContext.js`** (`"use client"`) is the single global state container:
  - Cart items are keyed by `name` (not an id) — `addToCart`/`updateQuantity`/`removeFromCart` all match on item name, so two products must not share a name.
  - Delivery regions live here as two hardcoded arrays, `lateOrderLoc` (~13 nearer Karachi neighborhoods) and `earlyOrderLoc` (~20 farther ones), each `{ locName, charges }` in PKR. `checkOrder()` sets `canOrder`/`deliveryFee` by matching `location` against these lists. **Orders are accepted 24/7 for any listed region** — an earlier time-of-day cutoff (8 PM / 4 PM) was removed; `canOrder` is now only `false` when the selected location isn't in either list.
- **Checkout** (`src/Components/Checkout/Main.jsx`): custom regex validation (name, Pakistani phone `03XX-XXXXXXX`, email), builds an order summary, calls `emailjs.sendForm(...)` using `NEXT_PUBLIC_EMAILJS_*` env vars, shows a toast, resets the form. "Place Order" is disabled unless `canOrder` is true (i.e. a deliverable region is selected).
- **First-visit gating**: `FirstVisitModal.jsx` shows the region-picker `Modal` once per browser via `localStorage.hasVisited`; `Modal.jsx` persists the chosen region to `localStorage.selectedRegion`. `CartContext`'s own `location` state is *not* rehydrated from localStorage on reload.

## Known data-duplication footguns

There is no single source of truth for menu items or delivery regions — edits must be made in more than one place:

- **Menu/product data** is a hardcoded JS array, duplicated between `Components/Menu/List.jsx` (full catalog: steamed, fried, box, dip sauce) and `Components/Home/MenuOverview.jsx` (a steamed+fried subset that uses a `rating` field instead of `discountPerc`/`portion`).
- **Delivery region/fee lists** are duplicated between `context/CartContext.js` (source used for `canOrder`/`deliveryFee`) and `globalComponents/Modal.jsx` (the region dropdown) — keep both in sync when adding/removing/re-pricing a region.
- **Discount UI** (`calcDiscount()` in `ItemCard.jsx` / `MenuOverview.jsx`) is fully wired but currently disabled (`discountPerc: 0`). Git history shows discounts and delivery rates get toggled by hand-editing these values directly rather than via a CMS/admin panel — expect this pattern to continue.

## Environment variables

Not committed (`.env*` is gitignored). Required for checkout email to work:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
```

Set these in `.env.local` for dev and in the Vercel project dashboard for prod.

## Conventions

- Functional components, default export, PascalCase `.jsx` filenames; `"use client"` at the top of any component using hooks/browser APIs.
- Tailwind utility classes inline in JSX; only a couple of custom CSS rules in `globals.css` (scrollbar, `.custom-strike-red`).
- Theme: dark background, gold/amber primary accent (`--color-primary: #eea92a`), display font `font-jaini` (Jaini Purva), accent font `font-damion` (Damion), body font `font-inter`.
- Imports: `@/...` alias for anything under `src/`; relative paths for `public/` assets (outside `src/`).
- `ItemCard.jsx` has a block of commented-out alternate "quantity stepper" UI — dead code, not active behavior.
