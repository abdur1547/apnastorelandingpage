import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/themes/*.webp', { eager: true });

export function themeImage(id: string): ImageMetadata {
  const file = files[`../assets/themes/${id}.webp`];
  if (!file) throw new Error(`src/assets/themes/${id}.webp is missing. Run: yarn screenshots ${id}`);
  return file.default;
}
