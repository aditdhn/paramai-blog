// Search titles and structured data (schema.org JSON-LD) shared by all pages.
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/consts'

const BRAND = ' | ParamAI™'
const MAX_TITLE = 62 // Google cuts titles at roughly this length

export const absUrl = (path: string): string => new URL(path, SITE_URL).toString()

/** Add the brand only when it is missing and the whole title still fits in a search result. */
export const withBrand = (title: string): string =>
  !title.includes('ParamAI') && title.length + BRAND.length <= MAX_TITLE ? title + BRAND : title

/** "Cybersecurity" -> "Cybersecurity Careers in India: Roles & Entry Routes", in words people search for. */
export const sectorSeoTitle = (title: string): string => {
  const base = `${title} Careers in India`
  const long = `${base}: Roles & Entry Routes`
  return long.length <= MAX_TITLE ? long : base
}

// Same @id as the Organization on paramai.in, so both sites describe one entity.
export const ORG_ID = 'https://paramai.in/#organization'
export const SITE_ID = `${SITE_URL}/#website`

const organization = {
  '@type': 'EducationalOrganization',
  '@id': ORG_ID,
  name: 'ParamAI™',
  legalName: 'Param Innovations Private Limited',
  url: 'https://paramai.in',
  logo: { '@type': 'ImageObject', url: 'https://paramai.in/android-chrome-512x512.png', width: 512, height: 512 },
}

const website = {
  '@type': 'WebSite',
  '@id': SITE_ID,
  name: SITE_TITLE,
  url: `${SITE_URL}/`,
  description: SITE_DESCRIPTION,
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID },
}

/** One linked graph per page: publisher, site, then the page's own nodes. */
export const graph = (nodes: object[]) => ({
  '@context': 'https://schema.org',
  '@graph': [organization, website, ...nodes],
})

export const breadcrumbs = (items: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'] as [string, string], ...items].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absUrl(path),
  })),
})

/** A hub page that lists other pages. */
export const collectionPage = (name: string, description: string, path: string, items: { name: string; path: string }[]) => ({
  '@type': 'CollectionPage',
  '@id': absUrl(path),
  url: absUrl(path),
  name,
  description,
  inLanguage: 'en-IN',
  isPartOf: { '@id': SITE_ID },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: items.length,
    itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: absUrl(x.path) })),
  },
})
