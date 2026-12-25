// Full text of every published guide and post, as Markdown, for AI assistants.
import { getCollection } from 'astro:content'
import { mdxToMarkdown } from '@/lib/plainText'
import { isStub, sectorNumber } from '@/lib/sectors'
import { absUrl } from '@/lib/seo'

interface Data { title: string; description: string; pubDate: Date; updatedDate?: Date; takeaways: string[] }

const section = (data: Data, path: string, body: string) =>
  [
    `## ${data.title}`,
    '',
    `Source: ${absUrl(path)}`,
    `Updated: ${(data.updatedDate ?? data.pubDate).toISOString().slice(0, 10)}`,
    '',
    data.description,
    '',
    ...(data.takeaways.length ? ['Key points:', '', ...data.takeaways.map((t) => `- ${t}`), ''] : []),
    mdxToMarkdown(body),
    '',
  ].join('\n')

export async function GET() {
  const sectors = (await getCollection('sectors')).filter((s) => !isStub(s)).sort((a, b) => sectorNumber(a) - sectorNumber(b))
  const posts = await getCollection('posts', ({ data }) => !data.draft)
  const out = [
    '# ParamAI Blog: full text\n',
    `> Career guides for students in India, from ParamAI (https://paramai.in). Short index: ${absUrl('/llms.txt')}\n`,
    ...sectors.map((s) => section(s.data, `/sectors/${s.data.sectorSlug}/`, s.body ?? '')),
    ...posts.map((p) => section(p.data, `/posts/${p.id}/`, p.body ?? '')),
  ]
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
