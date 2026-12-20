// Checks the suburb pages that have words of their own (content/areas) against a running build.
// Usage: npm run build && npm start, then: node scripts/verify_area_pages.mjs [base url]
const BASE = process.argv[2] || 'http://localhost:3000';

// studies: the case studies each page shows, by slug, through each study's nearbySuburbs list. A study shows on a suburb within about 5 km of the job (Ahmed's
// rule, 19 Dec 2026): West Perth's is about 3 km from Jolimont but 5.4 km from Floreat.
const SUBIACO_STUDY = 'post-renovation-to-auction-window-cleaning-subiaco';
const WEST_PERTH_STUDY = 'grounded-office-window-cleaning-west-perth';
const AREAS = {
  subiaco: { see: 'Subiaco at a glance', council: 'City of Subiaco', price: '$279', faq: 'Can you work with my property manager or agent in Subiaco?', faqs: 4, studies: [SUBIACO_STUDY, WEST_PERTH_STUDY], notStudies: [] },
  floreat: { see: 'Floreat at a glance', council: 'Town of Cambridge', price: '$290', faq: 'How often should gutters be cleaned in Floreat?', faqs: 5, studies: [SUBIACO_STUDY], notStudies: [WEST_PERTH_STUDY] },
  jolimont: { see: 'Jolimont at a glance', council: 'City of Subiaco and Town of Cambridge', price: '$279', faq: 'Can our strata book the common glass in Jolimont?', faqs: 4, studies: [SUBIACO_STUDY, WEST_PERTH_STUDY], notStudies: [] },
};
// Suburbs with no file of its own must render as before: the template guide, the template FAQs (and Fremantle's own),
// the template meta description, and no Service schema or nearby links.
const TEMPLATE_PAGES = [
  { slug: 'nedlands', name: 'Nedlands', faqs: 8, faq: 'How often should windows be cleaned in Nedlands?' },
  { slug: 'fremantle', name: 'Fremantle', faqs: 10, faq: 'How do you handle coastal salt spray on Fremantle windows?' },
];

const get = async (path) => {
  const res = await fetch(BASE + path);
  return { status: res.status, html: await res.text() };
};
const text = (html) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&apos;|&#39;/g, "'").replace(/\s+/g, ' ');
const serviceSchema = (html) => {
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      if (data['@type'] === 'Service') return data;
    } catch {}
  }
  return null;
};
const faqSchema = (html) => {
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      if (data['@type'] === 'FAQPage') return data.mainEntity.map((q) => ({ name: q.name, answer: q.acceptedAnswer?.text || '' }));
    } catch {}
  }
  return [];
};
const phrases = (t) => {
  const w = t.toLowerCase().replace(/subiaco|floreat|jolimont/g, 'place').replace(/[^a-z0-9$ ]+/g, ' ').split(' ').filter(Boolean);
  const set = new Set();
  for (let i = 0; i + 5 <= w.length; i++) set.add(w.slice(i, i + 5).join(' '));
  return set;
};

const results = [];
const check = (name, ok, detail = '') => results.push({ name, ok, detail });
const guides = {};

for (const [slug, want] of Object.entries(AREAS)) {
  const { status, html } = await get(`/locations/${slug}`);
  check(`${slug}: page loads`, status === 200, `status ${status}`);
  const t = text(html);
  check(`${slug}: own guide is in the HTML`, t.includes(want.see));
  check(`${slug}: council is ${want.council}`, t.includes(want.council));
  check(`${slug}: confirmed price shown`, t.includes(want.price));
  check(`${slug}: template guide replaced`, !t.includes(`Window & Exterior Cleaning Guide for`));
  if (slug === 'floreat') check('floreat: no "City of Perth"', !t.includes('City of Perth'));
  if (slug === 'jolimont') check('jolimont: no "Pat Goodridge"', !t.includes('Pat Goodridge'));
  const faqs = faqSchema(html);
  check(`${slug}: FAQ schema holds the local questions`, faqs.some((f) => f.name === want.faq) && faqs.length === want.faqs, `${faqs.length} questions`);
  const service = serviceSchema(html);
  const name = slug[0].toUpperCase() + slug.slice(1);
  check(`${slug}: Service schema names the area and provider`, service?.areaServed?.name === `${name}, Western Australia` && Boolean(service?.provider?.['@id']));
  const nav = html.match(/<nav aria-label="Suburbs near[\s\S]*?<\/nav>/);
  const links = nav ? [...nav[0].matchAll(/href="(\/locations\/[a-z-]+)"/g)].map((m) => m[1]) : [];
  check(`${slug}: nearby suburbs listed`, links.length >= 4, `${links.length} links`);
  for (const link of links) {
    const r = await fetch(BASE + link, { method: 'HEAD' });
    check(`${slug}: nearby link ${link}`, r.status === 200, `status ${r.status}`);
  }
  // Ahmed asked about pages under about 800 words (19 Dec 2026): count the words outside the menus and footer that
  // every page shares.
  const own = text(html.replace(/<(header|nav|footer)\b[\s\S]*?<\/\1>/g, ' ')).match(/[A-Za-z0-9$][A-Za-z0-9$'’.,-]*/g) || [];
  check(`${slug}: at least 900 words outside the menus and footer`, own.length >= 900, `${own.length} words`);
  const guide = html.match(/id="local-guide"[\s\S]*?<\/nav>/);
  guides[slug] = guide ? text(guide[0]) : '';
  check(`${slug}: guide section found`, Boolean(guide));
  // No FAQ answer repeats the guide above it (Ahmed asked for duplicates to go, 19 Dec 2026).
  const guidePhrases = phrases(guides[slug]);
  for (const f of faqs) {
    const own = phrases(f.answer);
    const shared = [...own].filter((p) => guidePhrases.has(p)).length;
    check(`${slug}: answer doesn't repeat the guide: "${f.name}"`, shared <= 1, `${shared} of ${own.size} five-word phrases`);
  }
  const studies = new Set([...html.matchAll(/href="\/case-studies\/([a-z0-9-]+)"/g)].map((m) => m[1]));
  for (const cs of want.studies) check(`${slug}: shows the case study ${cs}`, studies.has(cs));
  for (const cs of want.notStudies) check(`${slug}: leaves out the case study ${cs} (over 5 km)`, !studies.has(cs));
}

// The data behind the template has the same two fixes, so they hold even where the template reads it.
const { readFileSync } = await import('node:fs');
const data = JSON.parse(readFileSync(new URL('../lib/perth_suburbs.json', import.meta.url), 'utf8'));
const record = (name) => Object.values(data.regions).flatMap((r) => r.suburbs).find((s) => s.name === name);
check('data: Floreat is in the Town of Cambridge', record('Floreat')?.lga === 'Town of Cambridge');
check('data: no "Pat Goodridge" in Jolimont', !JSON.stringify(record('Jolimont')).includes('Pat Goodridge'));

// The three guides must not be one text with the names swapped: under 20% of five-word phrases shared, as the launch checks ask.
const slugs = Object.keys(guides);
for (let i = 0; i < slugs.length; i++) {
  for (let j = i + 1; j < slugs.length; j++) {
    const a = phrases(guides[slugs[i]]);
    const b = phrases(guides[slugs[j]]);
    const both = [...a].filter((s) => b.has(s)).length;
    const pct = Math.round((100 * both) / (a.size + b.size - both || 1));
    check(`overlap ${slugs[i]} / ${slugs[j]} under 20%`, Boolean(guides[slugs[i]] && guides[slugs[j]]) && pct < 20, guides[slugs[i]] && guides[slugs[j]] ? `${pct}%` : 'no guide to compare');
  }
}

for (const page of TEMPLATE_PAGES) {
  const { status, html } = await get(`/locations/${page.slug}`);
  const faqs = faqSchema(html);
  const meta = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  check(`${page.slug}: template guide unchanged`, status === 200 && text(html).includes(`Window & Exterior Cleaning Guide for ${page.name}`));
  check(`${page.slug}: template FAQs unchanged`, faqs.length === page.faqs && faqs.some((f) => f.name === page.faq), `${faqs.length} questions`);
  check(`${page.slug}: template meta description`, meta.includes(page.name) && !Object.keys(AREAS).some((s) => meta.toLowerCase().includes(s)));
  check(`${page.slug}: no Service schema or nearby links`, !serviceSchema(html) && !html.includes('Suburbs near'));
}

for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail ? ` (${r.detail})` : ''}`);
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
