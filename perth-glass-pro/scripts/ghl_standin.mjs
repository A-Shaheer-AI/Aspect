// A stand-in for the parts of GoHighLevel's API that lib/leads/ghl.ts uses, for tests on your own computer.
// It follows the published v4 rules (marketplace.gohighlevel.com/docs), and is strict where GoHighLevel is:
// a wrong key, a missing version, an empty email or a locationId is refused, and a second customer with the same
// phone or email is refused. It keeps everything in memory and sends nothing anywhere.
import { createServer } from 'node:http';

export const KEY = 'test-key';
export const PIPELINE = 'pipeline-1';
export const STAGES = { newLeads: 'stage-new', contacted: 'stage-contacted', booked: 'stage-booked' };
// The job boxes that exist in the CRM, by key. Any other key is ignored, as the docs say.
const JOB_FIELDS = new Set(['lead_source', 'job_suburb', 'job_address', 'services_on_this_job', 'package', 'storeys', 'property_type']);

let n = 0; // across every stand-in in a run, so an id is never used twice, as in the real one

export async function startStandIn(port = 0) {
  // searchLagMs: how long a new job stays out of search results, as in a CRM whose search runs a little behind.
  // slowMs: how long every call takes.
  const crm = { contacts: [], jobs: [], notes: [], calls: [], faults: [], searchLagMs: 0, slowMs: 0 };
  const id = (kind) => `${kind}-${++n}`;
  crm.addContact = (c) => { const made = { id: id('contact'), ...c }; crm.contacts.push(made); return made; };
  crm.addJob = (j) => {
    const made = { id: id('job'), pipelineId: PIPELINE, pipelineStageId: STAGES.newLeads, status: 'open', monetaryValue: 0, createdAt: new Date().toISOString(), fields: {}, ...j };
    crm.jobs.push(made);
    return made;
  };
  // The next `times` calls that match answer with `status`, or only after `delay` ms. `saves` still does the work.
  crm.fault = (match, { status, delay, times = 1, saves = false }) => crm.faults.push({ match, status, delay, times, saves });
  crm.called = (match) => crm.calls.filter((c) => match.test(c.line));

  const shown = ({ fields, ...job }) => ({
    ...job,
    customFields: Object.entries(fields).map(([k, v]) => Array.isArray(v)
      ? { id: `field-${k}`, type: 'array', fieldValueArray: v }
      : { id: `field-${k}`, type: 'string', fieldValueString: v }),
  });

  const answer = (method, url, body) => {
    const path = url.pathname;
    const q = url.searchParams;
    if ('locationId' in body || q.has('locationId')) return [422, { message: 'locationId should not exist' }];
    if (method === 'GET' && path === '/contacts/search/duplicate') {
      const found = crm.contacts.find((c) => (q.get('number') && c.phone === q.get('number'))
        || (q.get('email') && c.email?.toLowerCase() === q.get('email').toLowerCase()));
      return [200, { contact: found ?? null }];
    }
    if (method === 'POST' && path === '/contacts') {
      for (const k of ['email', 'phone', 'country']) if (body[k] === '') return [422, { message: `${k} must not be empty` }];
      if (body.phone && !/^\+(61([2-478]\d{8}|1[38]00\d{6})|(?!61)[1-9]\d{7,14})$/.test(body.phone)) return [422, { message: 'phone must be a valid phone number' }];
      if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) return [422, { message: 'email must be an email' }];
      if (crm.contacts.some((c) => (body.phone && c.phone === body.phone) || (body.email && c.email === body.email))) {
        return [400, { message: 'This location does not allow duplicated contacts.' }];
      }
      return [201, { contact: crm.addContact(body) }];
    }
    if (method === 'GET' && path === '/opportunities/search') {
      const list = crm.jobs.filter((j) => (!q.get('contactId') || j.contactId === q.get('contactId'))
        && (!q.get('pipelineId') || j.pipelineId === q.get('pipelineId'))
        && (!q.get('pipelineStageId') || j.pipelineStageId === q.get('pipelineStageId'))
        && (!q.get('status') || j.status === q.get('status'))
        && Date.now() - Date.parse(j.createdAt) >= crm.searchLagMs)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .map(shown);
      return [200, { opportunities: list, meta: { total: list.length } }];
    }
    const job = crm.jobs.find((j) => path === `/opportunities/${j.id}`);
    if (method === 'GET' && job) { // one job on its own gives its boxes in another shape than the search does
      const { fields, ...rest } = job;
      return [200, { opportunity: { ...rest, customFields: Object.entries(fields).map(([k, fieldValue]) => ({ id: `field-${k}`, fieldValue })) } }];
    }
    if ((method === 'POST' && path === '/opportunities/') || (method === 'PUT' && job)) {
      if (method === 'POST') for (const k of ['pipelineId', 'name', 'status']) if (!body[k]) return [422, { message: `${k} is required` }];
      if (body.name?.length > 255) return [422, { message: 'name is too long' }];
      if ('monetaryValue' in body && !(typeof body.monetaryValue === 'number' && body.monetaryValue >= 0)) return [422, { code: 'OPPORTUNITY_MONETARY_VALUE_INVALID' }];
      const { customFields = [], ...rest } = body;
      const fields = Object.fromEntries(customFields.filter((f) => JOB_FIELDS.has(f.key) && f.fieldValue !== undefined).map((f) => [f.key, f.fieldValue]));
      if (job) { Object.assign(job, rest); Object.assign(job.fields, fields); return [200, { opportunity: job }]; }
      return [201, { opportunity: crm.addJob({ ...rest, fields }) }];
    }
    if (method === 'POST' && path === '/notes/') {
      if (!body.body || body.body.length > 65000 || !body.relations?.length) return [422, { message: 'body and relations are required' }];
      const note = { id: id('note'), ...body };
      crm.notes.push(note);
      return [201, note];
    }
    return [404, { message: `The stand-in has no ${method} ${path}` }];
  };

  const server = createServer((req, res) => {
    let text = '';
    req.on('data', (d) => { text += d; });
    req.on('end', async () => {
      const url = new URL(req.url, 'http://localhost');
      const body = text ? JSON.parse(text) : {};
      const line = `${req.method} ${url.pathname}`;
      crm.calls.push({ line, query: Object.fromEntries(url.searchParams), body, at: Date.now() });
      const fault = crm.faults.find((f) => f.times > 0 && f.match.test(line));
      if (fault) fault.times--;
      let reply = null;
      if (!fault || fault.saves || !fault.status) {
        reply = req.headers.authorization !== `Bearer ${KEY}` ? [401, { message: 'Invalid Private Integration token' }]
          : req.headers.version !== 'v4' ? [400, { message: 'version header is invalid' }]
          : answer(req.method, url, body);
      }
      if (crm.slowMs) await new Promise((r) => setTimeout(r, crm.slowMs));
      if (fault?.delay) await new Promise((r) => setTimeout(r, fault.delay));
      if (fault?.status) reply = [fault.status, { message: 'stand-in fault' }];
      res.writeHead(reply[0], { 'content-type': 'application/json' });
      res.end(JSON.stringify(reply[1]));
    });
  });
  await new Promise((r) => server.listen(port, '127.0.0.1', r));
  crm.url = `http://127.0.0.1:${server.address().port}`;
  crm.stop = () => new Promise((r) => { server.closeAllConnections(); server.close(r); });
  return crm;
}
