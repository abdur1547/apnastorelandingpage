// @ts-check
/**
 * Demo stores in public/demos/<id>/.
 *
 * A store is built for the root of a domain, so its files ask for "/_astro/..."
 * and link to "/cart/". Here it lives in /demos/<id>/ instead. This integration
 * corrects those addresses, so a normal build can be copied in as it is.
 *
 * The files in public/ are never changed: "yarn build" corrects the copies in
 * dist/, and "yarn dev" corrects them while serving. Builds that already have
 * the right `base` are left alone.
 */
import { existsSync } from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TEXT_FILE = /\.(html|js|mjs|css|csv|json|webmanifest|xml)$/i;

/** @param {string} text */
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * @param {string} text Content of the file
 * @param {string} file File name, for its type
 * @param {string} base For example "/demos/noor/"
 * @param {string[]} entries Files and folders at the top of the demo
 */
export function fixPaths(text, file, base, entries) {
  if (!TEXT_FILE.test(file) || entries.length === 0) return text;
  const isScript = /\.m?js$/i.test(file);
  // What can stand before an address. Scripts: only quotes, so code stays untouched.
  const before = isScript ? '["\'`]' : '^|["\'`(=,;|\\s]';
  const names = entries.map(escapeRegExp).join('|');

  return (
    text
      // "/cart/..." -> "/demos/noor/cart/..."
      .replace(new RegExp(`(${before})/(?=(?:${names})(?![\\w.-]))`, 'gm'), `$1${base}`)
      // Links to the home page: href="/"
      .replace(/((?:href|action|assign\(|replace\()\s*[=:]?\s*["'`])\/(?=["'`?#])/g, `$1${base}`)
      // How Vite loads extra scripts: return"/"+name
      .replace(/(return\s*["'`])\/(?=["'`]\s*\+)/g, `$1${base}`)
  );
}

/** @param {string} folder */
async function topEntries(folder) {
  return (await fs.readdir(folder)).filter((name) => !name.startsWith('.') && name !== 'index.html');
}

/** @returns {import('astro').AstroIntegration} */
export default function demos() {
  /** @type {string} */
  let publicDemos;

  return {
    name: 'demos',
    hooks: {
      'astro:config:done'({ config }) {
        publicDemos = fileURLToPath(new URL('demos/', config.publicDir));
      },

      'astro:server:setup'({ server }) {
        server.middlewares.use(async (request, response, next) => {
          const pathname = decodeURIComponent((request.url ?? '').split('?')[0]);
          const match = pathname.match(/^\/demos\/([\w-]+)\/(.*)$/);
          if (!match) return next();
          const [, id, rest] = match;
          const root = path.join(publicDemos, id);
          let file = path.join(root, rest);
          if (file !== root && !file.startsWith(root + path.sep)) return next();
          if (rest === '' || rest.endsWith('/')) file = path.join(file, 'index.html');
          if (!TEXT_FILE.test(file) || !existsSync(file)) return next();

          const types = { html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', csv: 'text/csv' };
          const extension = path.extname(file).slice(1).toLowerCase();
          const type = /** @type {Record<string, string>} */ (types)[extension] ?? 'text/plain';
          const text = await fs.readFile(file, 'utf8');
          response.setHeader('Content-Type', `${type}; charset=utf-8`);
          response.end(fixPaths(text, file, `/demos/${id}/`, await topEntries(root)));
        });
      },

      async 'astro:build:done'({ dir, logger }) {
        const root = fileURLToPath(new URL('demos/', dir));
        if (!existsSync(root)) return;
        const ready = [];
        for (const demo of await fs.readdir(root, { withFileTypes: true })) {
          const folder = path.join(root, demo.name);
          if (!demo.isDirectory() || !existsSync(path.join(folder, 'index.html'))) continue;
          const entries = await topEntries(folder);
          for (const name of await fs.readdir(folder, { recursive: true })) {
            const file = path.join(folder, name);
            if (!TEXT_FILE.test(file)) continue;
            const text = await fs.readFile(file, 'utf8');
            const fixed = fixPaths(text, file, `/demos/${demo.name}/`, entries);
            if (fixed !== text) await fs.writeFile(file, fixed);
          }
          ready.push(demo.name);
        }
        logger.info(`Demo stores: ${ready.join(', ') || 'none uploaded yet'}`);
      },
    },
  };
}
