// Turns a guide's MDX into plain Markdown for /llms-full.txt. Component text
// (cards, route stops, pay figures) lives in props, so it is unpacked here.
import { ALL_INDIA_MEDIAN_RS, DATA_PERIOD, FIELDS, formatRs } from '@/lib/careerStats'
import { SITE_URL } from '@/consts'

const attr = (tag: string, name: string): string => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? ''

const payText = (fieldId: string): string => {
  const f = FIELDS.find((x) => x.id === fieldId)
  if (!f) throw new Error(`plainText: unknown pay field "${fieldId}"`)
  return `Closest field in our pay data: ${f.name}. Median ${formatRs(f.medianRs)} a month for regular salaried workers, against ${formatRs(ALL_INDIA_MEDIAN_RS)} for all salaried workers in India (${DATA_PERIOD}). The field is wider than any one job, so this is context, not a promise of pay.`
}

export function mdxToMarkdown(body: string): string {
  const text = body
    .replace(/\r\n/g, '\n')
    .replace(/^import .*$/gm, '')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/<VisualCard\s[^>]*>/g, (t) => `\n### ${attr(t, 'title')}\n\n${attr(t, 'short')}\n`)
    .replace(/<Stop\s[^>]*>/g, (t) => {
      const steps = [...(t.match(/steps=\{\[([\s\S]*?)\]\}/)?.[1] ?? '').matchAll(/'((?:[^'\\]|\\.)*)'|"([^"]*)"/g)]
      return `\n### ${attr(t, 'who')}\n\n${steps.map((m) => `- ${(m[1] ?? m[2]).replace(/\\'/g, "'")}`).join('\n')}\n`
    })
    .replace(/<DataSnapshot\s[^>]*>/g, (t) => payText(attr(t, 'fieldId')))
    .replace(/<a href=\{appLink\('([^']+)'[^}]*\)\}>([^<]*)<\/a>/g, '[$2](https://paramai.in$1)')
    .replace(/<\/?[A-Z][^>]*>/g, '')
    .replace(/\]\(\//g, `](${SITE_URL}/`)
    .replace(/^(#{2,5}) /gm, '#$1 ') // the guide's own title is a level-2 heading
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  // Fail the build rather than publish raw component code.
  const leftover = text.match(/<\/?[A-Z]\w*|appLink\(/)
  if (leftover) throw new Error(`plainText: unhandled component "${leftover[0]}"`)
  return text
}
