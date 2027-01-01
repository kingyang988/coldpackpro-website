// Publish public files only. The repository also contains local tools and lead data.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const origin = 'https://www.coldpackpro.com';
const pages = [
  'index.html', 'custom-ice-packs.html', 'catalog.html', 'request-quote.html', 'blog.html',
  'privacy-policy.html', 'terms-of-service.html',
  ...fs.readdirSync('blog').filter(name => name.endsWith('.html')).map(name => 'blog/' + name)
];
assert(!["catalog.html", "js/cooler-catalog.js"].some(file => fs.readFileSync(file, "utf8").includes("/?inquiry=1")), "Use fragment links for catalog inquiries");
const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(urls.length, pages.length, 'Check sitemap page count');
for (const file of pages) {
  const url = origin + '/' + (file === 'index.html' ? '' : file.slice(0, -5));
  const html = fs.readFileSync(file, 'utf8');
  assert(urls.includes(url), 'Missing sitemap entry for ' + url);
  assert.deepEqual([...html.matchAll(/<link rel="canonical" href="([^"]+)"/gi)].map(m => m[1]), [url], file);
  assert.equal(html.match(/<h1\b/gi)?.length, 1, file);
  assert.doesNotMatch(html, /<a\b[^>]*href="(?:\/|https?:\/\/(?:www\.)?coldpackpro\.com)[^"]*(?:\.html|[?&]lang=en)/i, file);
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    JSON.parse(match[1]);
  }
}
const output = path.resolve('dist');
fs.rmSync(output, { recursive: true, force: true });
for (const file of [...pages, '404.html', 'robots.txt', 'sitemap.xml', 'logo.svg',
  'tailwind.css', 'assets', 'images', 'js', 'src/assets', 'public/assets',
  '.well-known', 'ai-catalog.json', 'catalog-images.json', 'llms.txt']) {
  fs.cpSync(file, path.join(output, file), { recursive: true,
    filter: src => !/^(?:3[.]cnas-transport-safety-certification|cnas-(?:air|sea)-transport-certification)/i.test(path.basename(src))
  });
}
// Mirror the local server's public root for /assets/aistudio/ URLs.
fs.cpSync('public/assets', path.join(output, 'assets'), { recursive: true });
for (const rule of require('../vercel.json').routes.filter(route => route.src?.startsWith('^/download/'))) {
  assert(fs.existsSync(path.join(output, rule.dest)), rule.dest);
}
console.log('Verified and built ' + pages.length + ' indexable pages.');
