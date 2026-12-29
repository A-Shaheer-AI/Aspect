// The words in /robots.txt and /llms.txt, the two files search engines and AI tools read about the business.
//
// - The window, gutter and pressure prices are the ones on app/pricing/page.tsx. If those change, change PRICES here:
//   scripts/verify_robots_and_llms.mjs fails while the two differ. Solar and the minimum order are Ahmed's word.
// - The rating and review count come from getGmbData, the same daily lookup as the rest of the site.
// - llms.txt links every page in the sitemap, from the site's own lists, so a new blog post, case study or suburb joins
//   it by itself.
import type { GmbData } from "@/app/actions/gmb";

const SITE = "https://aspectwindowcleaning.com.au";

const PRICES: [service: string, price: string][] = [
    ["Residential window cleaning", "single storey from $159 outside only or $279 inside and out, double storey from $279 or $499"],
    ["Gutter cleaning", "single storey from $290, double storey from $450"],
    // Ahmed, 19 Dec 2026: solar starts at $120, the minimum order for any job.
    ["Solar panel cleaning", "from $120, depending on the number of panels and the roof"],
    // Ahmed, 19 Dec 2026: the driveway price is only for a driveway booked with another service.
    ["Pressure cleaning", "driveways and brick floors from $190 when booked with another service, concrete and rendered walls from $270"],
    ["Commercial and strata", "free quote"],
    ["Minimum order", "$120"],
];

/** Pass getGmbData's answer as it is. When that is the fallback itself, its count could be out of date, so none is shown. */
export function ratingLine(gmb: GmbData, fallback: GmbData): string {
    const stars = `${gmb.rating.toFixed(1)} stars`;
    return gmb === fallback ? `${stars} on Google` : `${stars} from ${gmb.reviewCount} Google reviews`;
}

interface Contact {
    phone: string;
    email: string;
    location: string;
}

export function robotsTxt(contact: Contact, rating: string): string {
    return `# ==============================================================================
# ASPECT WINDOW CLEANING PERTH - OFFICIAL DIRECTORY & CRAWLER GUIDE
# Website: ${SITE}
# Phone: ${contact.phone} (Fast Quotes & Direct Booking)
# Email: ${contact.email}
# Head Office: ${contact.location}
# Credentials: $20M Public Liability Insurance | Police-Cleared | EWP Certified
# Rating: ${rating}
# Full page list for AI tools: ${SITE}/llms.txt
# ==============================================================================
#
# MAIN NAVIGATION & KEY SECTIONS:
# - Home: ${SITE}
# - Services Overview: ${SITE}/services
# - Office Cleaning: ${SITE}/services/commercial-cleaning
# - Commercial Window Cleaning: ${SITE}/services/commercial-window-cleaning
# - Service Areas (370+ Suburbs): ${SITE}/locations
# - Customer Reviews: ${SITE}/#reviews (Five-Star Google Reviews)
# - Pricing & Instant Estimator: ${SITE}/pricing
# - Blog & Cleaning Guides: ${SITE}/blog
# - Real Client Case Studies: ${SITE}/case-studies
# - Contact & Custom Quotes: ${SITE}/contact
#
# COMPLETE SERVICES DIRECTORY:
# 1. Residential Window Cleaning:
#    Interior and exterior glass, sliding tracks, frames, flyscreens, sills, and glass pool fencing.
#    URL: ${SITE}/services/residential-window-cleaning
#
# 2. Commercial Window Cleaning & High-Reach Glazing:
#    Up to 4 storeys from ground using 0ppm pure-water reach poles; certified EWP cherry picker
#    operations for office buildings, car dealerships, retail shopfronts, and multi-unit strata.
#    URL: ${SITE}/services/commercial-window-cleaning
#
# 3. Commercial Office Cleaning & Janitorial:
#    Comprehensive workplace sanitisation, desk detailing, washroom hygiene, consumable restocking,
#    hard floor strip & seal, and carpet hot-water extraction.
#    URL: ${SITE}/services/commercial-cleaning
#
# 4. Solar Panel Washing:
#    100% deionised purified water wash with soft-bristle brushes. Safe removal of dust, pollen,
#    and bird droppings to recover up to 30% lost solar energy output without scratching coatings.
#    URL: ${SITE}/services/solar-panel-washing
#
# 5. Gutter Cleaning & Downpipe Flushing:
#    Full clearing of roof gutters, valleys, and downpipes with post-clean water flush testing.
#    URL: ${SITE}/services/gutter-cleaning
#
# 6. High-Pressure Washing:
#    Driveways, footpaths, patios, building wash-downs, pool surrounds, and oil stain removal.
#    URL: ${SITE}/services/pressure-washing
#
# PRICING OVERVIEW & PACKAGES:
# - Instant Online Price Estimator: ${SITE}/pricing
${PRICES.map(([service, price]) => `# - ${service}: ${price}`).join("\n")}
# - 100% Satisfaction Guarantee | Zero Hidden Fees | Same-Week Availability
#
# REGIONS & AREAS SERVED (370+ SUBURBS ACROSS GREATER PERTH):
# - Central & Western Suburbs: Perth CBD, Nedlands, Subiaco, Claremont, Dalkeith, Cottesloe, City Beach, Floreat, Mount Lawley, South Perth
# - Northern Suburbs: Joondalup, Wanneroo, Scarborough, Hillarys, Karrinyup, Alkimos, Yanchep, Butler, Mindarie, Clarkson
# - Southern Suburbs: Fremantle, Applecross, Mount Pleasant, Booragoon, Melville, Victoria Park, Cannington, Cockburn, Baldivis, Rockingham, Mandurah
# - Eastern Suburbs & Hills: Midland, Guildford, Swan Valley, Kalamunda, Armadale, Mundaring
# - Complete location index: ${SITE}/locations
# ==============================================================================

User-agent: *
Allow: /
Disallow: /admin
Disallow: /auto-blogs
Disallow: /booking
Disallow: /crm
Disallow: /tech

Host: ${SITE}

Sitemap: ${SITE}/sitemap.xml
`;
}

interface PageLists {
    caseStudies: { slug: string; title: string }[];
    posts: { slug: string; title: string }[];
    /** Suburbs whose page has a guide of its own (content/areas). */
    areaSlugs: string[];
    suburbs: { name: string }[];
}

const link = (name: string, path: string) => `- [${name}](${SITE}${path})`;

// llmstxt.org: a title, a one-line summary, the facts, then sections of links. "Optional" is what a reader can skip.
export function llmsTxt(contact: Contact, rating: string, { caseStudies, posts, areaSlugs, suburbs }: PageLists): string {
    // The same address as generateStaticParams in app/locations/[suburb]/page.tsx.
    const areas = suburbs.map(({ name }) => ({ name, slug: name.toLowerCase().replace(/ /g, "-") }));
    const areaLink = ({ name, slug }: { name: string; slug: string }) => link(`Window cleaning in ${name}`, `/locations/${slug}`);

    return `# Aspect Window Cleaning Perth

> Window cleaning for homes, offices, shops and strata buildings across Perth, Western Australia, with gutter, solar panel, pressure and office cleaning.

- Phone: ${contact.phone}
- Email: ${contact.email}
- Address: ${contact.location}
- Hours: 24 hours a day, 7 days a week
- Area: 370+ suburbs across Greater Perth
- Rating: ${rating}
- Insurance: $20M public liability
- Team: police-cleared
- Height: up to 4 storeys

Starting prices, in Australian dollars. The quote depends on the property, and quotes are free:

${PRICES.map(([service, price]) => `- ${service}: ${price}`).join("\n")}

## Main pages

${[
    link("Home", ""),
    link("Prices and instant estimate", "/pricing"),
    link("Contact and quotes", "/contact"),
    link("All services", "/services"),
    link("All service areas", "/locations"),
    link("Photos of our work", "/portfolio"),
    link("Case studies", "/case-studies"),
    link("Blog", "/blog"),
].join("\n")}

## Services

${[
    link("Residential window cleaning", "/services/residential-window-cleaning"),
    link("Commercial window cleaning", "/services/commercial-window-cleaning"),
    link("Office and commercial cleaning", "/services/commercial-cleaning"),
    link("Gutter cleaning", "/services/gutter-cleaning"),
    link("Solar panel cleaning", "/services/solar-panel-washing"),
    link("Pressure cleaning", "/services/pressure-washing"),
].join("\n")}

## Suburb guides

${areas.filter(({ slug }) => areaSlugs.includes(slug)).map(areaLink).join("\n")}

## Case studies

${caseStudies.map(({ title, slug }) => link(title, `/case-studies/${slug}`)).join("\n")}

## Guides

${posts.map(({ title, slug }) => link(title, `/blog/${slug}`)).join("\n")}

## Optional

${link("Privacy policy", "/privacy")}
${link("Terms", "/terms")}
${areas.filter(({ slug }) => !areaSlugs.includes(slug)).map(areaLink).join("\n")}
`;
}
