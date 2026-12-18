// Checks that every FAQ answer in a page's FAQPage schema is also in the page's HTML, so Google reads the same answers
// visitors can open. Run it against a running site (`npm run build && npm start`, or `npm run dev`):
//
//   node scripts/verify_faq_answers.mjs [base URL, default http://localhost:3000]
const BASE = process.argv[2] || 'http://localhost:3000';
const PAGES = [
  '/',
  '/pricing',
  '/services/residential-window-cleaning',
  '/services/commercial-window-cleaning',
  '/services/commercial-cleaning',
  '/services/solar-panel-washing',
  '/services/gutter-cleaning',
  '/services/pressure-washing',
  '/locations/subiaco',
];

const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
  .replace(/&amp;/g, '&');
const plain = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

function faqAnswers(html) {
  const answers = [];
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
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

let failed = 0;
for (const path of PAGES) {
  const res = await fetch(BASE + path);
  const html = await res.text();
  const pageText = plain(html.replace(/<script[\s\S]*?<\/script>/g, ' '));
  const answers = faqAnswers(html);
  const missing = answers.filter((a) => !pageText.includes(a.slice(0, 80)));
  const ok = res.ok && answers.length > 0 && missing.length === 0;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${path}: ${answers.length - missing.length} of ${answers.length} FAQ answers in the page (HTTP ${res.status})`);
  for (const a of missing) console.log(`     missing: "${a.slice(0, 80)}..."`);
}
console.log(failed ? `${failed} page(s) failed` : 'All pages pass');
process.exit(failed ? 1 : 0);
