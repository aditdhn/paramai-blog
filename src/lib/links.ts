// Every link from the blog to paramai.in is built here, so the UTM pattern
// (utm_source=blog) and the destinations stay consistent.
import { APP_URL } from '@/consts'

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
  icon: string
}

/** One best first step per reader. The tools need no account (see paramai.in/tools). */
export const PATHS: Path[] = [
  {
    who: 'Class 8–9',
    need: 'I’m still finding out what I like',
    name: 'Curiosity Explorer',
    detail: 'Rate the things you enjoy and see ideas to explore. No account needed.',
    cta: 'Explore my interests',
    path: '/tools/curiosity-explorer',
    icon: 'Compass',
  },
  {
    who: 'Class 10',
    need: 'I have to choose a stream',
    name: 'Stream Selector',
    detail: 'Rate your interest in subjects and compare Science, Commerce and Arts. No account needed.',
    cta: 'Compare streams',
    path: '/tools/stream-selector',
    icon: 'Signpost',
  },
  {
    who: 'Class 11–12',
    need: 'I need a degree and an entrance plan',
    name: 'College & Career Matcher',
    detail: 'See degrees that match your interests, with their entrance exams. No account needed.',
    cta: 'Match my degree',
    path: '/tools/college-career-matcher',
    icon: 'GraduationCap',
  },
  {
    who: 'Parents',
    need: 'I want to help my child decide',
    name: 'Guide for parents',
    detail: 'What your child does, what you will see, and a sample report to read first.',
    cta: 'Read the parent guide',
    path: '/for-parents',
    icon: 'HeartHandshake',
  },
]
