// Icon, group and closest paramai.in career pages for each sector.
// Career slugs must exist in src/data/app-careers.json (checked at build time).
import type { Color, PersonId } from '@/lib/people'
import careers from '@/data/app-careers.json'

export const GROUPS = [
  { id: 'tech', label: 'Tech & data', icon: 'CodeXml', color: 'violet', person: 'coder' },
  { id: 'health', label: 'Health & mind', icon: 'HeartPulse', color: 'pink', person: 'doctor' },
  { id: 'engineering', label: 'Engineering & making', icon: 'Rocket', color: 'orange', person: 'engineer' },
  { id: 'planet', label: 'Energy, earth & food', icon: 'Leaf', color: 'green', person: 'farmer' },
  { id: 'business', label: 'Business & money', icon: 'TrendingUp', color: 'yellow', person: 'founder' },
  { id: 'society', label: 'Creative, law & society', icon: 'Palette', color: 'sky', person: 'artist' },
] as const satisfies readonly { id: string; label: string; icon: string; color: Color; person: PersonId }[]
export type GroupId = (typeof GROUPS)[number]['id']

export interface AppCareer {
  slug: string
  name: string
  path: string
}
export const APP_CAREERS: AppCareer[] = careers.careers

const V: Record<string, [icon: string, group: GroupId, ...careerSlugs: string[]]> = {
  'ai-ml': ['Brain', 'tech', 'ai-ml-engineer'],
  'data-science': ['ChartColumn', 'tech', 'data-scientist'],
  'cloud-devops': ['Cloud', 'tech', 'software-engineer'],
  cybersecurity: ['ShieldCheck', 'tech', 'cybersecurity-analyst'],
  'software-engineering': ['CodeXml', 'tech', 'software-engineer'],
  fintech: ['CreditCard', 'business', 'financial-analyst'],
  biotech: ['Dna', 'health', 'biotech-researcher'],
  'renewable-energy': ['Sun', 'planet', 'electrical-engineer'],
  'health-tech': ['HeartPulse', 'health', 'doctor'],
  'space-tech': ['Rocket', 'engineering', 'aerospace-engineer'],
  quantum: ['Atom', 'tech'],
  'advanced-manufacturing': ['Factory', 'engineering', 'robotics-engineer'],
  agritech: ['Wheat', 'planet', 'food-technologist'],
  edtech: ['BookOpen', 'society', 'school-teacher'],
  'creative-tech-media-entertainment': ['Clapperboard', 'society', 'animator'],
  'legal-tech-compliance': ['Scale', 'society', 'lawyer'],
  'smart-cities-urban-tech': ['Building2', 'engineering', 'civil-engineer'],
  'logistics-scm-ecommerce': ['Truck', 'business', 'supply-chain-manager'],
  'mental-health-wellness': ['Smile', 'health', 'clinical-psychologist'],
  'tourism-hospitality': ['Plane', 'business'],
  'healthcare-clinical': ['Stethoscope', 'health', 'doctor'],
  'nuclear-advanced-energy': ['Zap', 'planet'],
  'defence-tech': ['Radar', 'engineering', 'defence-officer'],
  'neuroscience-cognitive': ['BrainCircuit', 'health'],
  'marine-ocean-water': ['Waves', 'planet', 'marine-biologist'],
  'hr-tech-future-of-work': ['Users', 'business', 'hr-manager'],
  'real-estate-proptech': ['House', 'business', 'architect'],
  'sports-science-tech': ['Trophy', 'health'],
  'fashion-tech-retail': ['Shirt', 'business', 'fashion-designer'],
  'psychology-behavioral-econ': ['Lightbulb', 'health', 'psychologist'],
  'international-dev-ngo': ['HandHeart', 'society', 'social-worker'],
  'hybrid-crossdisciplinary': ['Shuffle', 'tech'],
  'govtech-public-admin': ['Landmark', 'society', 'civil-servant'],
  'media-journalism': ['Newspaper', 'society', 'journalist'],
  'automotive-mobility': ['Car', 'engineering', 'mechanical-engineer'],
  'chemicals-materials-nano': ['FlaskConical', 'engineering'],
  'entrepreneurship-vc': ['Sprout', 'business', 'entrepreneur'],
  'language-culture': ['Languages', 'society', 'content-writer'],
  'south-asia-frontier': ['Globe', 'society'],
  'skilled-trades': ['Wrench', 'engineering'],
  'business-sales-management': ['TrendingUp', 'business', 'marketing-manager'],
}

export function sectorVisual(slug: string) {
  const v = V[slug]
  if (!v) throw new Error(`sectorVisuals: add an icon and group for sector "${slug}"`)
  const [icon, groupId, careerSlug] = v
  const career = careerSlug ? APP_CAREERS.find((c) => c.slug === careerSlug) : undefined
  if (careerSlug && !career) throw new Error(`sectorVisuals: "${careerSlug}" is not in app-careers.json`)
  return { icon, group: GROUPS.find((g) => g.id === groupId)!, career }
}
