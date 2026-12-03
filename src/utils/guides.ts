import type { CollectionEntry } from 'astro:content';
import photoManifestRaw from '../data/photo-manifest.json';

export interface OptimizedPhoto {
  original: string;
  width: number;
  height: number;
  defaultWebp: string;
  webpSrcset: string;
}

const photoManifest = photoManifestRaw as Record<string, OptimizedPhoto>;

export function getGuideSlug(guide: CollectionEntry<'guides'>): string {
  const parts = guide.id.split('/');
  return parts[parts.length - 1].replace(/\.md$/, '');
}

export function getGuideUrl(guide: CollectionEntry<'guides'>): string {
  return `/${guide.data.device}/${getGuideSlug(guide)}/`;
}

export function resolvePhoto(photoPath: string): OptimizedPhoto | null {
  const normalized = photoPath.startsWith('/') ? photoPath : `/${photoPath}`;
  if (photoManifest[normalized]) {
    return photoManifest[normalized];
  }
  const withoutPrefix = normalized.replace(/^\/photos\//, '');
  const stem = withoutPrefix.replace(/\.[^.]+$/, '');
  if (photoManifest[stem]) {
    return photoManifest[stem];
  }
  return null;
}

export function sortGuides(guides: CollectionEntry<'guides'>[]): CollectionEntry<'guides'>[] {
  return [...guides].sort((a, b) => {
    if (a.data.order !== b.data.order) {
      return a.data.order - b.data.order;
    }
    return a.data.title.localeCompare(b.data.title, 'ru');
  });
}
