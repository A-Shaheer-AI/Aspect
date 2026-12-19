// Checks that every FAQ answer in a page's FAQPage schema is also in the page's HTML, word for word, so Google reads the
// same answers visitors can open, and that each FAQ shows one answer open with the rest closed. Run it against a running
// site (`npm run build && npm start`, or `npm run dev`):
//
//   node scripts/verify_faq_answers.mjs [base URL, default http://localhost:3000]
const BASE = process.argv[2] || 'http://localhost:3000';
const PAGES = [
  '/',
  '/services/residential-window-cleaning',
  '/services/commercial-window-cleaning',
  '/services/commercial-cleaning',
  '/services/solar-panel-washing',
  '/services/gutter-cleaning',
  '/services/pressure-washing',
  '/locations/subiaco',
];
// /pricing's schema uses shorter summaries of its answers (`schemaAnswer`), so its text is not word for word; only its
// open and closed answers are checked.
const SUMMARY_PAGES = ['/pricing'];

const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
  .replace(/&amp;/g, '&');
// Tags become spaces, so `<strong>x</strong>.` reads "x ."; spaces before punctuation are dropped on both sides.
const plain = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').replace(/ ([.,;:!?)])/g, '$1').replace(/\( /g, '(').trim();

function faqAnswers(html) {
  const answers = [];
  for (const [, json] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    let data;
    try { data = JSON.parse(json); } catch { continue; }
    const walk = (node) => {
      if (Array.isArray(node)) return node.forEach(walk);
      if (!node || typeof node !== 'object') return;
      if (node['@type'] === 'Question' && node.acceptedAnswer?.text) answers.push(plain(node.acceptedAnswer.text));
      Object.values(node).forEach(walk);
    };
    walk(data);
  }
  return answers;
}

// Each answer panel is `<div id="…-answer-N" …>`; a closed one carries `hidden`.
function panels(html) {
  const all = [...html.matchAll(/<div id="[^"]*-answer-\d+"([^>]*)>/g)];
  return { total: all.length, open: all.filter(([, attrs]) => !/\shidden(=|\s|$)/.test(attrs)).length };
}

let failed = 0;
for (const path of [...PAGES, ...SUMMARY_PAGES]) {
  const res = await fetch(BASE + path);
  const html = await res.text();
  const { total, open } = panels(html);
  const problems = [];
  if (!res.ok) problems.push(`HTTP ${res.status}`);
  if (total === 0) problems.push('no FAQ answers in the HTML');
  if (open !== 1) problems.push(`${open} answers open, expected 1`);
  let line = `${total} answers in the HTML, ${open} open`;
  if (PAGES.includes(path)) {
    const pageText = plain(html.replace(/<script[\s\S]*?<\/script>/g, ' '));
    const answers = faqAnswers(html);
    const missing = answers.filter((a) => !pageText.includes(a));
    if (answers.length === 0) problems.push('no FAQ schema');
    if (missing.length) problems.push(`${missing.length} schema answer(s) not on the page`);
    line = `${answers.length - missing.length} of ${answers.length} schema answers on the page, ${line}`;
    for (const a of missing) problems.push(`missing: "${a.slice(0, 80)}..."`);
  }
  if (problems.length) failed++;
  console.log(`${problems.length ? 'FAIL' : 'PASS'} ${path}: ${line}`);
  for (const p of problems) console.log(`     ${p}`);
}
console.log(failed ? `${failed} page(s) failed` : 'All pages pass');
process.exit(failed ? 1 : 0);
