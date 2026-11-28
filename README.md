# Christ Cakes

A small-batch bakery site rebuilt with SolidJS 2. The original 2021 page was two static HTML files; this version is a typed Vite application with a real catalog, cart, and order flow.

## Stack

- Solid 2.0
- Solid Router 2
- Vite 8
- TypeScript

## Run it

```bash
pnpm install
pnpm dev
```

The app runs at `http://localhost:3004`.

## Build

```bash
pnpm build
pnpm preview
```

The build is a static `dist/` folder. `vercel.json` includes the SPA fallback so direct visits to `/menu`, `/about`, and `/order` work on a static host.

## What is real

- Catalog, filters, cart, quantity controls, and `localStorage` persistence.
- Checkout validation and a confirmation state.
- Accessible focus states, reduced-motion support, and a responsive layout.

The order endpoint is a local demo promise. It does not take payment, save an order, or send email. Swap `placeOrder` in `src/lib/cart.ts` for a real API before using this for a bakery.

## Learn series

The rebuild is documented step by step at [Vantol Bennett — SolidJS in Practice](https://vantolbennett.com/learn/solidjs-christ-cakes).

## The original

The 2021 static page is preserved in this repository's git history. The earlier commit is [9bd754f](https://github.com/titan-65/bug-free-octo-meme/commit/9bd754fceedd7b2ed0277821f04afb2e563f0c4e).
