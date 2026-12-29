import { FALLBACK_GMB, getGmbData } from "@/app/actions/gmb";
import { AREA_PAGES } from "@/content/areas";
import { blogs } from "@/content/blogs";
import { caseStudies } from "@/content/case-studies";
import { BUSINESS } from "@/lib/config";
import { llmsTxt, ratingLine } from "@/lib/site-summary";
import { ALL_SUBURBS } from "@/lib/suburbs";

// Built once and refreshed daily, like the review count on the pages.
export const dynamic = "force-static";
export const revalidate = 86400;

export async function GET() {
    const rating = ratingLine(await getGmbData(), FALLBACK_GMB);
    const body = llmsTxt(BUSINESS, rating, { caseStudies, posts: blogs, areaSlugs: Object.keys(AREA_PAGES), suburbs: ALL_SUBURBS });
    return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
