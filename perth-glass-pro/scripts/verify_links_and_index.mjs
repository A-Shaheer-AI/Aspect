// Checks what search engines see when they crawl the site: every internal link lands on a page (no 404s, no redirects),
// a missing page answers 404 with a single `noindex`, the sitemap lists only real pages with no made-up dates, and the
// daily blog's tag addresses answer 404 rather than a server error. Run it against a running site
// (`npm run build && npm start`, or `npm run dev`):
//
//   node scripts/verify_links_and_index.mjs [base URL, default http://localhost:3000]
const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const LIVE = 'https://aspectwindowcleaning.com.au';

const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
// Links to the live domain count as internal and are checked on BASE.
const local = (u) => {
  const url = new URL(u.replace(LIVE, BASE), BASE + '/');
  url.hash = '';
  return url.origin === new URL(BASE).origin ? url.pathname + url.search : null;
};
const get = (path) => fetch(BASE + path, { redirect: 'manual' });
const robotsMeta = (html) => [...html.matchAll(/<meta[^>]+name="robots"[^>]+content="([^"]+)"/gi)].map((m) => m[1]);

let failed = 0;
const report = (ok, line) => { if (!ok) failed++; console.log(`${ok ? 'PASS' : 'FAIL'} ${line}`); };

// Runs `fn` over `items`, four at a time.
async function each(items, fn) {
  let i = 0;
  await Promise.all(Array.from({ length: 4 }, async () => { while (i < items.length) await fn(items[i++]); }));
}

// 1. The sitemap: only pages, each answering 200, and no <lastmod>.
const xml = await (await get('/sitemap.xml')).text();
const locs = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => local(decode(m[1])));
const notPages = [];
const pages = [];
await each(locs, async (path) => {
  const r = await get(path);
  const type = r.headers.get('content-type') || '';
  if (r.status !== 200 || !type.includes('text/html')) notPages.push(`${path} (${r.status} ${type.split(';')[0]})`);
  else pages.push({ path, html: await r.text() });
});
report(notPages.length === 0, `sitemap: ${locs.length} addresses, ${notPages.length} not a page${notPages.length ? ': ' + notPages.join(', ') : ''}`);
const lastmods = (xml.match(/<lastmod>/g) || []).length;
report(lastmods === 0, `sitemap: ${lastmods} <lastmod> dates`);

// 2. Every internal link on those pages lands on a page, without a redirect.
const sources = new Map();
for (const { path, html } of pages) {
  for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"#][^"]*)"/gi)) {
    const href = decode(m[1]);
    if (/^(mailto|tel|sms|javascript):/i.test(href)) continue;
    const target = local(href);
    // /cdn-cgi/ addresses come from Cloudflare in front of the live site, not from this code.
    if (!target || target.startsWith('/cdn-cgi/')) continue;
    if (!sources.has(target)) sources.set(target, new Set());
    sources.get(target).add(path);
  }
}
const bad = [];
await each([...sources.keys()], async (target) => {
  const r = await get(target);
  if (r.status >= 300) bad.push(`${target} answers ${r.status}${r.headers.get('location') ? ' to ' + local(r.headers.get('location')) : ''}, linked from ${[...sources.get(target)].slice(0, 3).join(', ')}${sources.get(target).size > 3 ? ` and ${sources.get(target).size - 3} more` : ''}`);
});
report(bad.length === 0, `internal links: ${sources.size} addresses linked from ${pages.length} pages, ${bad.length} broken or redirected${bad.length ? ':\n  ' + bad.join('\n  ') : ''}`);

// 3. A missing page answers 404 and asks only not to be indexed.
const missing = await get(`/no-such-page-${Date.now()}`);
const missingRobots = robotsMeta(await missing.text());
const conflicting = missingRobots.some((c) => /(^|[\s,])index/i.test(c.replace(/noindex/gi, '')));
report(missing.status === 404 && missingRobots.length > 0 && !conflicting,
  `missing page: answers ${missing.status}, robots ${missingRobots.map((c) => `"${c}"`).join(' and ') || 'none'}`);

// 4. A daily blog tag that does not exist answers 404, not a server error.
const tag = await get(`/blog-daily/tag/no-such-tag-${Date.now()}`);
report(tag.status === 404, `daily blog tag page: answers ${tag.status}`);

console.log(failed ? `${failed} FAIL` : 'All PASS');
process.exit(failed ? 1 : 0);
