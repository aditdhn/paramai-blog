// Search index, fetched by SiteSearch.astro when the search box first opens.
import { getCollection } from 'astro:content'
import { appLink, PATHS } from '@/lib/links'
import { APP_CAREERS, sectorVisual } from '@/lib/sectorVisuals'
import { isStub } from '@/lib/sectors'

/** t title, d description, k extra keywords, u url, c type label, x opens paramai.in */
interface Item { t: string; d: string; k: string; u: string; c: string; x?: 1 }

export async function GET() {
  const items: Item[] = []
  for (const p of PATHS)
    items.push({
      t: p.name, d: p.detail, u: appLink(p.path, 'search', p.path.split('/').pop()), x: 1,
      k: `${p.who} ${p.need} stream subject after 10th 12th pcm pcb`, c: p.who === 'Parents' ? 'For parents' : 'Free tool',
    })
  items.push({ t: 'Sample reports', d: 'Read a full example report before you start.', k: 'pdf parents result report example', u: appLink('/samples', 'search', 'samples'), c: 'For parents', x: 1 })
  for (const s of await getCollection('sectors')) {
    const v = sectorVisual(s.data.sectorSlug)
    if (isStub(s)) continue
    items.push({ t: s.data.title, d: s.data.heroTagline, k: [...s.data.tags, v.group.label, v.career?.name].join(' '), u: `/sectors/${s.data.sectorSlug}/`, c: 'Sector guide' })
  }
  for (const p of await getCollection('posts', ({ data }) => !data.draft))
    items.push({ t: p.data.title, d: p.data.description, k: p.data.tags.join(' '), u: `/posts/${p.id}/`, c: 'Post' })
  items.push({ t: 'The numbers behind the careers', d: 'Median monthly pay by career field, from India’s labour survey.', k: 'salary pay data income ias ips army professor', u: '/data/', c: 'Data' })
  for (const s of await getCollection('sectors')) {
    if (!isStub(s)) continue
    items.push({ t: s.data.title, d: s.data.heroTagline, k: sectorVisual(s.data.sectorSlug).group.label, u: `/sectors/?q=${encodeURIComponent(s.data.title)}`, c: 'Sector' })
  }
  for (const c of APP_CAREERS)
    items.push({ t: c.name, d: 'Career page on paramai.in', k: `${c.path.split('/')[2]} career salary`, u: appLink(c.path, 'search', c.slug), c: 'Career', x: 1 })
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } })
}
