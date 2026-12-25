# Maachabat Bilal — معشبة بلال

A responsive, Arabic RTL e-commerce demo for a Moroccan natural-products store, built with Next.js App Router. It includes a customer-facing storefront and a local admin panel for managing products, categories, orders, and store settings.

> **Demo notice:** This is a frontend-only presentation. There is no backend, database, real authentication, payment processing, or real order fulfillment. All products, orders, customers, ratings, and testimonials are demonstration data.

## Features

### Storefront
- Arabic RTL layout with Tajawal typography and MAD (`د.م.`) pricing.
- Homepage with hero, categories, featured products, promo banner, bestsellers, and clearly labeled demo testimonials.
- Shop with search, category and stock filters, sorting, and URL-synced query parameters.
- Product detail pages with image gallery, ingredients, usage notes, quantity selector, add to cart, and related items.
- Cart with quantity updates, removal, delivery fee calculation, and totals.
- Guest checkout with validation and **cash on delivery (COD) only**, ending in a demo confirmation screen.
- Demo auth pages (login, register, forgot password) plus informational pages (about, contact, delivery, returns, privacy, terms).

### Admin Panel
- Dashboard with summary stats, 7-day sales chart, order-status distribution, recent orders, and popular products.
- Products CRUD: add, edit, delete, toggle availability, and choose from local image presets or a custom image path.
- Categories CRUD with product counts and image selection.
- Orders: filter/search, update status, and inspect order details.
- Customers: read-only demo directory.
- Settings: edit brand identity, announcement bar, delivery fee, COD label, and reset all local demo data.

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15.5 (App Router), React 19 |
| Language | JavaScript (ES Modules, no TypeScript) |
| Styling | Custom CSS with design tokens (`src/styles/`) |
| Icons | `lucide-react` |
| Font | Tajawal via `next/font/google` |
| State | React Context + `localStorage` |
| Currency / Payment | MAD (`د.م.`), Cash on Delivery |

## Getting Started

Requirements: Node.js 18.18+ and npm.

```bash
npm install
npm run dev
```

Open **http://localhost:3000** for the storefront and **http://localhost:3000/admin** for the admin panel.

### Other Scripts

```bash
npm run lint    # ESLint via next lint
npm run build   # Production build
npm run start   # Serve the production build
```

> **Environment note:** The npm scripts set `NEXT_TEST_WASM=1` and `@next/swc-wasm-nodejs` is included because the native Linux SWC binary can crash with `SIGBUS` on some machines. This keeps `dev`, `build`, and `start` working without extra flags.

## Routes

| Storefront | Admin |
| --- | --- |
| `/` Home | `/admin` Dashboard |
| `/shop` Catalog | `/admin/products` Products |
| `/product/[slug]` Details | `/admin/categories` Categories |
| `/cart` Cart | `/admin/orders` Orders |
| `/checkout` COD checkout | `/admin/customers` Customers |
| `/login`, `/register`, `/forgot-password` | `/admin/settings` Settings |
| `/about`, `/contact`, `/delivery`, `/returns`, `/privacy`, `/terms` | |

## Project Structure

```text
src/
├── app/
│   ├── (store)/          # Customer-facing routes
│   ├── admin/            # Admin routes
│   ├── globals.css
│   └── layout.js         # Root layout: RTL, Tajawal, StoreProvider
├── components/
│   ├── admin/            # AdminShell, ProductFormModal
│   ├── auth/             # AuthForm
│   ├── common/           # Logo, ProductCard, SectionHeading, ToastHost
│   ├── home/             # Homepage sections
│   ├── info/             # InfoPage
│   ├── layout/           # AnnouncementBar, Header, Footer
│   ├── product/          # ProductDetailClient
│   └── shop/             # ShopClient
├── context/StoreContext.js
├── data/                 # config + mock catalog, orders, customers, content
├── lib/format.js
├── services/             # cart, product, order, auth helpers
└── styles/               # tokens, layout, components, pages CSS
public/images/            # 33 locally stored JPEG assets
```

## Data & Persistence

Initial mock data lives in `src/data/`:

- `products.js` — 20 products
- `categories.js` — 4 categories
- `orders.js` — 12 mock orders
- `customers.js` — 6 demo customers
- `testimonials.js` — 3 fictional demo reviews
- `content.js` — informational page content
- `config.js` — brand, currency, delivery, payment methods, contact, order statuses

Client changes are persisted in `localStorage` under `mb_*` keys (`mb_cart_v1`, `mb_products_v1`, `mb_categories_v1`, `mb_orders_v1`, `mb_brand_v1`, `mb_settings_v1`, `mb_last_order_v1`). To restore the original demo state, use **Admin → Settings → إعادة ضبط البيانات المحلية** or clear those keys in browser dev tools.

## Customization

- **Brand name, tagline, contact info, currency, delivery fee, and payment methods:** edit `src/data/config.js`, or change brand/delivery settings from `/admin/settings` (saved locally in the browser).
- **Catalog and orders:** edit `src/data/products.js`, `categories.js`, and `orders.js`, or manage them through `/admin`.
- **Images:** replace files in `public/images/` while keeping filenames, or add new files and reference them by `/images/<filename>`.
- **Legal/contact placeholders:** fields marked `[...]` in `src/data/config.js` and `src/data/content.js` should be confirmed with the store owner before publishing.

## Important Limitations

- No server-side API, database, admin authentication, or real payment gateway.
- Checkout orders are saved only in the current browser's `localStorage`.
- Ratings, reviews, customer records, delivery fees, and order statuses are illustrative only.
- Product descriptions make no medical or therapeutic claims.
