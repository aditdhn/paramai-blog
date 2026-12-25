import type { Color, PersonId } from '@/lib/people'

/** Block colour and characters for a post, picked from its tags. */
export function postLook(tags: string[]): { color: Color; people: PersonId[] } {
  if (tags.includes('parents')) return { color: 'pink', people: ['mother', 'father'] }
  if (tags.includes('assessment')) return { color: 'violet', people: ['senior'] }
  return { color: 'yellow', people: ['teen', 'junior'] }
}
