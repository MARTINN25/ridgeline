
# Ridgeline Coffee

A demo coffee shop where you pick a taste first and the coffee second. Built as a portfolio piece: nothing is charged and nothing ships.

## What is inside

- **Home**: a full-screen poster per taste that turns by itself, fresh coffees, an inline quiz, a subscription calendar, scroll-driven reviews and brew guides.
- **Shop**: sixteen coffees and six tools, with filters synced to the URL.
- **Product page**: size, grind and subscription options, a flavour wheel, recipes and reviews.
- **Quiz**: four questions, three matching coffees with a match percentage.
- **Cart and checkout**: cart drawer, promo code `RIDGE10`, three-step checkout with validation, order tracking screen.
- **Account**: demo sign-in (any email and password), orders, subscriptions, addresses, wishlist.
- **Brew guides**: step timers and a water ratio calculator.

Cart, orders and account are kept in the browser's `localStorage`.

## Stack

Next.js 15 (App Router, static export), React 19, TypeScript, Tailwind CSS v4, Motion, lucide-react.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000/ridgeline/

## Build

```bash
npx next build
```

The static site lands in `out/`. It is set up for GitHub Pages under the `/ridgeline` path (`basePath` in `next.config.ts`, workflow in `.github/workflows/pages.yml`). To host it at a domain root, remove `basePath`.

## Where things live

- `lib/products.ts`: tastes, coffees, tools, guides, reviews, prices.
- `components/home/`: home page sections.
- `components/quiz.tsx`, `components/guide.tsx`, `components/cart.tsx`, `components/store.tsx`: quiz, guide timer, cart parts, state.
- `components/poster.tsx`: the coloured header used on inner pages.
- `public/img/`: bag, ingredient, tool and quiz photos (generated for this project).
