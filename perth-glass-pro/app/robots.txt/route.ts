import { FALLBACK_GMB, getGmbData } from "@/app/actions/gmb";
import { BUSINESS } from "@/lib/config";
import { ratingLine, robotsTxt } from "@/lib/site-summary";

// Built once and refreshed daily, like the review count on the pages.
export const dynamic = "force-static";
export const revalidate = 86400;

export async function GET() {
    const rating = ratingLine(await getGmbData(), FALLBACK_GMB);
    return new Response(robotsTxt(BUSINESS, rating), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
