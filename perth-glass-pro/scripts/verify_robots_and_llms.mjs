// Checks /robots.txt and /llms.txt, the two files search engines and AI tools read (lib/site-summary.ts).
//
// 1. The rating line: Google's own count is shown when we have it. With only the fallback, no count is shown.
// 2. Against a running build: the crawl rules, the prices (compared with the pricing page), the contact details, and a
//    link in llms.txt for every page in the sitemap.
//
//   npm run build && npm start, then: node scripts/verify_robots_and_llms.mjs [base URL, default http://localhost:3000]
// Needs Node 22.18 or later, which runs the TypeScript files directly.
const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const SITE = 'https://aspectwindowcleaning.com.au';

let passed = 0;
let failed = 0;
const report = (ok, line) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${line}`);
  if (ok) passed++;
  else failed++;
};

// 1. The rating line.
try {
  const { ratingLine } = await import('../lib/site-summary.ts');
  const { FALLBACK_GMB, getGmbData } = await import('../app/actions/gmb.ts');
  report(ratingLine({ ...FALLBACK_GMB, rating: 4.9, reviewCount: 72 }, FALLBACK_GMB) === '4.9 stars from 72 Google reviews',
    "Google's answer: its rating and count are shown");
  report(ratingLine({ ...FALLBACK_GMB }, FALLBACK_GMB) === `5.0 stars from ${FALLBACK_GMB.reviewCount} Google reviews`,
    'Google gives the same count as the fallback: still shown');
  delete process.env.GOOGLE_PLACES_API_KEY;
  report(ratingLine(await getGmbData(), FALLBACK_GMB) === '5.0 stars on Google', 'no answer from Google: the rating, and no count that could be out of date');
} catch (error) {
  report(false, `the rating line can be checked (${error.code || error.message})`);
}

// 2. The files the site serves.
const get = async (path) => {
  const response = await fetch(BASE + path, { redirect: 'manual' });
  return { status: response.status, type: response.headers.get('content-type') || '', text: await response.text() };
};
const [robots, llms, sitemap, pricing] = await Promise.all(['/robots.txt', '/llms.txt', '/sitemap.xml', '/pricing'].map(get));
for (const [name, file] of [['robots.txt', robots], ['llms.txt', llms]]) {
  report(file.status === 200 && file.type.startsWith('text/plain'), `${name}: answers 200 as plain text (${file.status} ${file.type})`);
}

// Crawl rules: the same as before. A comment can't change them.
const rules = robots.text.split(/\r?\n/).filter((line) => line.trim() && !line.startsWith('#'));
report(rules.join('|') === ['User-agent: *', 'Allow: /', 'Disallow: /admin', 'Disallow: /auto-blogs', 'Disallow: /booking',
  'Disallow: /crm', 'Disallow: /tech', `Host: ${SITE}`, `Sitemap: ${SITE}/sitemap.xml`].join('|'), `robots.txt: crawl rules unchanged (${rules.length} lines)`);

// The review count in the pages' schema.
const pageCount = pricing.text.match(/\\?"reviewCount\\?":\s*\\?"?(\d+)/)?.[1];

// Prices. Each line is compared with its own box on the pricing page.
const page = pricing.text.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const priceAfter = (heading, row) => {
  const from = page.indexOf(heading);
  const at = from < 0 ? -1 : page.indexOf(row, from);
  return at < 0 ? null : page.slice(at + row.length).match(/^\s*(?:From\s*)?(\$\d+)/)?.[1];
};
const wanted = {
  'Residential window cleaning': [priceAfter('Single Storey Home Includes', 'Essential (External only)'), priceAfter('Single Storey Home Includes', 'Standard (Inside & Out)'),
    priceAfter('Double Storey Home Includes', 'Essential (External only)'), priceAfter('Double Storey Home Includes', 'Standard (Inside & Out)')],
  'Gutter cleaning': [priceAfter('Prevent roof leaks', 'Single Storey Home'), priceAfter('Prevent roof leaks', 'Double Storey Home')],
  'Pressure cleaning': [priceAfter('Deep restoration', 'Floors (Driveways/Bricks)'), priceAfter('Deep restoration', 'Walls (Concrete/Render)')],
  // Ahmed, 19 Dec 2026: $120 is the minimum for any job, and where solar starts.
  'Solar panel cleaning': ['$120'],
  'Minimum order': ['$120'],
};
for (const [name, file] of [['robots.txt', robots], ['llms.txt', llms]]) {
  for (const [service, prices] of Object.entries(wanted)) {
    const line = file.text.split(/\r?\n/).find((l) => l.toLowerCase().includes(`${service.toLowerCase()}:`) && l.includes('$')) || '';
    const shown = line.match(/\$\d+/g) || [];
    report(prices.every(Boolean) && shown.join() === prices.join(), `${name}: ${service} ${shown.join(' ') || '(no price)'}, should be ${prices.join(' ')}`);
  }
  // Ahmed, 19 Dec 2026: the driveway price is only for a driveway booked with another service.
  report(/driveways[^,\n]*\$190 when booked with another service/.test(file.text), `${name}: the driveway price says it needs another service`);
  const known = new Set([...Object.values(wanted).flat(), '$20']);
  const other = (file.text.match(/\$\d+/g) || []).filter((price) => !known.has(price));
  report(file.status === 200 && other.length === 0, `${name}: no other price${other.length ? ` (found ${other.join(' ')})` : ''}`);
  report(file.text.includes('0426 996 192') && file.text.includes('info@aspectwindowcleaning.com.au') && file.text.includes('183 Stirling Hwy, Nedlands WA 6009'),
    `${name}: phone, email and address`);
  const rating = file.text.match(/\d\.\d stars (?:from \d+ Google reviews|on Google)\b/g) || [];
  report(rating.length === 1, `${name}: rating shown once: ${rating.join(', ') || 'none'}`);
  const count = rating[0]?.match(/from (\d+)/)?.[1];
  report(rating.length === 1 && (!count || count === pageCount), `${name}: ${count ? `count ${count}, the pages say ${pageCount}` : 'no count, so none to go out of date'}`);
}

// llms.txt: the llmstxt.org shape, and a link for every page in the sitemap.
const lines = llms.text.split(/\r?\n/);
const firstSection = lines.findIndex((l) => l.startsWith('## '));
report(/^# \S/.test(lines[0]) && lines.slice(0, firstSection).some((l) => /^> \S/.test(l)), 'llms.txt: a title, then a one-line summary above the first section');
const clean = (url) => decodeURI(url.replace(/&apos;/g, "'").replace(/&amp;/g, '&')).replace(/\/$/, '');
const inSitemap = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => clean(m[1]));
const linked = [...llms.text.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)/gm)].map((m) => clean(m[2]));
const missing = inSitemap.filter((url) => !linked.includes(url));
const extra = linked.filter((url) => !inSitemap.includes(url));
report(inSitemap.length > 400 && missing.length === 0, `llms.txt: links all ${inSitemap.length} sitemap pages${missing.length ? `, missing ${missing.length}: ${missing.slice(0, 5).join(' ')}` : ''}`);
report(linked.length > 0 && extra.length === 0, `llms.txt: links nothing else${extra.length ? `: ${extra.slice(0, 5).join(' ')}` : ''}`);
report(linked.length > 0 && new Set(linked).size === linked.length, `llms.txt: no page twice (${linked.length} links)`);
report(!inSitemap.some((url) => /\/(robots|llms)\.txt$/.test(url)), 'sitemap: the two files are not listed as pages');

// Every link opens.
const broken = [];
const queue = [...linked];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let url = queue.shift(); url; url = queue.shift()) {
    const { status } = await get(encodeURI(url.slice(SITE.length)) || '/');
    if (status !== 200) broken.push(`${url} ${status}`);
  }
}));
report(linked.length > 0 && broken.length === 0, `llms.txt: every link opens${broken.length ? `, except ${broken.slice(0, 5).join(', ')}` : ''}`);

console.log(`\n${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
