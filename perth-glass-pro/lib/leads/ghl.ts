/**
 * Puts a website enquiry into GoHighLevel: the customer, a job in New Leads, and a note with everything they typed.
 *
 * - Someone already in GHL (same phone or email) is left exactly as they are. They only get a new job and a note.
 * - The same person sending again within a day, before the office has moved the job on, stays on one job.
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

async function ask(signal: AbortSignal, method: string, path: string, body?: Json): Promise<Json> {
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
            signal,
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

/** An Australian number the way GHL stores it, +61. A number without an area code is read as a Perth one. */
function phoneForGhl(typed: string): string | undefined {
    const digits = typed.replace(/\D/g, "");
    if (typed.trim().startsWith("+")) return `+${digits}`;
    if (/^0[2-478]\d{8}$/.test(digits)) return `+61${digits.slice(1)}`;
    if (/^4\d{8}$/.test(digits) || /^1[38]00\d{6}$/.test(digits)) return `+61${digits}`;
    if (/^[69]\d{7}$/.test(digits)) return `+618${digits}`;
    return undefined;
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
    if (!lead.msclkid && from("google", "bing", "yahoo", "duckduckgo")) return "Organic";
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
        "Website estimate": lead.priceEstimate && `$${Number(lead.priceEstimate).toFixed(2)}, not a quote`,
        Urgent: lead.isUrgent && "Yes",
        Storeys: storeysFor(lead.storeys) || lead.storeys,
        Windows: scope,
        Bedrooms: lead.bedrooms,
        Condition: lead.condition,
        Message: lead.message,
        "When it suits": lead.flexibleNotes,
        Form: form,
        "Came from": lead.sourceSummary || leadSource,
        Campaign: lead.utmCampaign,
        "Searched for": lead.utmTerm,
    };
    const typed = Object.entries(lines).filter(([, v]) => v).map(([k, v]) => `<b>${k}:</b> ${escapeHtml(v)}`);
    return ["<b>Website enquiry</b>", ...typed].join("<br>").slice(0, 60000);
}

async function findCustomer(signal: AbortSignal, phone?: string, email?: string): Promise<string | undefined> {
    for (const [by, value] of [["number", phone], ["email", email]]) {
        if (!value) continue;
        const { contact } = await ask(signal, "GET", `/contacts/search/duplicate?${by}=${encodeURIComponent(value)}`);
        if (contact) return (contact as Json).id as string;
    }
}

/** The job this person started in the last day and the office hasn't moved yet, if there is one. */
async function findSameEnquiry(signal: AbortSignal, contactId: string): Promise<Json | undefined> {
    const { pipelineId, stageId } = settings();
    const query = new URLSearchParams({ contactId, pipelineId: pipelineId!, pipelineStageId: stageId!, status: "open" });
    const { opportunities } = await ask(signal, "GET", `/opportunities/search?${query}`);
    return (opportunities as Json[]).find((job) => Date.now() - Date.parse(String(job.createdAt)) < DAY_MS);
}

/** One go at it. `done` remembers what was saved, so a second go carries on instead of starting again. */
async function save(lead: LeadEmailData, done: { contactId?: string; jobId?: string }, signal: AbortSignal) {
    const { pipelineId, stageId } = settings();
    const name = lead.name.trim();
    const asked = lead.serviceType || "";
    const place = lead.suburb?.trim();
    const form = lead.formName || lead.quoteType || "Website form";
    const leadSource = leadSourceFor(lead);
    const isFreeTrial = /free trial/i.test(`${asked} ${form}`); // its "suburb" box asks for the street address

    let isNew = false;
    if (!done.contactId) {
        const phone = phoneForGhl(lead.phone);
        const email = emailForGhl(lead.email);
        done.contactId = await findCustomer(signal, phone, email);
        if (!done.contactId) {
            const [firstName, ...rest] = name.split(/\s+/);
            try {
                const { contact } = await ask(signal, "POST", "/contacts", filled({
                    firstName, lastName: rest.join(" "), phone, email,
                    [isFreeTrial ? "address1" : "city"]: place,
                    state: "WA", country: "AU", source: `Website: ${form}`,
                }));
                done.contactId = (contact as Json).id as string;
                isNew = true;
            } catch (error) {
                // GHL says 400 when someone with that phone or email was added since we looked.
                if ((error as GhlError).status !== 400) throw error;
                done.contactId = await findCustomer(signal, phone, email);
                if (!done.contactId) throw error;
            }
        }
    }

    if (!done.jobId) {
        const same = isNew ? undefined : await findSameEnquiry(signal, done.contactId);
        const service = serviceFor(asked);
        const propertyType = propertyTypeFor(asked);
        const label = isFreeTrial ? "free trial" : service || (propertyType ? asked : NO_SERVICE);
        const jobName = `${name.slice(0, 180)}: ${label.slice(0, 70)}`; // GHL allows 255 letters
        // The services box is the one whose ticks are all services. Add to it, so an earlier ask isn't lost.
        const ticked = ((same?.customFields as Json[] | undefined) ?? [])
            .map((f) => f.fieldValueArray as string[] | undefined)
            .find((v) => v?.length && v.every((s) => SERVICES.includes(s))) ?? [];
        const fields = filled({
            lead_source: same ? undefined : leadSource,
            [isFreeTrial ? "job_address" : "job_suburb"]: place,
            services_on_this_job: service && [...new Set([...ticked, service])],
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
            ? await ask(signal, "PUT", `/opportunities/${same.id}`, job)
            : await ask(signal, "POST", "/opportunities", {
                ...job, pipelineId, pipelineStageId: stageId, contactId: done.contactId, status: "open", source: leadSource,
            });
        done.jobId = (opportunity as Json).id as string;
    }

    await ask(signal, "POST", "/notes", {
        body: noteFor(lead, form, leadSource),
        relations: [{ objectKey: "contact", recordId: done.contactId }, { objectKey: "opportunity", recordId: done.jobId }],
    });
}

/** Never throws. `lead` is the enquiry with its phone cleaned and its tracking filled in, as send-email.ts has it. */
export async function sendEnquiryToGhl(
    lead: LeadEmailData,
    { answerMs, pauseMs } = { answerMs: 8000, pauseMs: 1500 },
): Promise<GhlResult> {
    const done = {};
    for (let go = 1; ; go++) {
        try {
            await save(lead, done, AbortSignal.timeout(answerMs));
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
