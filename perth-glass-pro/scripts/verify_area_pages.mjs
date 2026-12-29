// Checks the suburb pages that have words of their own (content/areas) against a running build.
// Usage: npm run build && npm start, then: node scripts/verify_area_pages.mjs [base url]
const BASE = process.argv[2] || 'http://localhost:3000';

// studies: the case studies each page shows, by slug, through each study's nearbySuburbs list. A study shows on a suburb within about 5 km of the job (Ahmed's
// rule, 19 Dec 2026): West Perth's is about 3 km from Jolimont but 5.4 km from Floreat.
const SUBIACO_STUDY = 'post-renovation-to-auction-window-cleaning-subiaco';
const WEST_PERTH_STUDY = 'grounded-office-window-cleaning-west-perth';
const MOUNT_PLEASANT_STUDY = 'mount-pleasant-pre-sale-window-cleaning';
const FREMANTLE_STUDY = 'fremantle-heritage-brick-paver-pressure-clean';
// The least any job costs (Ahmed, 19 Dec 2026).
const MINIMUM = '$120';
const AREAS = {
  subiaco: { see: 'Subiaco at a glance', council: 'City of Subiaco', price: '$279', faq: 'Can you work with my property manager or agent in Subiaco?', faqs: 4, studies: [SUBIACO_STUDY, WEST_PERTH_STUDY], notStudies: [] },
  floreat: { see: 'Floreat at a glance', council: 'Town of Cambridge', price: '$290', faq: 'How often should gutters be cleaned in Floreat?', faqs: 5, studies: [SUBIACO_STUDY], notStudies: [WEST_PERTH_STUDY] },
  jolimont: { see: 'Jolimont at a glance', council: 'City of Subiaco and Town of Cambridge', price: '$279', faq: 'Can our strata book the common glass in Jolimont?', faqs: 4, studies: [SUBIACO_STUDY, WEST_PERTH_STUDY], notStudies: [] },
  applecross: { see: 'Applecross at a glance', council: 'City of Melville', price: '$859', prices: ['$479', '$859', '$279', '$499', '$159', '$169', '$309'], faq: 'Can you clean the windows after a renovation in Applecross?', faqs: 5, studies: [MOUNT_PLEASANT_STUDY], notStudies: [SUBIACO_STUDY], review: 'Hannah Hopkins', quote: 'Very responsive, good price and great attention to detail.', meta: 'Two-storey from $279 outside or $499 inside and out' },
  attadale: { see: 'Attadale at a glance', council: 'City of Melville', price: '$290', prices: ['$450', '$499', '$290', '$279', '$159'], faq: 'What does a gutter clean in Attadale include?', faqs: 5, studies: [MOUNT_PLEASANT_STUDY], notStudies: [SUBIACO_STUDY], review: 'Elizabeth Campbell', quote: 'Very diligent workers and effective job gutter cleaning at our home in Attadale.', meta: 'Single-storey gutters from $290' },
  fremantle: { see: 'Fremantle at a glance', council: 'City of Fremantle', price: '$190', prices: ['$120', '$159', '$279', '$499', '$169', '$309', '$190', '$290', '$450'], says: ['from $190 when you book it with another service', 'Shopfront windows start at $120', '$169 or $309 for an apartment', 'Gutters are from $290, or $450 on two levels'], faq: 'Is pressure cleaning safe for my old paving?', faqs: 5, studies: [FREMANTLE_STUDY], notStudies: [SUBIACO_STUDY, MOUNT_PLEASANT_STUDY], meta: 'Windows from $159, shopfront windows from $120, gutters from $290.' },
  ardross: { see: 'Ardross at a glance', council: 'City of Melville', price: '$290', prices: ['$159', '$279', '$499', '$290', '$450'], faq: 'How often should gutters be cleaned near Wireless Hill?', faqs: 5, studies: [MOUNT_PLEASANT_STUDY], notStudies: [SUBIACO_STUDY, FREMANTLE_STUDY], says: ['Gutters start at $290 on one level and $450 on two'], meta: 'Windows from $159 outside or $279 inside and out, gutters from $290.', not: ['Westfield Booragoon Border'] },
  // The old text put the civic centre (it's in Booragoon) and Melville Plaza (it's in Bicton) in this suburb.
  melville: { see: 'Melville at a glance', council: 'City of Melville', price: '$159', prices: ['$159', '$279', '$499', '$190', '$290', '$450'], says: ['at $190 when you book it with another service', 'Gutters are from $290, or $450 if you have an upstairs'], faq: 'Which parts of Melville do you cover?', faqs: 5, studies: [MOUNT_PLEASANT_STUDY], notStudies: [SUBIACO_STUDY, FREMANTLE_STUDY], review: 'Bruce Moore', quote: 'They took photos of the work they had done and I was extremely impressed with the completed work.', meta: 'Windows from $159, gutters from $290.', not: ['Melville Civic Centre', 'Melville Plaza', 'Melville train station'] },
  dalkeith: { see: 'Dalkeith at a glance', council: 'City of Nedlands', price: '$159', prices: ['$159', '$279', '$499', '$290', '$450'], says: ['A two-storey home starts at $279 for the outside, or $499 inside and out', 'Gutters are from $290, or $450 on two storeys'], faq: 'What does it cost to clean a house with three levels?', faqs: 6, studies: [SUBIACO_STUDY], notStudies: [WEST_PERTH_STUDY, FREMANTLE_STUDY, MOUNT_PLEASANT_STUDY], meta: 'Windows from $159 outside or $279 inside and out, gutters from $290.' },
};
// Suburbs with no file of its own must render as before: the template guide, the template FAQs (and Joondalup's own),
// the template meta description, and no nearby links or review block.
const TEMPLATE_PAGES = [
  { slug: 'nedlands', name: 'Nedlands', faqs: 8, faq: 'How often should windows be cleaned in Nedlands?' },
  { slug: 'joondalup', name: 'Joondalup', faqs: 10, faq: 'Do you offer gutter cleaning and downpipe clearing in Joondalup?' },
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
  const w = t.toLowerCase().replace(/subiaco|floreat|jolimont|applecross|attadale|fremantle|ardross|melville|dalkeith/g, 'place').replace(/[^a-z0-9$ ]+/g, ' ').split(' ').filter(Boolean);
  const set = new Set();
  for (let i = 0; i + 5 <= w.length; i++) set.add(w.slice(i, i + 5).join(' '));
  return set;
};

const results = [];
const check = (name, ok, detail = '') => results.push({ name, ok, detail });
const guides = {};
const pricing = text((await get('/pricing')).html);

for (const [slug, want] of Object.entries(AREAS)) {
  const { status, html } = await get(`/locations/${slug}`);
  check(`${slug}: page loads`, status === 200, `status ${status}`);
  const t = text(html);
  check(`${slug}: own guide is in the HTML`, t.includes(want.see));
  check(`${slug}: council is ${want.council}`, t.includes(want.council));
  check(`${slug}: confirmed price shown`, t.includes(want.price));
  check(`${slug}: template guide replaced`, !t.includes(`Window & Exterior Cleaning Guide for`));
  if (slug === 'floreat') check('floreat: no "City of Perth"', !t.includes('City of Perth'));
  for (const words of want.says ?? []) check(`${slug}: says "${words}"`, t.includes(words));
  for (const wrong of want.not ?? []) check(`${slug}: no "${wrong}"`, !t.includes(wrong));
  if (slug === 'jolimont') check('jolimont: no "Pat Goodridge"', !t.includes('Pat Goodridge'));
  const faqs = faqSchema(html);
  check(`${slug}: FAQ schema holds the local questions`, faqs.some((f) => f.name === want.faq) && faqs.length === want.faqs, `${faqs.length} questions`);
  const service = serviceSchema(html);
  const name = slug[0].toUpperCase() + slug.slice(1);
  check(`${slug}: Service schema names the area and provider`, service?.areaServed?.name === `${name}, Western Australia` && Boolean(service?.provider?.['@id']));
  // A real customer's Google review of a job in this suburb, or no review block at all.
  const review = html.match(/<figure id="local-review"[\s\S]*?<\/figure>/)?.[0] ?? '';
  if (want.review) {
    check(`${slug}: review is by ${want.review}, word for word`, text(review).includes(want.review) && text(review).includes(`“${want.quote}”`));
    check(`${slug}: review links to our Google profile`, review.includes('href="https://maps.app.goo.gl/Ebz6bpfT7M4YguZs6"'));
  }
  else check(`${slug}: no review block without a local review`, !html.includes('id="local-review"'));
  const h1 = text(html.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? '').trim();
  const title = text(html.match(/<title>[\s\S]*?<\/title>/)?.[0] ?? '').trim();
  check(`${slug}: title and H1 name the suburb`, h1 === `Window Cleaning in ${name}` && title.startsWith(`Window Cleaning in ${name} |`), `${title} / ${h1}`);
  const meta = text(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  check(`${slug}: meta description is its own`, meta.includes(name) && meta.length < 160 && (!want.meta || meta.includes(want.meta)), `${meta.length} characters`);
  const seen = text(html.replace(/<script[\s\S]*?<\/script>/g, ' '));
  check(`${slug}: every question is on the page, not only in the schema`, faqs.length > 0 && faqs.every((f) => seen.includes(f.name)));
  const nav = html.match(/<nav aria-label="Suburbs near[\s\S]*?<\/nav>/);
  for (const [, href, label] of nav ? nav[0].matchAll(/href="\/locations\/([a-z-]+)"[^>]*>([\s\S]*?)<\/a>/g) : [])
    check(`${slug}: nearby label matches ${href}`, text(label).trim().toLowerCase().endsWith(href.replaceAll('-', ' ')), text(label).trim());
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
  if (want.prices) {
    const shown = [...new Set(guides[slug].match(/\$\d+/g) ?? [])].sort();
    check(`${slug}: guide shows these prices and no others`, shown.join() === [...want.prices].sort().join(), shown.join(' '));
    const elsewhere = [meta, ...faqs.map((f) => f.answer)].join(' ').match(/\$[\d,]*\d/g) ?? [];
    check(`${slug}: no other price in the description or the answers`, elsewhere.every((p) => want.prices.includes(p)), elsewhere.join(' '));
    check(`${slug}: each price is on the pricing page, or is the minimum`, shown.every((p) => p === MINIMUM || pricing.includes(p)));
  }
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

// The guides must not be one text with the names swapped: under 20% of five-word phrases shared, as the launch checks ask.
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
  // Every suburb page has a Service schema since the one-business change; only the area pages have nearby links and a review.
  check(`${page.slug}: Service schema, and no nearby links or review block`, Boolean(serviceSchema(html)) && !html.includes('Suburbs near') && !html.includes('id="local-review"'));
}

for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail ? ` (${r.detail})` : ''}`);
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
