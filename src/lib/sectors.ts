import type { CollectionEntry } from 'astro:content'

/** Unfinished sector: a draft, or a page that still has TODO placeholders. */
export const isStub = (s: CollectionEntry<'sectors'>): boolean =>
  s.data.draft || (s.body ?? '').includes('> **TODO:**')

export const sectorNumber = (s: CollectionEntry<'sectors'>): number => Number(s.data.sectorId.slice(1))
