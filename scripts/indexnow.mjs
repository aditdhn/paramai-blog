#!/usr/bin/env node
// Tell IndexNow search engines (Bing, Yandex and others; not Google) which pages changed.
// Run AFTER a deploy is live:
//   npm run indexnow            pages whose sitemap lastmod is in the last 3 days
//   npm run indexnow -- --all   every page
//   add --dry-run to list the pages without sending
// The key is public by design: it only proves we control the site.
const HOST = 'paramai.blog'
const KEY = '1890ac463e9cd7ad7542448372bf3a28'
const all = process.argv.includes('--all')
const since = Date.now() - 3 * 864e5

const get = async (path) => {
  const res = await fetch(`https://${HOST}${path}`)
  if (!res.ok) throw new Error(`${path} returned ${res.status}. Is the deploy live?`)
  return res.text()
}

if ((await get(`/${KEY}.txt`)).trim() !== KEY) throw new Error('Key file on the live site does not match.')
const urlList = [...(await get('/sitemap-0.xml')).matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)]
  .filter(([, , lastmod]) => all || (lastmod && Date.parse(lastmod) >= since))
  .map(([, loc]) => loc)

console.log(urlList.join('\n') || 'No recently changed pages.')
if (urlList.length && !process.argv.includes('--dry-run')) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  })
  console.log(`IndexNow: ${res.status} ${res.statusText}, ${urlList.length} pages`)
  if (!res.ok) process.exit(1)
}
