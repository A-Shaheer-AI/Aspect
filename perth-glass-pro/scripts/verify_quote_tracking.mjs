// Checks that every quote form counts a quote request once, and only when it really went through:
// - a successful send puts exactly one `quote_request_complete` in the page's dataLayer, with its form_name;
// - a send that fails, or that the server turns down, puts none;
// - the pricing estimator counts once, although it sends the visitor's details twice;
// - a tap on a phone number adds no quote event.
//
// It sends no lead. Every send gets the forms' hidden bot field filled on its way out, so the server answers
// "success" and emails no one (its honeypot rule). The browser can reach only this site, so Tag Manager,
// Analytics, Ads, Clarity and Opinly get nothing. Run it against a production build (`npm run build && npm start`).
// It needs Google Chrome; set CHROME_PATH if it isn't in the usual place.
//
//   node scripts/verify_quote_tracking.mjs [base URL, default http://localhost:3000]
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const HOST = new URL(BASE).hostname;
const MARK = 'verify-quote-tracking';
const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!CHROME) {
  console.error('Google Chrome not found: set CHROME_PATH.');
  process.exit(2);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Chrome, headless, with every host but this site unresolvable.
const profile = mkdtempSync(join(tmpdir(), 'quote-tracking-'));
const chrome = spawn(CHROME, [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', `--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE ${HOST}`,
  'about:blank',
], { stdio: 'ignore' });
let wsPath;
for (let i = 0; i < 100 && !wsPath; i++) {
  await sleep(150);
  try {
    const [port, path] = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').trim().split('\n');
    wsPath = `ws://127.0.0.1:${port}${path}`;
  } catch {}
}
if (!wsPath) {
  console.error('Chrome did not start.');
  chrome.kill();
  process.exit(2);
}

// A small DevTools client: one browser connection, one session per page.
const ws = new WebSocket(wsPath);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let nextId = 0;
const pending = new Map();
const listeners = new Set();
ws.onmessage = ({ data }) => {
  const msg = JSON.parse(data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
  } else for (const l of listeners) l(msg);
};
const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
  const id = ++nextId;
  pending.set(id, { res, rej });
  ws.send(JSON.stringify({ id, method, params, sessionId }));
});

// Fills the hidden bot field in a lead send, or returns null if the body isn't one we can read.
// Server actions send their arguments as a JSON array; /api/quote sends a JSON object.
const markAsBot = (body, isApi) => {
  try {
    const data = JSON.parse(body);
    if (isApi && data && typeof data === 'object' && !Array.isArray(data)) return JSON.stringify({ ...data, website: MARK });
    if (!isApi && Array.isArray(data) && data[0] && typeof data[0] === 'object') {
      data[0] = { ...data[0], honeypot: MARK };
      return JSON.stringify(data);
    }
  } catch {}
  return null;
};

const PAGE_HELPERS = `
  const visible = (el) => !!el && !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  const all = (sel) => [...document.querySelectorAll(sel)].filter(visible);
  const byText = (text, sel = 'button, a, div, span') =>
    all(sel).find((el) => el.textContent.replace(/\\s+/g, ' ').trim().startsWith(text));
  // The same, inside one part of the page (the estimator's section, a modal's form).
  const within = (root, sel) => (root ? [...root.querySelectorAll(sel)].filter(visible) : []);
  const textIn = (root, text, sel) =>
    within(root, sel).find((el) => el.textContent.replace(/\\s+/g, ' ').trim().startsWith(text));
  const est = () => document.getElementById('estimator');
  const pkgForm = () => all('h3').find((h) => h.textContent.trim() === 'Book Your Package')?.parentElement.querySelector('form');
  const homeForm = () => all('input[placeholder="Your Name"]')[0]?.form;
  const setValue = (el, v) => {
    const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const quotes = () => (window.dataLayer || []).filter((e) => e && e.event === 'quote_request_complete');
`;

// Opens a fresh page. mode decides what happens to each lead send:
// 'ok' (the server says success), 'fail' (the network drops it), 'no' (the server says no).
async function openPage(mode) {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => send(m, p, sessionId);
  const page = { sends: 0, leaks: [], problems: [] };
  const onMessage = async (msg) => {
    if (msg.sessionId !== sessionId) return;
    try {
      if (msg.method === 'Network.responseReceived') {
        const u = new URL(msg.params.response.url);
        if (/^https?:$/.test(u.protocol) && u.hostname !== HOST) page.leaks.push(u.host);
      }
      if (msg.method !== 'Fetch.requestPaused') return;
      const p = msg.params;
      if (p.responseStatusCode !== undefined) {
        // 'no' mode, response stage: turn the server's success into a refusal.
        const { body, base64Encoded } = await s('Fetch.getResponseBody', { requestId: p.requestId });
        const text = (base64Encoded ? Buffer.from(body, 'base64').toString('utf8') : body).replace(/"success":true/g, '"success":false');
        const headers = (p.responseHeaders || []).filter((h) => !/^(content-length|content-encoding)$/i.test(h.name));
        return s('Fetch.fulfillRequest', {
          requestId: p.requestId, responseCode: p.responseStatusCode, responseHeaders: headers,
          body: Buffer.from(text).toString('base64'),
        });
      }
      const url = new URL(p.request.url);
      const isApi = url.pathname === '/api/quote';
      const isAction = Object.keys(p.request.headers).some((h) => h.toLowerCase() === 'next-action');
      if (p.request.method !== 'POST' || url.hostname !== HOST || !(isApi || isAction)) {
        return s('Fetch.continueRequest', { requestId: p.requestId });
      }
      page.sends++;
      if (mode === 'fail') return s('Fetch.failRequest', { requestId: p.requestId, errorReason: 'ConnectionFailed' });
      const body = p.request.postData
        ?? (p.request.postDataEntries || []).map((e) => Buffer.from(e.bytes || '', 'base64').toString('utf8')).join('');
      const marked = markAsBot(body, isApi);
      if (marked === null) {
        // Never let an unmarked send through: it would reach the real inbox.
        page.problems.push(`a send to ${url.pathname} couldn't be marked, so it was stopped`);
        return s('Fetch.failRequest', { requestId: p.requestId, errorReason: 'Aborted' });
      }
      return s('Fetch.continueRequest', {
        requestId: p.requestId, postData: Buffer.from(marked).toString('base64'), interceptResponse: mode === 'no',
      });
    } catch (err) {
      page.problems.push(err.message);
    }
  };
  listeners.add(onMessage);
  await s('Network.enable');
  await s('Page.enable');
  await s('Fetch.enable', { patterns: [{ urlPattern: '*', requestStage: 'Request', resourceType: 'Fetch' }] });
  await s('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

  const run = async (code) => {
    const r = await s('Runtime.evaluate', { expression: `(async () => { ${PAGE_HELPERS} ${code} })()`, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  const waitFor = async (code, what, ms = 20000) => {
    for (const end = Date.now() + ms; Date.now() < end; await sleep(200)) if (await run(`return !!(${code});`)) return;
    throw new Error(`timed out waiting for ${what}`);
  };
  page.go = async (path) => {
    const loaded = new Promise((res) => {
      const l = (m) => { if (m.sessionId === sessionId && m.method === 'Page.loadEventFired') { listeners.delete(l); res(); } };
      listeners.add(l);
    });
    await s('Page.navigate', { url: BASE + path });
    await loaded;
    await sleep(1500); // let React hydrate
    if (!(await run('return Array.isArray(window.dataLayer);'))) throw new Error('the page has no dataLayer');
  };
  page.run = run;
  page.waitFor = waitFor;
  page.click = (code, what) => waitFor(code, what).then(() => run(`(${code}).click();`));
  page.fill = (code, value, what) => waitFor(code, what).then(() => run(`setValue(${code}, ${JSON.stringify(value)});`));
  page.quotes = () => run('return quotes();');
  page.close = async () => {
    listeners.delete(onMessage);
    await send('Target.closeTarget', { targetId });
  };
  return page;
}

// Waits for the page's sends to finish: the expected number started, then nothing more for a moment.
const settle = async (page, sends) => {
  for (const end = Date.now() + 20000; page.sends < sends && Date.now() < end;) await sleep(200);
  await sleep(2500);
};

const contactForm = async (page) => {
  await page.go('/contact');
  for (const [id, v] of [['name', 'Test Lead'], ['email', 'test@example.com'], ['phone', '0400 000 000'], ['suburb', 'Subiaco']]) {
    await page.fill(`document.getElementById('${id}')`, v, `the contact form's ${id} field`);
  }
  await page.click(`byText('Send My Request', 'button')`, 'the Send My Request button');
};

// The estimator's steps: dates, contact details (the first send), the home, a package (the second send if a date
// was set), then for flexible dates the final request (the second send).
const estimator = (flexible) => async (page) => {
  await page.go('/pricing');
  const next = `within(est(), 'button').find((b) => b.textContent.trim().startsWith('Next Step') && !b.disabled)`;
  if (flexible) {
    await page.click(`textIn(est(), "I'm flexible with dates", 'button')`, 'the flexible dates button');
  } else {
    const d = new Date(Date.now() + 10 * 864e5).toISOString().slice(0, 10);
    await page.fill(`within(est(), 'input[type=date]')[0]`, d, 'the date field');
  }
  await page.click(next, 'Next Step (dates)');
  await page.fill(`within(est(), 'input[placeholder="Full Name"]')[0]`, 'Test Lead', 'the name field');
  await page.fill(`within(est(), 'input[type=tel]')[0]`, '0400 000 000', 'the phone field');
  await page.fill(`within(est(), 'input[placeholder^="Suburb"]')[0]`, 'Subiaco', 'the suburb field');
  await page.click(next, 'Next Step (contact details)');
  await page.click(`textIn(est(), 'Get Quote', 'button')`, 'Get Quote');
  await page.click(`textIn(est(), 'MOST POPULAR', 'div')`, 'the Window Care package');
  if (flexible) await page.click(`textIn(est(), 'SUBMIT REQUEST', 'button')`, 'SUBMIT REQUEST');
};

const SCENARIOS = [
  {
    name: 'Contact page: a request that goes through counts once',
    mode: 'ok', sends: 1, expect: ['contact_page'],
    steps: async (page) => {
      await contactForm(page);
      await page.waitFor(`document.body.innerText.includes('Thanks!')`, 'the thank-you message');
    },
  },
  { name: 'Contact page: a request the network drops counts nothing', mode: 'fail', sends: 1, expect: [], steps: contactForm },
  { name: 'Contact page: a request the server turns down counts nothing', mode: 'no', sends: 1, expect: [], steps: contactForm },
  {
    name: 'Package form (pricing page): a request that goes through counts once',
    mode: 'ok', sends: 1, expect: ['package_modal'],
    steps: async (page) => {
      await page.go('/pricing');
      await page.click(`all('button').find((b) => /^Book .+ Package$/.test(b.textContent.trim()))`, 'a Book Package button');
      await page.fill(`within(pkgForm(), 'input[placeholder="Your Name"]')[0]`, 'Test Lead', 'the name field');
      await page.fill(`within(pkgForm(), 'input[name=phone]')[0]`, '0400 000 000', 'the phone field');
      await page.fill(`within(pkgForm(), 'input[placeholder="Your Suburb"]')[0]`, 'Subiaco', 'the suburb field');
      await page.click(`within(pkgForm(), '[type=submit]')[0]`, 'the submit button');
      await page.waitFor(`document.body.innerText.includes('Thank you!')`, 'the thank-you message');
    },
  },
  { name: 'Estimator, flexible dates: two sends count once', mode: 'ok', sends: 2, expect: ['pricing_estimator'], steps: estimator(true) },
  { name: 'Estimator, a set date: two sends count once', mode: 'ok', sends: 2, expect: ['pricing_estimator'], steps: estimator(false) },
  {
    name: 'Home page quick quote: counts once, with its name',
    mode: 'ok', sends: 1, expect: ['home_quick_quote'],
    steps: async (page) => {
      await page.go('/');
      await page.fill(`within(homeForm(), 'input[placeholder="Your Name"]')[0]`, 'Test Lead', 'the name field');
      await page.fill(`within(homeForm(), 'input[name=phone]')[0]`, '0400 000 000', 'the phone field');
      await page.fill(`within(homeForm(), 'input[placeholder="Your Suburb"]')[0]`, 'Subiaco', 'the suburb field');
      await page.click(`within(homeForm(), '[type=submit]')[0]`, 'the submit button');
      await page.waitFor(`document.body.innerText.includes('Quote Request Sent!')`, 'the sent message');
    },
  },
  {
    name: 'A tap on a phone number counts no quote',
    mode: 'ok', sends: 0, expect: [],
    steps: async (page) => {
      await page.go('/contact');
      await page.run(`document.addEventListener('click', (e) => { if (e.target.closest('a[href^="tel:"]')) e.preventDefault(); }, true);`);
      await page.click(`all('a[href^="tel:"]')[0]`, 'a phone link');
    },
  },
];

let failed = 0;
for (const sc of SCENARIOS) {
  const page = await openPage(sc.mode);
  let verdict;
  try {
    await sc.steps(page);
    await settle(page, sc.sends);
    const got = (await page.quotes()).map((e) => e.form_name ?? '(no form_name)');
    const want = sc.expect;
    const ok = page.sends === sc.sends && got.length === want.length && got.every((n, i) => n === want[i]) && !page.problems.length;
    verdict = ok
      ? `PASS  ${sc.name}: ${got.length ? got.join(', ') : 'no quote event'}`
      : `FAIL  ${sc.name}: expected ${sc.sends} send(s) and ${want.length ? want.join(', ') : 'no quote event'}; saw ${page.sends} send(s) and ${got.length ? got.join(', ') : 'no quote event'}${page.problems.length ? `; ${page.problems.join('; ')}` : ''}`;
    if (!ok) failed++;
  } catch (err) {
    failed++;
    verdict = `FAIL  ${sc.name}: ${err.message}${page.problems.length ? `; ${page.problems.join('; ')}` : ''}`;
  }
  if (page.leaks.length) {
    failed++;
    verdict += `\nFAIL  ${sc.name}: a request reached another site: ${[...new Set(page.leaks)].join(', ')}`;
  }
  console.log(verdict);
  await page.close();
}

await send('Browser.close').catch(() => {});
ws.close();
chrome.kill();
for (let i = 0; i < 10; i++) {
  try { rmSync(profile, { recursive: true, force: true }); break; } catch { await sleep(300); }
}
console.log(failed ? `\n${failed} check(s) failed.` : `\nAll ${SCENARIOS.length} checks passed.`);
process.exitCode = failed ? 1 : 0;
