// Checks the suburb pages that have words of their own (content/areas) against a running build.
// Usage: npm run build && npm start, then: node scripts/verify_area_pages.mjs [base url]
const BASE = process.argv[2] || 'http://localhost:3000';

const AREAS = {
  subiaco: { see: 'Subiaco at a glance', council: 'City of Subiaco', price: '$279', faq: 'Can you work with my property manager or agent in Subiaco?' },
  floreat: { see: 'Floreat at a glance', council: 'Town of Cambridge', price: '$290', faq: 'How often should gutters be cleaned in Floreat?' },
  jolimont: { see: 'Jolimont at a glance', council: 'City of Subiaco and Town of Cambridge', price: '$279', faq: 'Can our strata book the common glass in Jolimont?' },
};
// A suburb with no file of its own must render exactly as before.
const TEMPLATE_PAGE = { slug: 'nedlands', heading: 'Window & Exterior Cleaning Guide for Nedlands' };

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
      if (data['@type'] === 'FAQPage') return data.mainEntity.map((q) => q.name);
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
  check(`${slug}: FAQ schema holds the local questions`, faqs.includes(want.faq) && faqs.length === 4, `${faqs.length} questions`);
  const service = serviceSchema(html);
  check(`${slug}: Service schema names the area and provider`, Boolean(service?.areaServed?.name?.startsWith(slug[0].toUpperCase()) && service?.provider?.name));
  const nav = html.match(/<nav aria-label="Suburbs near[\s\S]*?<\/nav>/);
  const links = nav ? [...nav[0].matchAll(/href="(\/locations\/[a-z-]+)"/g)].map((m) => m[1]) : [];
  check(`${slug}: nearby suburbs listed`, links.length >= 4, `${links.length} links`);
  for (const link of links) {
    const r = await fetch(BASE + link, { method: 'HEAD' });
    check(`${slug}: nearby link ${link}`, r.status === 200, `status ${r.status}`);
  }
  const guide = html.match(/id="local-guide"[\s\S]*?<\/nav>/);
  guides[slug] = guide ? text(guide[0]) : '';
  check(`${slug}: guide section found`, Boolean(guide));
}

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

const template = await get(`/locations/${TEMPLATE_PAGE.slug}`);
check(`${TEMPLATE_PAGE.slug}: template page unchanged`, template.status === 200 && text(template.html).includes(TEMPLATE_PAGE.heading) && !template.html.includes('Suburbs near') && !serviceSchema(template.html));

for (const r of results) console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail ? ` (${r.detail})` : ''}`);
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
