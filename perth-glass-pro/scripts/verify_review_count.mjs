// Checks the Google rating and review count the site shows (app/actions/gmb.ts).
//
// 1. With Google's answers faked: a Places API (New) answer is used, the key goes in a header and not the address, the
//    answer is kept for a day, the older API is tried when the new one fails, and a missing key, a failure or a nonsense
//    answer shows the fallback count.
// 2. Against a running build (`npm run build && npm start`): every page shows one count, the same in its text and in its
//    schema, and no old hard-coded count is left.
//
//   node scripts/verify_review_count.mjs [base URL, default http://localhost:3000]
// Needs Node 22.18 or later, which runs the TypeScript file directly.
const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const PAGES = [
  '/',
  '/contact',
  '/pricing',
  '/services/residential-window-cleaning',
  '/services/commercial-window-cleaning',
  '/services/commercial-cleaning',
  '/services/gutter-cleaning',
  '/services/pressure-washing',
  '/services/solar-panel-washing',
];

let failed = 0;
const report = (ok, line) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${line}`);
  if (!ok) failed++;
};

// 1. getGmbData with Google's answers faked.
const { getGmbData, FALLBACK_GMB } = await import('../app/actions/gmb.ts');
const realFetch = globalThis.fetch;
const realError = console.error;
const calls = [];
const answer = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const run = async (env, replies) => {
  calls.length = 0;
  process.env.GOOGLE_PLACES_API_KEY = env.key ?? '';
  process.env.GOOGLE_PLACE_ID = env.place ?? '';
  globalThis.fetch = async (url, options = {}) => {
    calls.push({ url: String(url), options });
    const reply = replies[calls.length - 1];
    if (reply instanceof Error) throw reply;
    return reply;
  };
  console.error = () => {}; // the failures below are on purpose
  try {
    return await getGmbData();
  } finally {
    globalThis.fetch = realFetch;
    console.error = realError;
  }
};
const KEY = 'test-key-123';
const PLACE = 'ChIJtest';
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

let r = await run({}, []);
report(same(r, FALLBACK_GMB) && calls.length === 0, 'no key: shows the fallback count and asks Google nothing');

r = await run({ key: KEY, place: PLACE }, [answer(200, { rating: 4.9, userRatingCount: 72 })]);
const first = calls[0] || { url: '', options: {} };
report(r.rating === 4.9 && r.reviewCount === 72 && r.address === FALLBACK_GMB.address && calls.length === 1,
  `Places API (New) answer: shows ${r.rating} from ${r.reviewCount} reviews, keeps the site's own address`);
report(first.url === `https://places.googleapis.com/v1/places/${PLACE}` && !first.url.includes(KEY)
  && first.options.headers?.['X-Goog-Api-Key'] === KEY && first.options.headers?.['X-Goog-FieldMask'] === 'rating,userRatingCount',
  'Places API (New) request: the key goes in a header, not the address, and asks only for rating and review count');
report(first.options.next?.revalidate === 86400, `the answer is kept for ${first.options.next?.revalidate} seconds (one day)`);

r = await run({ key: KEY }, [answer(200, { rating: 5, userRatingCount: 68 })]);
report(r.reviewCount === 68 && calls[0]?.url === 'https://places.googleapis.com/v1/places/ChIJgxFZ3cPXu68RZCYh56fIg-Y',
  'key only: asks about Aspect Window Cleaning Perth, whose Place ID is built in');

r = await run({ key: KEY, place: PLACE }, [answer(403, { error: { status: 'PERMISSION_DENIED' } }),
  answer(200, { status: 'OK', result: { rating: 5, user_ratings_total: 70 } })]);
report(r.reviewCount === 70 && calls.length === 2 && calls[1].url.startsWith('https://maps.googleapis.com/maps/api/place/details/json?'),
  'new API refused: the older API answers and its count is shown');

r = await run({ key: KEY, place: PLACE }, [new Error('network down'), new Error('network down')]);
report(same(r, FALLBACK_GMB), 'Google unreachable: shows the fallback count');

r = await run({ key: KEY, place: PLACE }, [answer(200, { rating: 4.9 }), answer(200, { status: 'REQUEST_DENIED' })]);
report(same(r, FALLBACK_GMB), 'answer without a review count, older API denied: shows the fallback count');

r = await run({ key: KEY, place: PLACE }, [answer(200, { rating: 9, userRatingCount: -1 }), answer(200, { status: 'OK', result: { rating: 0, user_ratings_total: 0 } })]);
report(same(r, FALLBACK_GMB), 'nonsense rating or count: shows the fallback count');

// 2. The rendered pages, against a running build.
// React writes "67<!-- -->+" where a value meets text: drop that marker first, so the number keeps its "+".
const strip = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\s+/g, ' ');
let up = false;
try {
  up = (await fetch(BASE + '/', { redirect: 'manual' })).ok;
} catch {}
if (!up) {
  report(false, `no site answering at ${BASE}: start a build to check the pages`);
} else {
  const counts = new Map();
  for (const path of PAGES) {
    const html = await (await fetch(BASE + path)).text();
    const text = strip(html);
    const schema = [...html.matchAll(/\\?"reviewCount\\?":\s*\\?"?(\d+)/g)].map((m) => Number(m[1]));
    // A number with a "+" just before a word about reviews, customers or ratings, or in brackets after the stars.
    // The solar page's "200+ Happy Customers" counts customers served, not Google reviews, so it is left as it is.
    const shown = [...text.matchAll(/(\d{2,4})\+(?=\)| [^.]{0,40}?(review|customer|rating))/gi)].map((m) => Number(m[1]))
      .filter((n) => !(path === '/services/solar-panel-washing' && n === 200));
    const old = /\b63\+|reviewCount\\?":\s*\\?"63\\?"/.test(html);
    // The rating in the schema and every "5.0 Google Reviews" or "5.0★ Google Rating" badge: one value.
    const ratingSchema = [...html.matchAll(/\\?"ratingValue\\?":\s*\\?"?(\d(?:\.\d)?)/g)].map((m) => Number(m[1]).toFixed(1));
    const ratingShown = [...text.matchAll(/(\d\.\d)\s*★?\s*Google (?:Reviews|Rating|rating)/g)].map((m) => m[1]);
    report(new Set([...ratingSchema, ...ratingShown]).size <= 1,
      `${path}: rating in schema ${JSON.stringify([...new Set(ratingSchema)])}, on the page ${JSON.stringify([...new Set(ratingShown)])}`);
    const all = [...schema, ...shown];
    for (const n of all) counts.set(n, (counts.get(n) || 0) + 1);
    // Every page has the count in its schema; most show it in the text too (the commercial window page doesn't).
    report(schema.length > 0 && new Set(all).size === 1 && !old,
      `${path}: schema ${JSON.stringify([...new Set(schema)])}, text ${JSON.stringify([...new Set(shown)])} (${shown.length} places)${old ? ', still has the old 63' : ''}`);
  }
  report(counts.size === 1, `one count across all ${PAGES.length} pages: ${[...counts.keys()].join(', ')}`);
}

console.log(failed ? `${failed} FAIL` : 'All PASS');
process.exit(failed ? 1 : 0);
