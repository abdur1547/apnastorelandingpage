/**
 * Favicons and the social sharing image, from the SVG sources.
 *   yarn brand
 * Run it again after changing public/brand/logo-a-bag.svg or scripts/og.svg.
 * (Text in og.svg is converted to outlines, so no font has to be installed.)
 */
import { fileURLToPath } from 'node:url';
import sharp from 'sharp'; // installed with Astro

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const logo = () => sharp(at('public/brand/logo-a-bag.svg'), { density: 144 }).resize(1080);

// Browser tabs are tiny: cut the empty border so the bag stays readable.
const tight = await logo().extract({ left: 190, top: 180, width: 700, height: 700 }).png().toBuffer();
await sharp(tight).resize(32).png().toFile(at('public/favicon-32.png'));

for (const [file, size] of [
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
]) {
  await logo().resize(size).png().toFile(at(`public/${file}`));
}

await sharp(at('scripts/og.svg')).resize(1200, 630).png({ palette: true }).toFile(at('public/og.png'));
console.log('Brand images written to public/');
