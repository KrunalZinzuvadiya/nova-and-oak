# Nova & Oak: premium e-commerce demo

> *Crafted for the way you live.*

A complete storefront for a fictional lifestyle brand selling fashion, footwear, accessories and home décor. It also includes a customer account area and an admin dashboard. The project is a client-facing demo built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

It needs no API keys, database or paid services. Data is mocked, and state is saved in the visitor's browser.

![Home](public/screenshots/home.jpg)

| Product page | Checkout |
| --- | --- |
| ![Product](public/screenshots/product.jpg) | ![Checkout](public/screenshots/checkout.jpg) |
| **Shop with filters** | **Admin (dark mode)** |
| ![Shop](public/screenshots/shop.jpg) | ![Admin](public/screenshots/admin-dark.jpg) |

![Mobile](public/screenshots/mobile.jpg)

---

## Features

### Storefront
- **Home**:
  - full-bleed hero with a parallax "featured" card and line-by-line headline reveal
  - promise marquee
  - scroll-scrubbed manifesto
  - bento category grid
  - draggable new-arrivals rail
  - "how we make" story
  - shoppable lookbook with hotspots (a list on mobile)
  - live countdown deal
  - testimonials, marked as sample content
  - Instagram-style gallery
  - newsletter with an animated success state
  - rich footer
- **Shop** (`/shop`):
  - Filters for category, price range slider, size (clothing and footwear grouped), colour, rating, in stock and on sale.
  - Sorting, grid/list toggle, removable filter chips and a live result count.
  - **Every filter is synced to the URL**, so a filtered view can be shared or bookmarked.
  - "Load more" pagination with skeletons.
  - Quick view modal; quick add with a **fly-to-cart** animation.
  - Bottom-sheet filters on mobile.
- **Product page** (`/product/[slug]`):
  - Gallery with hover zoom, thumbnails, a full-screen lightbox and swipe on touch.
  - Colour and size variants with stock state, and a quantity stepper.
  - Sticky add-to-bag bar; wishlist; share via Web Share API, with a copy-link fallback.
  - Accordions and a size guide.
  - Reviews with rating breakdown bars.
  - Complete the look, You may also like and Recently viewed rails.
  - PIN-code delivery estimate.
- **Cart**:
  - drawer and full page
  - quantity changes, with undo after removing an item
  - coupon **`SAVE10`**
  - free-shipping progress bar
  - GST/tax line
- **Checkout**:
  - Four steps: Contact, Shipping, Payment, Review.
  - Validated with react-hook-form and zod.
  - Card, UPI and Cash on Delivery options, clearly marked **"Demo mode – no real payment is processed"**.
  - "Fill demo details" helper.
  - Animated success page with an order number.
- **Wishlist**, and a **⌘K / Ctrl+K / `/` search palette** that keeps recent searches.
- **Account** (mocked): sign in or sign up (any email works), order history, an order tracking timeline and address management.
- Branded **404** page, route-level loading skeletons and designed empty states throughout.

### Admin (`/admin`)
- KPI cards with sparklines and month-over-month deltas.
- Revenue area chart with a 3M/6M/12M range, an orders-per-month chart, top products and sales by category.
- Orders table with status badges.
- Products table with search, category filter, sorting, pagination, and an add/edit form validated with zod. Edits are saved in the browser.
- Sidebar layout and a dark mode toggle.

### Design and motion
- Editorial serif (Fraunces) paired with a clean sans (Manrope).
- Warm off-white and charcoal palette with one terracotta accent, all defined as tokens.
- Light and dark themes; the theme follows the OS setting by default.
- Micro-interactions:
  - hover image swap
  - magnetic buttons
  - page transitions
  - scroll-driven reveals
  - fly-to-cart
  - wishlist heart pop
  - Lenis smooth scrolling
- Mobile-native patterns: bottom tab bar with a bag badge, swipeable galleries, bottom sheets.
- Every animation respects `prefers-reduced-motion`.

### Quality
- TypeScript strict mode (`noUncheckedIndexedAccess`), with zero ESLint warnings.
- Accessibility:
  - semantic landmarks and a skip link
  - full keyboard support
  - Radix primitives for dialogs, sheets, accordions and sliders, with focus trapping and ARIA
  - visible focus rings
- SEO:
  - per-page metadata and Open Graph
  - generated OG image
  - JSON-LD for `Organization`, `Product` and `BreadcrumbList`
  - `sitemap.xml` and `robots.txt`
- Performance:
  - 77 statically pre-rendered routes
  - `next/image` everywhere
  - CSS scroll-driven animations instead of JavaScript for reveals
  - overlays (search, cart, quick view, mobile menu) are code-split and load on first open
- One currency formatter, `formatPrice`: **₹ INR** by default, switchable to **$ USD** or € EUR in one line.

---

## Running locally

Requires **Node.js 20.9 or newer**.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint (flat config)
npm run typecheck  # tsc --noEmit
```

### Things to try in a demo
1. Quick-add a product from `/shop` and watch it fly into the bag.
2. Open the bag, remove an item, then press **Undo** in the toast.
3. Apply coupon **`SAVE10`**.
4. At checkout, click **Fill demo details** and place an order. It then appears under **Account → Orders**, with a tracking timeline.
5. Press **⌘K** (or **Ctrl+K**) anywhere to search.
6. Filter the shop, then copy the URL into a new tab: the filters come with it.
7. Visit `/admin` and edit a product.
8. Toggle dark mode.

---

## Rebranding

Almost everything brand-specific lives in **one file: `src/config/brand.ts`**.

| What | Where |
| --- | --- |
| Name, wordmark, tagline, description, contact details, social links | `brand.ts` |
| Colour palette (light and dark), accent | `brand.ts → colors` (injected as CSS variables at runtime) |
| Currency | `brand.ts → currency` (switch to `currencies.USD` or `currencies.EUR`) |
| Free-shipping threshold, shipping fee, tax rate, return window, coupons, deal length | `brand.ts → commerce` |
| Marquee promises | `brand.ts → promises` |
| Fonts | `src/lib/fonts.ts` (any `next/font/google` pair) |
| Logo / favicon | `src/components/layout/logo.tsx`, `src/app/icon.svg`, `src/app/favicon.ico` |
| Products and categories | `src/data/products.ts`, `src/data/categories.ts` |
| Home page copy, testimonials, lookbook hotspots | `src/data/content.ts` |
| Image library (Unsplash photo IDs) | `src/data/images.ts` |

Set `NEXT_PUBLIC_SITE_URL` to your production domain. Canonical URLs, Open Graph and the sitemap then use it.

---

## Deploying to Vercel

Vercel needs no configuration:

1. Push the project to a GitHub, GitLab or Bitbucket repository.
2. Go to **vercel.com → Add New → Project**, then import the repository. Vercel detects Next.js automatically.
3. Optional: add the environment variable `NEXT_PUBLIC_SITE_URL=https://your-domain.com`.
4. Click **Deploy**.

Or use the CLI:

```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```

Images come from `images.unsplash.com`, which is already allowed in `next.config.ts`.

---

## Project structure

```
src/
├─ app/
│  ├─ (store)/           # storefront routes: home, shop, product, cart, checkout, wishlist, account
│  ├─ admin/             # dashboard, orders, products
│  ├─ layout.tsx         # fonts, metadata, theme, providers
│  ├─ sitemap.ts · robots.ts · opengraph-image.tsx · not-found.tsx
├─ components/
│  ├─ ui/                # design-system primitives (button, dialog, sheet, accordion, slider…)
│  ├─ layout/            # header, footer, bottom nav, cart drawer, search palette, providers
│  ├─ home/ shop/ checkout/ account/ admin/   # feature components
├─ config/brand.ts       # ← rebrand here
├─ data/                 # mock catalogue, content, orders, reviews (deterministic)
├─ lib/                  # catalog queries & filters, currency formatting, hooks, utils, types
└─ store/                # Zustand stores (cart, wishlist, recently viewed, account, admin, UI), persisted
```

## Tech stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Radix UI · Framer Motion · Lenis · Zustand · react-hook-form + zod · Recharts · cmdk · vaul · sonner · next-themes · lucide-react.

---

### Disclaimer
Nova & Oak is a fictional brand. Products, reviews, testimonials, orders and dashboard figures are sample data. No payments are processed, and no personal data leaves the browser. Product photography is from [Unsplash](https://unsplash.com) under the Unsplash License.
