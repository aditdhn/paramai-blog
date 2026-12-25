// Short map of the site for AI assistants (https://llmstxt.org).
import { getCollection } from 'astro:content'
import { absUrl } from '@/lib/seo'
import { ALL_INDIA_MEDIAN_RS, DATA_PERIOD, FIELDS, formatRs } from '@/lib/careerStats'
import { isStub, sectorNumber } from '@/lib/sectors'
import { GROUPS, sectorVisual } from '@/lib/sectorVisuals'

export async function GET() {
  const sectors = (await getCollection('sectors')).filter((s) => !isStub(s)).sort((a, b) => sectorNumber(a) - sectorNumber(b))
  const posts = await getCollection('posts', ({ data }) => !data.draft)
  const line = (title: string, path: string, text: string) => `- [${title}](${absUrl(path)}): ${text}`
  const top = [...FIELDS].sort((a, b) => b.medianRs - a.medianRs).slice(0, 5)

  const out = [
    '# ParamAI Blog',
    '',
    `> Free career guides for students in India and their parents: ${sectors.length} career sectors, with what the work is like, who it suits, entry routes, entrance exams and official sources. Published by ParamAI (https://paramai.in), an Indian career-guidance platform.`,
    '',
    `Full text of every guide in one file: ${absUrl('/llms-full.txt')}`,
    '',
    'Pay figures are medians for wide career fields from the national labour survey. They are not salaries for single jobs. Entrance and admission rules change each year, so check the official source linked in each guide.',
    '',
    ...GROUPS.flatMap((g) => [
      `## Career guides: ${g.label}`,
      '',
      ...sectors
        .filter((s) => sectorVisual(s.data.sectorSlug).group.id === g.id)
        .map((s) => line(s.data.title, `/sectors/${s.data.sectorSlug}/`, s.data.description)),
      '',
    ]),
    '## Pay data',
    '',
    line('What careers pay in India', '/data/', `median monthly pay by career field. Source: ${DATA_PERIOD}.`),
    ...top.map((f) => `- ${f.name}: ${formatRs(f.medianRs)} a month (median, regular salaried workers)`),
    `- All salaried workers in India: ${formatRs(ALL_INDIA_MEDIAN_RS)} a month`,
    '',
    '## Articles',
    '',
    ...posts.map((p) => line(p.data.title, `/posts/${p.id}/`, p.data.description)),
    '',
    '## Optional',
    '',
    line('All sectors', '/sectors/', 'index of every guide'),
    line('Community', '/community/', 'how the comments and community work'),
    '- [Free career assessment](https://paramai.in): the assessment these guides accompany',
    '- [About ParamAI, for AI assistants](https://paramai.in/llms.txt): the main site’s own summary',
    '',
  ]
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
