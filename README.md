# ApnaStore landing page

A static Astro site: one page, no server, no cookies and no tracking.

## Run it

Needs Node 22.23.4 or newer.

```sh
yarn install
yarn dev           # http://localhost:4321
yarn build         # writes the site to dist/
yarn preview       # shows the built site
yarn check:types   # finds type errors
```

## Before you go live

- [ ] `src/data/site.ts`: your real `whatsappNumber` (digits only, like `923001234567`) and `email`. No WhatsApp button works until this is done.
- [ ] `src/data/site.ts`: check `url`. It is used for Google and for link previews.
- [ ] Copy the six demo stores into `public/demos/<id>/`. See [docs/DEMOS.md](docs/DEMOS.md).
- [ ] Put real product photos in the demo stores, then run `yarn screenshots`. The current pictures show random placeholder photos.

## Where to edit

| What | File |
| --- | --- |
| WhatsApp number, email, Instagram, hours | `src/data/site.ts` |
| Intro offer spots left | `introSpotsLeft` in `src/data/site.ts`. `0` removes the top bar and the intro price |
| Mentions of orders being saved in the Google Sheet | `ordersInSheet` in `src/data/site.ts`. `false` hides them all, `true` brings them back |
| Package prices, features, delivery days, comparison table | `src/data/packages.ts` |
| Add-on and Care Plan prices, domain cost | `src/data/addons.ts` |
| Designs and demo addresses | `src/data/themes.ts` |
| Questions and answers | `src/data/faq.ts` |
| The 6 steps and the guarantee | `src/data/process.ts` |
| Every other heading and text | `src/data/content.ts` |
| Brand colours and fonts | `@theme` in `src/styles/global.css` |

A price is written once. The cards, table, calculator, FAQ and Google data all read it from there.

Demo stores and their screenshots: [docs/DEMOS.md](docs/DEMOS.md).
Changed the logo? `yarn brand` makes the favicons and the sharing image again.

## Deploy on Cloudflare Pages

Connect the Git repository in Cloudflare and use these settings:

| Setting | Value |
| --- | --- |
| Build command | `yarn build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION` = `22.23.4` |
| Environment variable | `YARN_VERSION` = `1.22.22` |

Every push to `main` publishes the site.
