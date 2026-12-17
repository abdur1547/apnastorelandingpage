/**
 * Saves a phone screenshot of every demo store to src/assets/themes/<id>.webp.
 *
 *   yarn screenshots                                all themes, from themes.ts
 *   yarn screenshots noor glow                   only these themes
 *   yarn screenshots noor=http://localhost:4321  this URL instead of demoUrl
 *
 * Demos in public/demos/ are opened at http://localhost:4321, so run
 * "yarn build" and "yarn preview" first.
 *
 * Uses installed Google Chrome, or Playwright's own (yarn playwright install chromium).
 */
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp'; // installed with Astro
import { themes } from '../src/data/themes.ts';

const overrides = new Map(
  process.argv.slice(2).map((arg) => {
    const at = arg.indexOf('=');
    return at === -1 ? [arg, undefined] : [arg.slice(0, at), arg.slice(at + 1)];
  }),
);

for (const id of overrides.keys()) {
  if (!themes.some((theme) => theme.id === id)) {
    console.error(`Unknown theme "${id}". Known: ${themes.map((t) => t.id).join(', ')}`);
    process.exit(1);
  }
}

const jobs = themes
  .filter((theme) => overrides.size === 0 || overrides.has(theme.id))
  .map((theme) => ({ id: theme.id, url: new URL(overrides.get(theme.id) ?? theme.demoUrl, 'http://localhost:4321').href }));

const browser = await chromium
  .launch({ channel: 'chrome' })
  .catch(() => chromium.launch());

for (const { id, url } of jobs) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'reduce',
  });
  try {
    const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 45_000 });
    if (!response?.ok()) throw new Error(`HTTP ${response?.status()}`);
    await page.addStyleTag({ content: 'astro-dev-toolbar{display:none!important}' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(800);

    const file = fileURLToPath(new URL(`../src/assets/themes/${id}.webp`, import.meta.url));
    await sharp(await page.screenshot()).webp({ quality: 82 }).toFile(file);
    console.log(`ok    ${id}  ${url}`);
  } catch (error) {
    // The old screenshot stays in place, so the landing page still builds.
    console.error(`FAIL  ${id}  ${url}\n      ${error.message.split('\n')[0]}`);
    process.exitCode = 1;
  } finally {
    await page.close();
  }
}

await browser.close();
