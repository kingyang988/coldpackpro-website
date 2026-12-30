// Run against a local server or a deployment, e.g. node scripts/check-seo.js https://www.coldpackpro.com
const assert = require('node:assert/strict');
const fs = require('node:fs');
const origin = new URL(process.argv[2] || 'http://127.0.0.1:3000').origin;
async function get(path, status) {
  const result = await fetch(origin + path, { redirect: 'manual' });
  assert.equal(result.status, status, path + ' returned ' + result.status);
  return result;
}
async function main() {
  const sitemap = await (await get('/sitemap.xml', 200)).text();
  assert.equal(sitemap.trim(), fs.readFileSync('sitemap.xml', 'utf8').trim(), 'Unexpected sitemap');
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const path = new URL(url).pathname;
    const res = await get(path, 200);
    assert(!/noindex/i.test(res.headers.get('x-robots-tag') || ''), path);
    const html = await res.text();
    assert(html.includes('rel="canonical" href="' + url + '"'), path);
    assert(!/<meta[^>]+name="robots"[^>]+noindex/i.test(html), path);
    const oldPaths = path === '/' ? ['/index.html'] : [path + '.html', path + '/'];
    for (const old of oldPaths) {
      const redirect = await get(old + '?ref=test', 308);
      assert.equal(new URL(redirect.headers.get('location'), origin).href, origin + path + '?ref=test');
    }
    console.log('OK', path);
  }
  const missing = 'seo-check-' + Date.now();
  for (const path of ['/' + missing, '/blog/' + missing, '/search', '/index-backup']) {
    await get(path, 404);
  }
  for (const rule of require('../vercel.json').routes.filter(route => route.src?.startsWith('^/download/'))) {
    const source = rule.src.slice(1, -1).replaceAll('\\.', '.');
    const response = await get(source, 200);
    const bytes = Buffer.from(await response.arrayBuffer());
    assert(bytes.equals(fs.readFileSync('.' + rule.dest)), source);
  }
  console.log('Missing pages and all downloads OK');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
