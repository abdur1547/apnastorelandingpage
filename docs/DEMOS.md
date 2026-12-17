# Demo stores

The "View live demo" button opens `/demo/<id>/`: a page with the ApnaStore bar on top ("Back to designs", "Get this store") and the demo store below it. These pages are made from the list in `src/data/themes.ts`. A design without a demo shows "This demo is coming soon".

## Add or update a demo

1. Build the store in the store project as usual. No `base` setting is needed.
2. Empty `public/demos/<id>/` (keep `.gitkeep`), then copy **the contents** of the store's `dist/` into it. The main page must end up at `public/demos/noor/index.html`, not `public/demos/noor/dist/index.html`.
3. Run `yarn build` and `yarn preview`, then open `http://localhost:4321/demo/noor/`. The build prints the demos it found: `Demo stores: noor`. With `yarn dev`, reload the page after copying.

| Design | Folder | Page |
| --- | --- | --- |
| Noor | `public/demos/noor/` | `/demo/noor/` |
| Zewar | `public/demos/zewar/` | `/demo/zewar/` |
| Glow | `public/demos/glow/` | `/demo/glow/` |
| Drop | `public/demos/drop/` | `/demo/drop/` |
| Bazaar | `public/demos/bazaar/` | `/demo/bazaar/` |
| Haath | `public/demos/haath/` | `/demo/haath/` |

A store expects to be at the root of a domain (`/cart/`, `/_astro/...`). `integrations/demos.mjs` changes those addresses to `/demos/<id>/...` by itself, in the built site and in `yarn dev`. The files you copied are not changed.

## Before you build a demo

Everything in the build becomes public, in the Git repository and on the website.

- **Never build a demo with `PUBLIC_GMAIL_CLIENT_SECRET` or `PUBLIC_GMAIL_REFRESH_TOKEN` set.** Anyone could read them and send email from that account.
- `PUBLIC_PRODUCTS_CSV_URL` is required. Use a published Google Sheet, or put `products.csv` next to the demo's `index.html` and build with `PUBLIC_PRODUCTS_CSV_URL=/products.csv`.
- Use product photos that you may publish, not the ones from `yarn dev:images`.
- Visitors can fill in the checkout. Use a test address for the orders.

## A demo on its own domain

A demo can also be its own Cloudflare Pages project. Put the full address in `themes.ts`, and the same page shows it:

```ts
demoUrl: 'https://noor.demo.getapnastore.com',
```

Copy the address that Cloudflare gives you; don't guess a `*.pages.dev` name. Those are shared by everyone, and `glow-demo.pages.dev`, for example, is already in use.

## Screenshots on the cards

```sh
yarn screenshots                                # every demoUrl in themes.ts
yarn screenshots noor glow                      # only these
yarn screenshots noor=http://localhost:4321     # another address, e.g. a local demo
```

The script opens each demo at phone size (390 x 844) and saves `src/assets/themes/<id>.webp`. The Noor picture is also the one on the phone at the top of the page. If a demo can't be opened, its old picture stays.

It uses the Google Chrome on your computer. Without Chrome, run `yarn playwright install chromium` once.

The demos in `public/demos/` are opened at `http://localhost:4321`, so run `yarn build` and `yarn preview` first.
