/**
 * Puts a website enquiry into GoHighLevel: the customer, a job in New Leads, and a note with everything they typed.
 *
 * - Someone already in GHL (same phone or email) is left exactly as they are. They only get a new job and a note.
 * - The same person sending again within a day, before the office has moved the job on, stays on one job. The pricing
 *   estimator needs this: it sends up to three times, seconds apart.
 * - It is off until GHL_API_KEY, GHL_PIPELINE_ID and GHL_NEW_LEAD_STAGE_ID are set on the server. The key is a
 *   private integration made in the GHL sub-account, allowed to: view and edit contacts, view and edit
 *   opportunities, and edit notes.
 *
 * Tests: node --test scripts/test_ghl_link.mjs
 */
import type { LeadEmailData } from "@/app/actions/send-email";

type Json = Record<string, unknown>;
export type GhlResult = { ok: true } | { ok: false; reason: string };

const DAY_MS = 24 * 60 * 60 * 1000;
const SERVICES = [
    "Residential Window Cleaning", "Commercial Window Cleaning", "Commercial Cleaning",
    "Solar Panel Cleaning", "Gutter Cleaning", "Pressure Cleaning",
];
const NO_SERVICE = "website enquiry";
const FROM_WEBSITE = "Website: "; // starts the source of every customer and job made here

const settings = () => ({
    key: process.env.GHL_API_KEY,
    pipelineId: process.env.GHL_PIPELINE_ID,
    stageId: process.env.GHL_NEW_LEAD_STAGE_ID,
});

export function ghlIsOn(): boolean {
    return Object.values(settings()).every(Boolean);
}

/** Says what went wrong in our own words, so no customer detail from GHL's answer reaches the log. */
class GhlError extends Error {
    readonly status?: number;
    constructor(reason: string, status?: number) {
        super(reason);
        this.status = status;
    }
    get worthAnotherTry(): boolean {
        return this.status === undefined || this.status === 429 || this.status >= 500;
    }
}

async function ask(answerMs: number, method: string, path: string, body?: Json): Promise<Json> {
    let res: Response;
    let answer: unknown;
    try {
        res = await fetch((process.env.GHL_API_URL || "https://services.leadconnectorhq.com") + path, {
            method,
            headers: {
                Authorization: `Bearer ${settings().key}`,
                Version: "v4",
                Accept: "application/json",
                ...(body ? { "Content-Type": "application/json" } : {}),
            },
            body: body && JSON.stringify(body),
            cache: "no-store",
            signal: AbortSignal.timeout(answerMs),
        });
        answer = res.ok ? await res.json() : null;
    } catch {
        throw new GhlError("GoHighLevel did not answer");
    }
    if (res.status === 401 || res.status === 403) throw new GhlError("the access key was refused", res.status);
    if (!res.ok) throw new GhlError(`GoHighLevel refused it (${res.status})`, res.status);
    return answer as Json;
}

/** Drops blanks, because GHL refuses an empty email or phone. */
const filled = <T extends Json>(values: T) =>
    Object.fromEntries(Object.entries(values).filter(([, v]) => v !== undefined && v !== null && v !== "")) as Partial<T>;

/**
 * A phone number the way GHL stores it: +61 for an Australian one, and a number without an area code is a Perth one.
 * GHL refuses a number it can't read, so a mistyped one is left off the customer. It's still in the note.
 */
function phoneForGhl(typed: string): string | undefined {
    const digits = typed.replace(/\D/g, "");
    if (/^\s*\+/.test(typed) && !/^(61|0)/.test(digits)) return `+${digits}`;
    const national = digits.replace(/^(00)?(61)?0*/, "");
    if (/^([2-478]\d{8}|1[38]00\d{6})$/.test(national)) return `+61${national}`;
    return /^[69]\d{7}$/.test(digits) ? `+618${digits}` : undefined;
}

const emailForGhl = (typed = "") => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(typed.trim()) ? typed.trim() : undefined);

function serviceFor(asked: string): string | undefined {
    if (/solar/i.test(asked)) return "Solar Panel Cleaning";
    if (/gutter/i.test(asked)) return "Gutter Cleaning";
    if (/pressure|house washing/i.test(asked)) return "Pressure Cleaning";
    if (/commercial|office/i.test(asked)) {
        if (/window/i.test(asked)) return "Commercial Window Cleaning";
        return /cleaning/i.test(asked) ? "Commercial Cleaning" : undefined;
    }
    return /window/i.test(asked) ? "Residential Window Cleaning" : undefined;
}

function propertyTypeFor(asked: string): string | undefined {
    if (/commercial|office|strata/i.test(asked)) return "Commercial";
    return /residential window/i.test(asked) ? "Residential" : undefined;
}

/** The website's package names, and the choice each one is in GHL. */
function packageFor(tier = ""): { name: string; choice?: string } {
    if (/essential/i.test(tier)) return { name: "Essential", choice: "Basic Wash" };
    if (/standard/i.test(tier)) return { name: "Standard", choice: "Basic Wash" };
    if (/supreme/i.test(tier)) return { name: "Supreme", choice: "Detailed Clean" };
    if (/premium|revival/i.test(tier)) return { name: "Window Revival", choice: "Detailed Clean" };
    return { name: tier };
}

function storeysFor(storeys = ""): string | undefined {
    if (/single/i.test(storeys)) return "Single Storey";
    return /double/i.test(storeys) ? "Double Storey" : undefined;
}

function leadSourceFor(lead: LeadEmailData): string {
    let host = "";
    try {
        host = new URL(lead.referrer || "").hostname.toLowerCase();
    } catch {
        // "Direct / None" and the like: there was no page before this one
    }
    const from = (...names: string[]) => names.some((n) => `.${host}`.includes(`.${n}.`));
    const words = `${lead.utmSource || ""} ${lead.sourceSummary || ""}`.toLowerCase();

    if (lead.gclid || lead.gbraid || lead.wbraid || words.includes("google ads")) return "Google Ads";
    if (lead.fbclid || from("facebook", "instagram") || /\b(facebook|instagram|meta)\b/.test(words)) return "Facebook";
    if (from("chatgpt", "openai", "perplexity", "claude") || /\b(chatgpt|openai|perplexity|claude)\b/.test(words)) return "ChatGPT";
    if (lead.utmMedium === "organic" || (!lead.msclkid && from("google", "bing", "yahoo", "duckduckgo"))) return "Organic";
    return "Website form";
}

const escapeHtml = (text: unknown) =>
    String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Everything they typed, for the office to read on the customer and on the job. */
function noteFor(lead: LeadEmailData, form: string, leadSource: string): string {
    const email = emailForGhl(lead.email);
    const scope = /int|inside|both/i.test(lead.scope || "") ? "Inside and out" : lead.scope && "Outside only";
    const lines = {
        Name: lead.name,
        Phone: lead.phone,
        Email: email,
        "Suburb or address": lead.suburb,
        "Asked for": lead.serviceType,
        Package: packageFor(lead.selectedTier).name,
        "Package price shown": lead.packagePrice,
        "Website estimate": lead.priceEstimate && `$${Number(lead.priceEstimate).toFixed(2)} + GST, not a quote`,
        Urgent: lead.isUrgent && "Yes",
        Storeys: storeysFor(lead.storeys) || lead.storeys,
        Windows: scope,
        Bedrooms: lead.bedrooms,
        Condition: lead.condition,
        Message: lead.message,
        "When it suits": [lead.preferredDate, lead.flexibleNotes].filter(Boolean).join(". "),
        Form: form,
        "Came from": lead.sourceSummary || leadSource,
        Campaign: lead.utmCampaign,
        "Searched for": lead.utmTerm,
    };
    const typed = Object.entries(lines).filter(([, v]) => v).map(([k, v]) => `<b>${k}:</b> ${escapeHtml(v)}`);
    return ["<b>Website enquiry</b>", ...typed].join("<br>").slice(0, 60000);
}

async function findCustomer(answerMs: number, phone?: string, email?: string): Promise<string | undefined> {
    for (const [by, value] of [["number", phone], ["email", email]]) {
        if (!value) continue;
        const { contact } = await ask(answerMs, "GET", `/contacts/search/duplicate?${by}=${encodeURIComponent(value)}`);
        if (contact) return (contact as Json).id as string;
    }
}

/** A job this website made in the last day that the office hasn't moved yet. Only such a job is ever added to. */
function isOpenEnquiry(job: Json): boolean {
    return job.status === "open"
        && job.pipelineStageId === settings().stageId
        && String(job.source).startsWith(FROM_WEBSITE)
        && Date.now() - Date.parse(String(job.createdAt)) < DAY_MS;
}

async function searchOpenEnquiry(answerMs: number, contactId: string): Promise<Json | undefined> {
    const { pipelineId, stageId } = settings();
    const query = new URLSearchParams({ contactId, pipelineId: pipelineId!, pipelineStageId: stageId!, status: "open" });
    const { opportunities } = await ask(answerMs, "GET", `/opportunities/search?${query}`);
    return (opportunities as Json[]).find(isOpenEnquiry);
}

async function readOpenEnquiry(answerMs: number, jobId: string): Promise<Json | undefined> {
    try {
        const { opportunity } = await ask(answerMs, "GET", `/opportunities/${jobId}`);
        return isOpenEnquiry(opportunity as Json) ? (opportunity as Json) : undefined;
    } catch (error) {
        // 404: the office deleted it. GHL also uses 400 for some faults of its own. Either way, search instead.
        if ([400, 404].includes((error as GhlError).status!)) return undefined;
        throw error;
    }
}

/** The services already ticked on a job: the one box whose ticks are all services. */
function tickedServices(job?: Json): string[] {
    const boxes = ((job?.customFields as Json[] | undefined) ?? []).map((f) => f.fieldValueArray ?? f.fieldValue);
    return (boxes.find((v) => Array.isArray(v) && v.length && v.every((s) => SERVICES.includes(s))) as string[]) ?? [];
}

type Done = { contactId?: string; jobId?: string };

/** One go at it. `done` remembers what was saved, so a second go carries on instead of starting again. */
async function save(lead: LeadEmailData, done: Done, lastJobId: string | undefined, answerMs: number) {
    const { pipelineId, stageId } = settings();
    const name = lead.name.trim();
    const asked = lead.serviceType || "";
    const place = lead.suburb?.trim();
    const form = lead.formName || lead.quoteType || "Website form";
    const leadSource = leadSourceFor(lead);
    const isFreeTrial = /free trial/i.test(`${asked} ${form}`); // its "suburb" box asks for the street address

    let same = lastJobId && !done.jobId ? await readOpenEnquiry(answerMs, lastJobId) : undefined;
    if (same) done.contactId = same.contactId as string;

    if (!done.contactId) {
        const phone = phoneForGhl(lead.phone);
        const email = emailForGhl(lead.email);
        done.contactId = await findCustomer(answerMs, phone, email);
        if (!done.contactId) {
            const [firstName, ...rest] = name.split(/\s+/);
            try {
                const { contact } = await ask(answerMs, "POST", "/contacts", filled({
                    firstName, lastName: rest.join(" "), phone, email,
                    [isFreeTrial ? "address1" : "city"]: place,
                    state: "WA", country: "AU", source: FROM_WEBSITE + form,
                }));
                done.contactId = (contact as Json).id as string;
            } catch (error) {
                // GHL says 400 when someone with that phone or email was added since we looked.
                if ((error as GhlError).status !== 400) throw error;
                done.contactId = await findCustomer(answerMs, phone, email);
                if (!done.contactId) throw error;
            }
        }
    }

    if (!done.jobId) {
        same ??= await searchOpenEnquiry(answerMs, done.contactId);
        const service = serviceFor(asked);
        const propertyType = propertyTypeFor(asked);
        const label = isFreeTrial ? "free trial" : service || (propertyType ? asked : NO_SERVICE);
        const jobName = `${name.slice(0, 180)}: ${label.slice(0, 70)}`; // GHL allows 255 letters
        const fields = filled({
            lead_source: same ? undefined : leadSource,
            [isFreeTrial ? "job_address" : "job_suburb"]: place,
            services_on_this_job: service && [...new Set([...tickedServices(same), service])],
            package: packageFor(lead.selectedTier).choice,
            storeys: storeysFor(lead.storeys),
            property_type: propertyType,
        });
        const job = filled({
            // Keep a name the office may have typed: only the one we gave before we knew the service is replaced.
            name: !same || String(same.name).endsWith(`: ${NO_SERVICE}`) ? jobName : undefined,
            monetaryValue: lead.priceEstimate ? Number(lead.priceEstimate) : undefined,
            customFields: Object.entries(fields).map(([key, fieldValue]) => ({ key, fieldValue })),
        });
        const { opportunity } = same
            ? await ask(answerMs, "PUT", `/opportunities/${same.id}`, job)
            : await ask(answerMs, "POST", "/opportunities/", { // GHL's docs leave off the last slash; without it, 404
                ...job, pipelineId, pipelineStageId: stageId, contactId: done.contactId, status: "open", source: FROM_WEBSITE + form,
            });
        done.jobId = (opportunity as Json).id as string;
    }

    await ask(answerMs, "POST", "/notes/", { // the last slash is needed here too
        body: noteFor(lead, form, leadSource),
        relations: [{ objectKey: "contact", recordId: done.contactId }, { objectKey: "opportunity", recordId: done.jobId }],
    });
}

async function saveWithSecondGo(lead: LeadEmailData, done: Done, lastJobId: string | undefined, answerMs: number, pauseMs: number): Promise<GhlResult> {
    for (let go = 1; ; go++) {
        try {
            await save(lead, done, lastJobId, answerMs);
            return { ok: true };
        } catch (error) {
            const known = error instanceof GhlError;
            const reason = known ? error.message : "GoHighLevel gave an answer we can't read";
            if (go === 1 && known && error.worthAnotherTry) {
                await new Promise((resolve) => setTimeout(resolve, pauseMs));
                continue;
            }
            console.error(`Website enquiry not saved in GHL: ${reason}`);
            return { ok: false, reason };
        }
    }
}

// The last job made for each phone number. The next send from it waits its turn here and then joins that job
// by its id, because GHL's search can run a few seconds behind. Another server has its own list, and uses the search.
const lastJobs = new Map<string, Promise<string | undefined>>();

/**
 * Never throws. `lead` is the enquiry with its phone cleaned and its tracking filled in, as send-email.ts has it.
 * The pause before a second go gives GHL's search time to show what the first one did save.
 */
export async function sendEnquiryToGhl(
    lead: LeadEmailData,
    { answerMs, pauseMs } = { answerMs: 8000, pauseMs: 5000 },
): Promise<GhlResult> {
    // Two people can type the same made-up number, so a number GHL can't read only counts together with the name.
    const sender = phoneForGhl(lead.phone) ?? `${lead.phone} ${lead.name}`.toLowerCase();
    const lastJob = lastJobs.get(sender);
    const done: Done = {};
    const saving = (async () => saveWithSecondGo(lead, done, await lastJob, answerMs, pauseMs))();
    if (lastJobs.size > 500) lastJobs.clear();
    lastJobs.set(sender, saving.then(async () => done.jobId ?? (await lastJob)));
    return saving;
}
