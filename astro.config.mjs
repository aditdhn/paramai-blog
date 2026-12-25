import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import { readFileSync, readdirSync } from 'node:fs'

// lastmod from frontmatter: updatedDate, else pubDate.
const lastmod = new Map()
const unfinished = new Set() // draft sector pages: built but noindex, so kept out of the sitemap
for (const [dir, base, key] of [
  ['src/content/posts', '/posts/', null],
  ['src/content/sectors', '/sectors/', 'sectorSlug'],
]) {
  for (const file of readdirSync(dir).filter((f) => /\.mdx?$/.test(f))) {
    const fm = (readFileSync(dir + '/' + file, 'utf8').replace(/\r\n/g, '\n').split('\n---')[0]) ?? ''
    const upd = (fm.match(/^updatedDate:\s*(\S+)/m) ?? fm.match(/^pubDate:\s*(\S+)/m))?.[1]
    const slug = key ? fm.match(new RegExp('^' + key + ':\\s*"?([^"\\n]+)"?', 'm'))?.[1] : file.replace(/\.mdx?$/, '')
    if (key && slug && /^draft:\s*true/m.test(fm)) unfinished.add('https://paramai.blog' + base + slug + '/')
    if (!upd) continue
    if (slug) lastmod.set('https://paramai.blog' + base + slug + '/', new Date(upd).toISOString())
  }
}

// Hub pages change when any page they list changes.
const newest = (prefix) => [...lastmod].filter(([u]) => u.startsWith(prefix) && !unfinished.has(u)).map(([, d]) => d).sort().at(-1)
for (const path of ['/posts/', '/sectors/', '/']) lastmod.set('https://paramai.blog' + path, newest('https://paramai.blog' + path))

// https://astro.build/config
export default defineConfig({
  site: 'https://paramai.blog',
  // trailingSlash: 'always' makes Astro generate canonical URLs with trailing
  // slashes (e.g. /sectors/technology/) matching Vercel's trailingSlash:true
  // redirect behaviour. Without this, Astro emits /sectors/technology as the
  // canonical while Vercel 308-redirects that URL to /sectors/technology/,
  // causing Google Search Console to flag every page as "Page with redirect"
  // and "Alternative page with proper canonical tag".
  trailingSlash: 'always',
  // Keep a single space between inline elements (Astro 7's default strips it).
  compressHTML: true,
  // Without a target, the CSS minifier drops prefixes that older phones need.
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] } },
  integrations: [mdx(), sitemap({
      filter: (page) => !unfinished.has(page),
      serialize(item) {
        const lm = lastmod.get(item.url)
        if (lm) item.lastmod = lm
        return item
      },
    })],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
})
