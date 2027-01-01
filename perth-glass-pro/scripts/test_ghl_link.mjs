// Tests for lib/leads/ghl.ts, which puts each website enquiry into GoHighLevel. They run against a stand-in on this
// computer (ghl_standin.mjs), so nothing reaches the real CRM and nobody is emailed or texted.
//
//   node --test scripts/test_ghl_link.mjs        (Node 22.18 or later)
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, test } from 'node:test';
import { ghlIsOn, sendEnquiryToGhl } from '../lib/leads/ghl.ts';
import { KEY, PIPELINE, STAGES, startStandIn } from './ghl_standin.mjs';

const QUICK = { answerMs: 400, pauseMs: 20 };
const HOUR = 36e5;
const ago = (hours) => new Date(Date.now() - hours * HOUR).toISOString();
const jane = { name: 'Jane Smith', phone: '0491 570 156', suburb: 'Subiaco', formName: 'Contact Page - Main Form', sourceSummary: 'Direct Visit / Organic' };
const send = (lead) => sendEnquiryToGhl(lead, QUICK);
// The website runs on more than one server at times. A fresh copy of the code knows nothing of what another one saved.
let copies = 0;
const sendFromAnotherServer = async (lead) => (await import(`../lib/leads/ghl.ts?copy=${++copies}`)).sendEnquiryToGhl(lead, QUICK);

let crm;
beforeEach(async () => {
  crm = await startStandIn();
  Object.assign(process.env, { GHL_API_URL: crm.url, GHL_API_KEY: KEY, GHL_PIPELINE_ID: PIPELINE, GHL_NEW_LEAD_STAGE_ID: STAGES.newLeads });
});
afterEach(() => crm.stop());

describe('someone new', () => {
  test('becomes one customer with one job in New Leads', async () => {
    assert.deepEqual(await send({ ...jane, email: 'jane@example.com', serviceType: 'Solar Panel Cleaning' }), { ok: true });
    assert.equal(crm.contacts.length, 1);
    const { id, ...customer } = crm.contacts[0];
    assert.deepEqual(customer, {
      firstName: 'Jane', lastName: 'Smith', phone: '+61491570156', email: 'jane@example.com',
      city: 'Subiaco', state: 'WA', country: 'AU', source: 'Website: Contact Page - Main Form',
    });
    assert.equal(crm.jobs.length, 1);
    const [job] = crm.jobs;
    assert.equal(job.contactId, id);
    assert.equal(job.pipelineId, PIPELINE);
    assert.equal(job.pipelineStageId, STAGES.newLeads);
    assert.equal(job.status, 'open');
    assert.equal(job.name, 'Jane Smith: Solar Panel Cleaning');
    assert.equal(job.source, 'Website: Contact Page - Main Form');
    assert.deepEqual(job.fields, { lead_source: 'Website form', job_suburb: 'Subiaco', services_on_this_job: ['Solar Panel Cleaning'] });
  });

  test('has their message kept as a note on both the customer and the job', async () => {
    await send({ ...jane, message: 'Two storeys at the back <b>& a dog</b>', isUrgent: true, utmCampaign: 'Perth windows', utmTerm: 'window cleaner' });
    assert.equal(crm.notes.length, 1);
    assert.deepEqual(crm.notes[0].relations, [
      { objectKey: 'contact', recordId: crm.contacts[0].id }, { objectKey: 'opportunity', recordId: crm.jobs[0].id },
    ]);
    const { body } = crm.notes[0];
    assert.ok(body.includes('Two storeys at the back &lt;b&gt;&amp; a dog&lt;/b&gt;'), body);
    for (const part of ['Jane Smith', '0491 570 156', 'Subiaco', 'Contact Page - Main Form', 'Perth windows', 'window cleaner', 'Urgent']) {
      assert.ok(body.includes(part), `${part} is missing from: ${body}`);
    }
  });

  for (const [typed, saved] of [
    ['0491570156', '+61491570156'], ['(08) 6117 0456', '+61861170456'], ['6117 0456', '+61861170456'], ['491 570 156', '+61491570156'],
    ['1300 975 707', '+611300975707'], ['+61 491 570 156', '+61491570156'], ['61 491 570 156', '+61491570156'],
    ['00491 570 156', '+61491570156'], ['+61 (0)491 570 156', '+61491570156'], ['8 6117 0456', '+61861170456'], ['+0491 570 156', '+61491570156'], ['+ 61 0491 570 156', '+61491570156'], ['9117 0456', '+61891170456'],
    ['+65 6123 4567', '+6561234567'], ['12345678901', undefined],
  ]) {
    test(`phone typed as ${typed} is saved as ${saved ?? 'nothing, but kept in the note'}`, async () => {
      assert.deepEqual(await send({ ...jane, phone: typed }), { ok: true });
      assert.equal(crm.contacts[0].phone, saved);
      assert.ok(crm.notes[0].body.includes(typed));
    });
  }

  test('a form that fills the email box with words sends no email', async () => {
    assert.deepEqual(await send({ ...jane, email: 'No email provided (Quick Form)' }), { ok: true });
    assert.ok(!('email' in crm.contacts[0]));
    assert.ok(!crm.notes[0].body.includes('No email provided'));
  });

  test("the free trial's street address is saved as an address, not a suburb", async () => {
    await send({ ...jane, suburb: '12 Sample Street, Subiaco', serviceType: 'FREE TRIAL - 2 Windows', formName: 'Landing Page - Free Trial Form' });
    assert.equal(crm.contacts[0].address1, '12 Sample Street, Subiaco');
    assert.ok(!('city' in crm.contacts[0]));
    assert.equal(crm.jobs[0].fields.job_address, '12 Sample Street, Subiaco');
    assert.ok(!('job_suburb' in crm.jobs[0].fields));
    assert.equal(crm.jobs[0].name, 'Jane Smith: free trial');
  });

  test('nothing typed can add its own formatting to the note, and a very long message is cut', async () => {
    await send({ ...jane, suburb: '<img src=x>', formName: '<b>form</b>', serviceType: '<i>x</i>', message: 'm'.repeat(90000) });
    assert.doesNotMatch(crm.notes[0].body, /<(?!\/?b>|br>)|<b>form/);
  });

  test('a one-word name and a very long name both go in', async () => {
    assert.deepEqual(await send({ ...jane, name: 'Jane' }), { ok: true });
    assert.equal(crm.contacts[0].firstName, 'Jane');
    assert.ok(!('lastName' in crm.contacts[0]));
    assert.deepEqual(await send({ ...jane, phone: '0491570157', name: 'J'.repeat(400) }), { ok: true });
  });
});

describe('someone already in the CRM', () => {
  const before = { firstName: 'Janet', lastName: 'Jones', phone: '+61491570156', email: 'janet@example.com', city: 'Claremont' };

  test('same phone, other name and email: the customer is left exactly as they were, and gets a new job', async () => {
    const known = structuredClone(crm.addContact(before));
    assert.deepEqual(await send({ ...jane, email: 'jane@example.com' }), { ok: true });
    assert.deepEqual(crm.contacts, [known]);
    assert.equal(crm.called(/^(POST|PUT) \/contacts/).length, 0);
    assert.equal(crm.jobs.length, 1);
    assert.equal(crm.jobs[0].contactId, known.id);
    assert.equal(crm.jobs[0].name, 'Jane Smith: website enquiry');
    assert.ok(crm.notes[0].body.includes('jane@example.com'));
  });

  test('same email, new phone: the customer is left as they were, and the new phone is in the note', async () => {
    const known = structuredClone(crm.addContact(before));
    assert.deepEqual(await send({ ...jane, phone: '0491570999', email: 'Janet@Example.com' }), { ok: true });
    assert.deepEqual(crm.contacts, [known]);
    assert.equal(crm.jobs[0].contactId, known.id);
    assert.ok(crm.notes[0].body.includes('0491570999'));
  });

  test("another customer's new lead is never touched", async () => {
    const other = crm.addContact({ firstName: 'Omar', phone: '+61491570888' });
    const theirs = structuredClone(crm.addJob({ contactId: other.id, name: 'Omar: website enquiry', source: 'Website: Contact Page - Main Form' }));
    crm.addContact(before);
    await sendFromAnotherServer({ ...jane, serviceType: 'Gutter Cleaning' });
    assert.equal(crm.jobs.length, 2);
    assert.deepEqual(crm.jobs[0], theirs);
  });

  test('the phone decides first when the phone and email belong to two customers', async () => {
    crm.addContact({ firstName: 'Omar', email: 'omar@example.com', phone: '+61491570888' });
    const known = crm.addContact(before);
    await send({ ...jane, email: 'omar@example.com' });
    assert.equal(crm.jobs[0].contactId, known.id);
  });

  test('a job the office typed in today is left alone, and the website enquiry gets its own', async () => {
    const known = crm.addContact(before);
    const typed = structuredClone(crm.addJob({ contactId: known.id, name: 'Phone call, Claremont', monetaryValue: 350, fields: { storeys: 'Single Storey' } }));
    await send({ ...jane, storeys: 'double', priceEstimate: 499 });
    assert.equal(crm.jobs.length, 2);
    assert.deepEqual(crm.jobs[0], typed);
  });

  test('a lost enquiry from this morning stays lost, and the new one gets its own job', async () => {
    const known = crm.addContact(before);
    crm.addJob({ contactId: known.id, name: 'Janet: website enquiry', source: 'Website: Contact Page - Main Form', status: 'lost' });
    await send(jane);
    assert.equal(crm.jobs.length, 2);
    assert.equal(crm.jobs[0].status, 'lost');
  });

  test('a job already booked is left alone, and the new enquiry gets its own', async () => {
    const known = crm.addContact(before);
    const booked = structuredClone(crm.addJob({ contactId: known.id, name: 'Jan clean', pipelineStageId: STAGES.booked, monetaryValue: 279 }));
    await send({ ...jane, serviceType: 'Gutter Cleaning' });
    assert.equal(crm.jobs.length, 2);
    assert.deepEqual(crm.jobs[0], booked);
  });

  test('a new lead from over a day ago is left alone too', async () => {
    const known = crm.addContact(before);
    const old = structuredClone(crm.addJob({ contactId: known.id, name: 'Janet Jones: website enquiry', source: 'Website: Contact Page - Main Form', createdAt: ago(25) }));
    await send(jane);
    assert.equal(crm.jobs.length, 2);
    assert.deepEqual(crm.jobs[0], old);
  });
});

for (const [where, again] of [['the same server', send], ['another server', sendFromAnotherServer]]) describe(`the same person sending again within a day, on ${where}`, () => {
  test('the same form twice makes one customer, one job and two notes', async () => {
    await send(jane);
    await again(jane);
    assert.deepEqual([crm.contacts.length, crm.jobs.length, crm.notes.length], [1, 1, 2]);
  });

  test("the pricing estimator's three sends end as one job with the last package and price", async () => {
    await send({ ...jane, formName: 'Residential Estimator - Step 2 (Phone Capturing)' });
    assert.equal(crm.jobs[0].name, 'Jane Smith: website enquiry');
    const full = { ...jane, serviceType: 'Residential Window Cleaning', storeys: 'double', scope: 'int_ext', bedrooms: 4, condition: 'dirty' };
    await again({ ...full, selectedTier: 'standard', priceEstimate: 499, formName: 'Residential Estimator - Package Select' });
    await again({ ...full, selectedTier: 'premium', priceEstimate: 698.6, formName: 'Residential Estimator - Final Request', flexibleNotes: 'Any Friday' });
    assert.equal(crm.contacts.length, 1);
    assert.equal(crm.jobs.length, 1);
    const [job] = crm.jobs;
    assert.equal(job.name, 'Jane Smith: Residential Window Cleaning');
    assert.equal(job.monetaryValue, 698.6);
    assert.equal(job.pipelineStageId, STAGES.newLeads);
    assert.equal(job.fields.package, 'Detailed Clean');
    assert.equal(job.fields.storeys, 'Double Storey');
    assert.equal(job.fields.property_type, 'Residential');
    assert.equal(crm.notes.length, 3);
    for (const part of ['Window Revival', '$698.60 + GST', 'Any Friday', 'Inside and out', '4', 'dirty']) assert.ok(crm.notes[2].body.includes(part), part);
  });

  test('solar first, gutters later the same day: one job with both ticked', async () => {
    await send({ ...jane, serviceType: 'Solar Panel Cleaning' });
    await again({ ...jane, serviceType: 'Gutter Cleaning' });
    assert.equal(crm.jobs.length, 1);
    assert.deepEqual(crm.jobs[0].fields.services_on_this_job, ['Solar Panel Cleaning', 'Gutter Cleaning']);
  });

  test("a name and price the office typed on the job aren't replaced by a send that has none", async () => {
    await send({ ...jane, serviceType: 'Solar Panel Cleaning' });
    Object.assign(crm.jobs[0], { name: 'JOB-41 Smith', monetaryValue: 200 });
    await again({ ...jane, serviceType: 'Gutter Cleaning' });
    assert.equal(crm.jobs[0].name, 'JOB-41 Smith');
    assert.equal(crm.jobs[0].monetaryValue, 200);
  });

  test('the first lead source stays, and a job the office moved on gets no more changes', async () => {
    await send({ ...jane, gclid: 'abc' });
    await again(jane);
    assert.equal(crm.jobs[0].fields.lead_source, 'Google Ads');
    assert.ok(crm.called(/^PUT/).every(({ body }) => !('pipelineStageId' in body) && !('status' in body)));
    crm.jobs[0].pipelineStageId = STAGES.contacted;
    const moved = structuredClone(crm.jobs[0]);
    await again({ ...jane, serviceType: 'Gutter Cleaning' });
    assert.equal(crm.jobs.length, 2);
    assert.deepEqual(crm.jobs[0], moved);
  });
});

describe('sends only seconds apart', () => {
  const steps = [jane, { ...jane, selectedTier: 'standard', priceEstimate: 499 }, { ...jane, selectedTier: 'premium', priceEstimate: 699 }];
  const oneOfEach = () => {
    assert.deepEqual([crm.contacts.length, crm.jobs.length, crm.notes.length], [1, 1, 3]);
    assert.equal(crm.jobs[0].monetaryValue, 699);
  };

  test('a slow CRM, with the next send arriving before the last is saved: one job', async () => {
    crm.slowMs = 60;
    await Promise.all(steps.map(async (lead, i) => { await new Promise((r) => setTimeout(r, i * 30)); assert.deepEqual(await send(lead), { ok: true }); }));
    oneOfEach();
  });

  test("the CRM's search hasn't caught up yet: one job", async () => {
    crm.searchLagMs = 60_000;
    for (const lead of steps) assert.deepEqual(await send(lead), { ok: true });
    oneOfEach();
  });

  test('a mistyped number, which the CRM can\'t look up: still one customer and one job', async () => {
    for (const lead of steps) assert.deepEqual(await send({ ...lead, phone: '0491 570 15' }), { ok: true });
    oneOfEach();
  });

  test('two people who both type a made-up number stay two customers with a job each', async () => {
    await send({ ...jane, name: 'Alice Ray', phone: '00000000', email: 'alice@example.com' });
    await send({ ...jane, name: 'Bob Tan', phone: '00000000', email: 'bob@example.com' });
    assert.deepEqual(crm.contacts.map((c) => c.firstName), ['Alice', 'Bob']);
    assert.deepEqual(crm.jobs.map((j) => j.name), ['Alice Ray: website enquiry', 'Bob Tan: website enquiry']);
  });

  test("the CRM can't read the last job back: the search finds it, still one job", async () => {
    await send(jane);
    crm.fault(/GET \/opportunities\/job/, { status: 400 });
    assert.deepEqual(await send(jane), { ok: true });
    assert.deepEqual([crm.contacts.length, crm.jobs.length], [1, 1]);
  });

  test('the office deleted the job in between: the next send starts a new one', async () => {
    await send(jane);
    crm.jobs.length = 0;
    assert.deepEqual(await send(jane), { ok: true });
    assert.equal(crm.jobs.length, 1);
  });

  test('the office marked the job lost in between: it stays as it is, and the next send starts a new one', async () => {
    await send(jane);
    crm.jobs[0].status = 'lost';
    const lost = structuredClone(crm.jobs[0]);
    await send({ ...jane, priceEstimate: 499 });
    assert.equal(crm.jobs.length, 2);
    assert.deepEqual(crm.jobs[0], lost);
  });

  test('a failed send doesn\'t block the next one', async () => {
    crm.fault(/./, { status: 500, times: 2 });
    assert.equal((await send(jane)).ok, false);
    assert.deepEqual(await send(jane), { ok: true });
    assert.deepEqual([crm.contacts.length, crm.jobs.length], [1, 1]);
  });
});

describe('what the office sees on the job', () => {
  for (const [what, lead, expected] of [
    ['a Google ad click', { gclid: 'abc', sourceSummary: 'Google Ads (Paid Search)' }, 'Google Ads'],
    ['a Google ad click on an iPhone', { gbraid: 'abc' }, 'Google Ads'],
    ['a Facebook ad', { fbclid: 'abc', sourceSummary: 'Meta / Facebook Ads' }, 'Facebook'],
    ['an Instagram link', { referrer: 'https://l.instagram.com/', sourceSummary: 'Instagram Referral' }, 'Facebook'],
    ['ChatGPT', { referrer: 'https://chatgpt.com/', sourceSummary: 'Referral (chatgpt.com)' }, 'ChatGPT'],
    ['ChatGPT, by its link tag', { utmSource: 'chatgpt.com', sourceSummary: 'chatgpt.com' }, 'ChatGPT'],
    ['a Google search', { referrer: 'https://www.google.com/', sourceSummary: 'Google Organic Search' }, 'Organic'],
    ['a Bing search', { referrer: 'https://www.bing.com/', sourceSummary: 'Bing Organic Search' }, 'Organic'],
    ['a Bing ad, which has no choice of its own', { msclkid: 'abc', referrer: 'https://www.bing.com/', sourceSummary: 'Bing Ads (Paid Search)' }, 'Website form'],
    ['the Google profile', { utmSource: 'gbp', utmMedium: 'organic', sourceSummary: 'gbp / organic' }, 'Organic'],
    ['a direct visit', { referrer: 'Direct / None', sourceSummary: 'Direct Visit / Organic' }, 'Website form'],
    ['another website', { referrer: 'https://hipages.com.au/', sourceSummary: 'Hipages Referral' }, 'Website form'],
    ['a web address that only looks like Google', { referrer: 'https://notgoogle.example/', sourceSummary: 'Referral (notgoogle.example)' }, 'Website form'],
  ]) {
    test(`lead source for ${what}: ${expected}`, async () => {
      await send({ ...jane, ...lead });
      assert.equal(crm.jobs[0].fields.lead_source, expected);
    });
  }

  for (const [asked, services, property] of [
    ['Residential Window Cleaning', ['Residential Window Cleaning'], 'Residential'],
    ['Window Cleaning', ['Residential Window Cleaning'], undefined],
    ['Commercial Window Cleaning', ['Commercial Window Cleaning'], 'Commercial'],
    ['Commercial Cleaning & Office Janitorial Services', ['Commercial Cleaning'], 'Commercial'],
    ['Office Cleaning', ['Commercial Cleaning'], 'Commercial'],
    ['Commercial & Strata', undefined, 'Commercial'],
    ['Solar Panel Washing', ['Solar Panel Cleaning'], undefined],
    ['Gutter Cleaning', ['Gutter Cleaning'], undefined],
    ['Pressure Washing', ['Pressure Cleaning'], undefined],
    ['House Washing', ['Pressure Cleaning'], undefined],
    ['residential', undefined, undefined],
    ['General (Quick Form)', undefined, undefined],
    ['General Inquiry', undefined, undefined],
  ]) {
    test(`"${asked}" ticks ${services ?? 'nothing'}`, async () => {
      await send({ ...jane, serviceType: asked });
      assert.deepEqual(crm.jobs[0].fields.services_on_this_job, services);
      assert.equal(crm.jobs[0].fields.property_type, property);
      if (!services) assert.ok(crm.notes[0].body.includes(asked.replace('&', '&amp;')));
    });
  }

  test('a commercial enquiry says so in the job name, even when the exact service is unknown', async () => {
    await send({ ...jane, serviceType: 'Commercial & Strata' });
    assert.equal(crm.jobs[0].name, 'Jane Smith: Commercial & Strata');
  });

  for (const [tier, pack] of [['essential', 'Basic Wash'], ['Standard', 'Basic Wash'], ['Supreme', 'Detailed Clean'], ['premium', 'Detailed Clean'], ['something new', undefined]]) {
    test(`website package "${tier}" is ${pack ?? 'left blank'}`, async () => {
      await send({ ...jane, selectedTier: tier });
      assert.equal(crm.jobs[0].fields.package, pack);
      assert.match(crm.notes[0].body, new RegExp(tier === 'premium' ? 'Window Revival' : tier, 'i'));
    });
  }

  test("a package's \"from\" price goes in the note, not the job's value", async () => {
    await send({ ...jane, selectedTier: 'Standard', packagePrice: 'From $279', message: 'Selected Price: From $279 | Deep Track Restoration Add-On Requested' });
    assert.ok(!crm.jobs[0].monetaryValue);
    assert.ok(crm.notes[0].body.includes('From $279'));
    assert.ok(crm.notes[0].body.includes('Deep Track Restoration Add-On Requested'));
  });
});

describe('when something goes wrong', () => {
  let logged;
  const realError = console.error;
  beforeEach(() => { logged = []; console.error = (...a) => logged.push(a.join(' ')); });
  afterEach(() => { console.error = realError; });
  const nothingPrivate = () => assert.doesNotMatch(logged.join(' '), /Jane|Smith|0491|570|Subiaco|test-key/);

  test('without the settings it is off and calls nothing', async () => {
    for (const k of ['GHL_API_KEY', 'GHL_PIPELINE_ID', 'GHL_NEW_LEAD_STAGE_ID']) {
      const was = process.env[k];
      delete process.env[k];
      assert.equal(ghlIsOn(), false, k);
      process.env[k] = was;
    }
    assert.equal(ghlIsOn(), true);
  });

  test('a wrong key fails at once, without trying again', async () => {
    process.env.GHL_API_KEY = 'wrong';
    assert.deepEqual(await send(jane), { ok: false, reason: 'the access key was refused' });
    assert.equal(crm.calls.length, 1);
    nothingPrivate();
  });

  test('the CRM is down: it says so and never throws', async () => {
    await crm.stop();
    assert.deepEqual(await send(jane), { ok: false, reason: 'GoHighLevel did not answer' });
    nothingPrivate();
    crm = await startStandIn();
  });

  test('the CRM is too slow: it gives up in time', async () => {
    crm.fault(/./, { delay: 5000, times: 9 });
    const start = Date.now();
    assert.deepEqual(await send(jane), { ok: false, reason: 'GoHighLevel did not answer' });
    assert.ok(Date.now() - start < 2 * QUICK.answerMs + 500, `${Date.now() - start} ms`);
  });

  for (const [what, match, fault] of [
    ['the lookup', /search\/duplicate/, { status: 500 }], ['the new customer', /POST \/contacts/, { status: 503 }],
    ['the new job', /POST \/opportunities/, { status: 500 }], ['the note', /POST \/notes/, { status: 502 }],
    ['too many calls at once', /GET \/contacts/, { status: 429 }],
  ]) {
    test(`one hiccup on ${what}: the second try finishes with one customer, one job and one note`, async () => {
      crm.fault(match, fault);
      assert.deepEqual(await send(jane), { ok: true });
      assert.deepEqual([crm.contacts.length, crm.jobs.length, crm.notes.length], [1, 1, 1]);
    });
  }

  test('each call is slow but answers: saved once, with one note', async () => {
    crm.slowMs = 150; // five calls, 750 ms in all, with 400 ms allowed for each
    assert.deepEqual(await send(jane), { ok: true });
    assert.deepEqual([crm.contacts.length, crm.jobs.length, crm.notes.length], [1, 1, 1]);
  });

  for (const [what, match] of [['customer', /POST \/contacts/], ['job', /POST \/opportunities/]]) {
    test(`the ${what} was saved but the answer never came: the second try makes no copy`, async () => {
      crm.fault(match, { delay: 1000 });
      assert.deepEqual(await send(jane), { ok: true });
      assert.deepEqual([crm.contacts.length, crm.jobs.length], [1, 1]);
    });
  }

  test("the note fails once while the CRM's search runs behind: still one job", async () => {
    crm.searchLagMs = 10_000;
    crm.fault(/POST \/notes/, { status: 502 });
    assert.deepEqual(await send(jane), { ok: true });
    assert.deepEqual([crm.contacts.length, crm.jobs.length, crm.notes.length], [1, 1, 1]);
  });

  test('someone else added the customer a moment earlier: the job goes on that customer', async () => {
    const real = crm.contacts.find.bind(crm.contacts);
    let looks = 0;
    crm.contacts.find = (f) => (++looks === 1 ? undefined : real(f));
    crm.addContact({ firstName: 'Jane', phone: '+61491570156' });
    assert.deepEqual(await send(jane), { ok: true });
    assert.equal(crm.contacts.length, 1);
    assert.equal(crm.jobs[0].contactId, crm.contacts[0].id);
  });

  test('a job the CRM refuses is reported, without the customer\'s details in the log', async () => {
    crm.fault(/POST \/opportunities/, { status: 422, times: 9 });
    assert.deepEqual(await send(jane), { ok: false, reason: 'GoHighLevel refused it (422)' });
    nothingPrivate();
  });
});
