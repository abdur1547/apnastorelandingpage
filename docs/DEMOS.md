# Demo stores

Every design has a live demo: a separate Astro site, built on its own. The landing page only links to it, through `demoUrl` in `src/data/themes.ts`. There are two ways to host a demo, and you can mix them.

## Option 1 (recommended): one Cloudflare Pages project per demo

1. Deploy the demo as its own Cloudflare Pages project, for example `apnastore-noor`.
2. Optional: add a custom domain such as `noor.demo.getapnastore.com`.
3. Put the address in `themes.ts`:

   ```ts
   demoUrl: 'https://noor.demo.getapnastore.com',
   ```

A demo can be updated without touching the landing page.

`*.pages.dev` names are shared by everyone on Cloudflare. `glow-demo.pages.dev`, for example, is already in use. Copy the address that Cloudflare gives you; don't guess it.

## Option 2: inside this project

The demo is served by the landing page itself, at `/demos/<id>/`.

1. In the **demo's** `astro.config.mjs`, set the base path, then build it:

   ```js
   export default defineConfig({
     base: '/demos/noor/',
   });
   ```

   Without this, the demo looks for its CSS, JS and images at the wrong address and breaks. Links that are written by hand in the demo (`href="/cart/"`) need the base path too.
2. Copy the contents of the demo's `dist/` into `public/demos/noor/` here.
3. Put the path in `themes.ts`, with the slash at the end:

   ```ts
   demoUrl: '/demos/noor/',
   ```

Repeat the build and copy whenever the demo changes.

## Screenshots on the cards

```sh
yarn screenshots                                # every demoUrl in themes.ts
yarn screenshots noor glow                      # only these
yarn screenshots noor=http://localhost:4321     # another address, e.g. a local demo
```

The script opens each demo at phone size (390 x 844) and saves `src/assets/themes/<id>.webp`. The Noor picture is also the one on the phone at the top of the page. If a demo can't be opened, its old picture stays.

It uses the Google Chrome on your computer. Without Chrome, run `yarn playwright install chromium` once.

For option 2, start the landing page with `yarn build && yarn preview` and pass the local address: `yarn screenshots noor=http://localhost:4321/demos/noor/`.
