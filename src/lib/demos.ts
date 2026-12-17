import { existsSync } from 'node:fs';
import path from 'node:path';
import type { StoreTheme } from '../data/themes';

/** The page with the ApnaStore bar on top */
export const demoPage = (theme: StoreTheme) => `/demo/${theme.id}/`;

/** false while the folder in public/demos/ has no build yet. Runs at build time only. */
export function demoReady({ demoUrl }: StoreTheme): boolean {
  if (!demoUrl.startsWith('/')) return true;
  return existsSync(path.join(process.cwd(), 'public', demoUrl, 'index.html'));
}
