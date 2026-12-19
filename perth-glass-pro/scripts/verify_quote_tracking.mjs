// Checks that the quote forms count a quote request once, and only when it really went through. It fills in the
// contact form, the package form, the pricing estimator (with flexible dates and with a set date) and the home page
// quick quote in headless Chrome, then reads the page's dataLayer:
// - a successful send puts exactly one `quote_request_complete` in the dataLayer, with the form's form_name;
// - a send that fails, or that the server turns down, puts none;
// - the estimator counts once, although it sends the visitor's details twice;
// - the estimator's package cards work from a keyboard: each takes focus, and Enter or Space picks it;
// - a tap on a phone number adds no quote event;
// - the three old pages (/gutter-cleaning, /pressure-cleaning, /solar-cleaning) redirect permanently to their service
//   page with old_page set, keeping any other parameter such as an ad's gclid.
//
// It sends no lead: every send is marked as a bot send on its way out (the `honeypot` / `website` field the server
// already checks), so the server answers "sent" and emails no one. Any other send to the site is stopped. The browser
// can reach only the local site, so Tag Manager, Analytics, Ads, Clarity and Opinly receive nothing.
//
// Run it against a local production build (`npm run build && npm start`). It needs Node 22 or later and Google
// Chrome (set CHROME_PATH if Chrome isn't in the usual place).
//
//   node scripts/verify_quote_tracking.mjs [base URL, default http://localhost:3000]
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BASE = (process.argv[2] || 'http://localhost:3000').replace(/\/$/, '');
const HOST = new URL(BASE).hostname;
if (!['localhost', '127.0.0.1', '[::1]'].includes(HOST)) {
  console.error(`Run this against a local build only, not ${HOST}.`);
  process.exit(2);
}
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
if (typeof WebSocket !== 'function') {
  console.error('This script needs Node 22 or later.');
  process.exit(2);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Headless Chrome with no proxy and every host but this site unresolvable. Each page also stops any request to
// another host before it leaves (see openPage), so nothing depends on the machine's network settings.
const profile = mkdtempSync(join(tmpdir(), 'quote-tracking-'));
const chrome = spawn(CHROME, [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-proxy-server',
  '--no-first-run', '--no-default-browser-check', `--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE ${HOST}`,
  'about:blank',
], { stdio: 'ignore' });
const cleanUp = async () => {
  chrome.kill();
  for (let i = 0; i < 10; i++) {
    try { rmSync(profile, { recursive: true, force: true }); break; } catch { await sleep(300); }
  }
};

let failed = 0;
let total = 0;
let ws;
try {
  let wsPath;
  for (let i = 0; i < 100 && !wsPath; i++) {
    await sleep(150);
    try {
      const [port, path] = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').trim().split('\n');
      wsPath = `ws://127.0.0.1:${port}${path}`;
    } catch {}
  }
  if (!wsPath) throw new Error('Chrome did not start.');

  // A small DevTools client: one browser connection, one session per page.
  ws = new WebSocket(wsPath);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('could not connect to Chrome')); });
  let nextId = 0;
  let closed = false;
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
  ws.onclose = () => {
    closed = true;
    for (const { rej } of pending.values()) rej(new Error('Chrome closed the connection'));
    pending.clear();
  };
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
    if (closed) return rej(new Error('Chrome closed the connection'));
    const id = ++nextId;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });

  // Marks a lead send as a bot send, or returns null if the body isn't one we can read (and then it is stopped).
  // The site's only server action is sendLeadEmail, which takes one object; /api/quote takes a JSON object.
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
  const openPage = async (mode) => {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const s = (m, p) => send(m, p, sessionId);
    const page = { sends: 0, answered: 0, leaks: [], problems: [] };
    const leadIds = new Set();
    const onMessage = async (msg) => {
      if (msg.sessionId !== sessionId) return;
      try {
        if (msg.method === 'Network.responseReceived') {
          const u = new URL(msg.params.response.url);
          if (/^(https?|wss?):$/.test(u.protocol) && u.hostname !== HOST) page.leaks.push(u.host);
        }
        if ((msg.method === 'Network.loadingFinished' || msg.method === 'Network.loadingFailed') && leadIds.has(msg.params.requestId)) {
          leadIds.delete(msg.params.requestId);
          page.answered++;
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
        if (url.hostname !== HOST) return s('Fetch.failRequest', { requestId: p.requestId, errorReason: 'BlockedByClient' });
        if (['GET', 'HEAD', 'OPTIONS'].includes(p.request.method)) return s('Fetch.continueRequest', { requestId: p.requestId });
        const isApi = url.pathname === '/api/quote';
        const isAction = Object.keys(p.request.headers).some((h) => h.toLowerCase() === 'next-action');
        const body = p.request.postData
          ?? (p.request.postDataEntries || []).map((e) => Buffer.from(e.bytes || '', 'base64').toString('utf8')).join('');
        const marked = isApi || isAction ? markAsBot(body, isApi) : null;
        if (marked === null) {
          // Never let an unmarked send through: it could reach the real inbox.
          page.problems.push(`a ${p.request.method} to ${url.pathname} wasn't a lead send this script can mark, so it was stopped`);
          return s('Fetch.failRequest', { requestId: p.requestId, errorReason: 'Aborted' });
        }
        page.sends++;
        if (p.networkId) leadIds.add(p.networkId);
        if (mode === 'fail') return s('Fetch.failRequest', { requestId: p.requestId, errorReason: 'ConnectionFailed' });
        return s('Fetch.continueRequest', {
          requestId: p.requestId, postData: Buffer.from(marked).toString('base64'), interceptResponse: mode === 'no',
        });
      } catch (err) {
        page.problems.push(err.message);
      }
    };
    listeners.add(onMessage);
    page.close = async () => {
      listeners.delete(onMessage);
      await send('Target.closeTarget', { targetId }).catch(() => {});
    };
    await s('Network.enable');
    await s('Page.enable');
    await s('Fetch.enable', { patterns: [{ urlPattern: '*', requestStage: 'Request' }] });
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
    // A real key press, sent by the browser to whatever has focus, as a keyboard user's would be.
    page.press = async (key) => {
      const k = key === 'Space'
        ? { key: ' ', code: 'Space', windowsVirtualKeyCode: 32, text: ' ' }
        : { key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: '\r' };
      await s('Input.dispatchKeyEvent', { type: 'keyDown', ...k });
      await s('Input.dispatchKeyEvent', { type: 'keyUp', key: k.key, code: k.code, windowsVirtualKeyCode: k.windowsVirtualKeyCode });
    };
    page.fill = (code, value, what) => waitFor(code, what).then(() => run(`setValue(${code}, ${JSON.stringify(value)});`));
    page.quotes = () => run('return quotes();');
    return page;
  };

  // Waits until the page has dealt with every reply: each lead send answered, then the outcome the visitor sees
  // (a thank-you or an error), then a moment for anything that runs after it.
  const settle = async (page, sends, outcome) => {
    for (const end = Date.now() + 20000; (page.sends < sends || page.answered < page.sends) && Date.now() < end;) await sleep(200);
    if (outcome) await page.waitFor(`document.body.innerText.includes(${JSON.stringify(outcome)})`, `"${outcome}" on the page`);
    await sleep(1000);
  };

  const contactForm = async (page) => {
    await page.go('/contact');
    for (const [id, v] of [['name', 'Test Lead'], ['email', 'test@example.com'], ['phone', '0400 000 000'], ['suburb', 'Subiaco']]) {
      await page.fill(`document.getElementById('${id}')`, v, `the contact form's ${id} field`);
    }
    await page.click(`byText('Send My Request', 'button')`, 'the Send My Request button');
  };

  // The estimator's steps: dates, contact details (the first send), the home, a package (the second send if a date
  // was set), then for flexible dates the final request (the second send). The package is picked from the keyboard:
  // the Window Care card takes focus like a button, then Enter (a set date) or Space (flexible dates) picks it. With a
  // set date, Enter goes twice in a row, as an impatient visitor would: the package must still be sent only once.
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
    const card = `textIn(est(), 'MOST POPULAR', '[role=button]')`;
    await page.waitFor(card, 'the Window Care package card, as a button');
    await page.run(`(${card}).focus();`);
    await page.waitFor(`document.activeElement === (${card}) && document.activeElement.tabIndex === 0`, 'the Window Care card to take keyboard focus');
    await page.press(flexible ? 'Space' : 'Enter');
    if (!flexible) await page.press('Enter');
    if (flexible) await page.click(`textIn(est(), 'SUBMIT REQUEST', 'button')`, 'SUBMIT REQUEST');
  };

  const SCENARIOS = [
    { name: 'Contact page: a request that goes through counts once', mode: 'ok', sends: 1, outcome: 'Thanks!', expect: ['contact_page'], steps: contactForm },
    { name: 'Contact page: a request the network drops counts nothing', mode: 'fail', sends: 1, outcome: 'Something went wrong', expect: [], steps: contactForm },
    { name: 'Contact page: a request the server turns down counts nothing', mode: 'no', sends: 1, outcome: 'Something went wrong', expect: [], steps: contactForm },
    {
      name: 'Package form (pricing page): a request that goes through counts once',
      mode: 'ok', sends: 1, outcome: 'Thank you!', expect: ['package_modal'],
      steps: async (page) => {
        await page.go('/pricing');
        await page.click(`all('button').find((b) => /^Book .+ Package$/.test(b.textContent.trim()))`, 'a Book Package button');
        await page.fill(`within(pkgForm(), 'input[placeholder="Your Name"]')[0]`, 'Test Lead', 'the name field');
        await page.fill(`within(pkgForm(), 'input[name=phone]')[0]`, '0400 000 000', 'the phone field');
        await page.fill(`within(pkgForm(), 'input[placeholder="Your Suburb"]')[0]`, 'Subiaco', 'the suburb field');
        await page.click(`within(pkgForm(), '[type=submit]')[0]`, 'the submit button');
      },
    },
    { name: 'Estimator, flexible dates, package picked with Space: two sends count once', mode: 'ok', sends: 2, outcome: 'Request Sent!', expect: ['pricing_estimator'], steps: estimator(true) },
    { name: 'Estimator, a set date, package picked with Enter pressed twice: two sends count once', mode: 'ok', sends: 2, outcome: 'Select Your Slot:', expect: ['pricing_estimator'], steps: estimator(false) },
    {
      name: 'Home page quick quote: counts once, with its name',
      mode: 'ok', sends: 1, outcome: 'Quote Request Sent!', expect: ['home_quick_quote'],
      steps: async (page) => {
        await page.go('/');
        await page.fill(`within(homeForm(), 'input[placeholder="Your Name"]')[0]`, 'Test Lead', 'the name field');
        await page.fill(`within(homeForm(), 'input[name=phone]')[0]`, '0400 000 000', 'the phone field');
        await page.fill(`within(homeForm(), 'input[placeholder="Your Suburb"]')[0]`, 'Subiaco', 'the suburb field');
        await page.click(`within(homeForm(), '[type=submit]')[0]`, 'the submit button');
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
  const OLD_PAGES = [
    ['/gutter-cleaning', '/services/gutter-cleaning'],
    ['/pressure-cleaning', '/services/pressure-washing'],
    ['/solar-cleaning', '/services/solar-panel-washing'],
  ];
  total = SCENARIOS.length + OLD_PAGES.length;

  for (const sc of SCENARIOS) {
    const page = await openPage(sc.mode);
    let verdict;
    try {
      await sc.steps(page);
      await settle(page, sc.sends, sc.outcome);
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
    } finally {
      await page.close();
    }
    if (page.leaks.length) {
      failed++;
      verdict += `\nFAIL  ${sc.name}: a request reached another site: ${[...new Set(page.leaks)].join(', ')}`;
    }
    console.log(verdict);
  }
  // The old pages: a permanent redirect that marks the visit and keeps the visitor's own parameters.
  for (const [old, page] of OLD_PAGES) {
    const r = await fetch(`${BASE}${old}?gclid=verify-test`, { redirect: 'manual' });
    const to = new URL(r.headers.get('location') || '/', BASE);
    const ok = [301, 308].includes(r.status) && to.pathname === page
      && to.searchParams.get('old_page') === old.slice(1) && to.searchParams.get('gclid') === 'verify-test';
    if (!ok) failed++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  Old page ${old}: answers ${r.status} to ${to.pathname}${to.search}`);
  }
  await send('Browser.close').catch(() => {});
} catch (err) {
  failed++;
  console.error(`FAIL  the run stopped: ${err.message}`);
} finally {
  ws?.close();
  await cleanUp();
}

console.log(failed ? `\n${failed} check(s) failed.` : `\nAll ${total} checks passed.`);
process.exitCode = failed ? 1 : 0;
