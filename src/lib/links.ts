// Every link from the blog to paramai.in is built here, so the UTM pattern
// (utm_source=blog) and the destinations stay consistent.
import { APP_URL } from '@/consts'
import type { Color, PersonId } from '@/lib/people'

export const appLink = (path: string, medium: string, campaign?: string): string => {
  const q = new URLSearchParams({ utm_source: 'blog', utm_medium: medium })
  if (campaign) q.set('utm_campaign', campaign)
  return `${APP_URL}${path}?${q}`
}

/**
 * Where "start the free assessment" goes. New visitors must land on /signup, as
 * on paramai.in's own buttons: /assessment sends a signed-out visitor to a
 * "Welcome back, you got signed out" login page.
 */
export const START_PATH = '/signup'
export const startLink = (medium: string, campaign?: string) => appLink(START_PATH, medium, campaign)

export interface Path {
  who: string
  need: string
  name: string
  detail: string
  cta: string
  path: string
  color: Color
  person: PersonId
}

/** One best first step per reader. The tools need no account (see paramai.in/tools). */
export const PATHS: Path[] = [
  {
    who: 'Class 8–9',
    need: 'What do I like?',
    name: 'Curiosity Explorer',
    detail: 'Rate what you enjoy, see ideas.',
    cta: 'Explore my interests',
    path: '/tools/curiosity-explorer',
    color: 'sky',
    person: 'junior',
  },
  {
    who: 'Class 10',
    need: 'Which stream?',
    name: 'Stream Selector',
    detail: 'Compare Science, Commerce and Arts.',
    cta: 'Compare streams',
    path: '/tools/stream-selector',
    color: 'yellow',
    person: 'teen',
  },
  {
    who: 'Class 11–12',
    need: 'Which degree?',
    name: 'College & Career Matcher',
    detail: 'See matching degrees and their entrance exams.',
    cta: 'Match my degree',
    path: '/tools/college-career-matcher',
    color: 'violet',
    person: 'senior',
  },
  {
    who: 'Parents',
    need: 'How can I help?',
    name: 'Guide for parents',
    detail: 'What your child does and what you will see.',
    cta: 'Read the parent guide',
    path: '/for-parents',
    color: 'pink',
    person: 'mother',
  },
]
