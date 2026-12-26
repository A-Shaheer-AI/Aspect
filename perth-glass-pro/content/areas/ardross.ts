import type { AreaPage } from "./index";

const ardross: AreaPage = {
    slug: "ardross",
    name: "Ardross",
    // Source: https://www.melvillecity.com.au/our-city/about-our-city/city-profile-and-demographics
    council: "City of Melville",
    heroLine: "Window and gutter cleaning for Ardross homes, on both sides of Riseley Street.",
    metaDescription: "Window and gutter cleaning in Ardross, beside Wireless Hill. Windows from $159 outside or $279 inside and out, gutters from $290. Free quotes.",
    guideHeading: "Window and gutter cleaning in Ardross: homes beside Wireless Hill",
    // Riseley Street and Canning Highway: "the intersection of Riseley Street and Canning Highway within the suburbs of
    // Ardross and Applecross".
    // Source: https://www.melvillecity.com.au/planning-and-building/local-planning-strategy,-scheme-policies-and-plans/activity-centre-and-structure-plans/riseley-activity-centre
    answer:
        "Aspect Window Cleaning cleans windows, gutters and solar panels in Ardross. The suburb has bushland on its western border, and shops and restaurants where Riseley Street meets Canning Highway. We clean houses, townhouses and shopfronts, inside and out, and every quote is free.",
    seeHeading: "Ardross at a glance",
    see: [
        {
            title: "Bushland on the western border.",
            // "Ardross has the heritage-listed 40 hectare reserve Wireless Hill on its western border - a preserved urban
            // bushland reserve containing varied bird life and remnant original bushland and wild flowers including 19 species
            // of orchids."
            // Source: https://www.melvillecity.com.au/our-city/about-our-city/city-profile-and-demographics
            text: "Wireless Hill is a heritage-listed reserve of about 40 hectares. The City of Melville says it still has original bushland, with 19 species of orchid.",
        },
        {
            title: "Clear gutters before summer.",
            // "Each year, prior to 1 November, all owners or occupiers of land within the City of Melville are required to clear
            // inflammable matter from their land and maintain this until 30 April the following year." For all properties:
            // "ensure the roofs, gutters and walls of all buildings on the land are free of inflammable matter."
            // Source: https://www.melvillecity.com.au/our-community/community-safety/firebreaks (read 26 Dec 2026). The 2025-26
            // notice had a different start date, so the text names the year.
            text: "The City's yearly fire notice requires every owner and occupier to keep roofs and gutters free of anything that could burn. The 2026-27 notice runs from 1 November to 30 April. Dates can change, so check the City's website each year.",
        },
        {
            title: "Bigger homes than most.",
            // ABS 2021 QuickStats, Ardross (SAL50024): 1,668 occupied private dwellings; separate house 80.3%; 4 or more
            // bedrooms 51.3% (Western Australia 44.7%).
            // Source: https://www.abs.gov.au/census/find-census-data/quickstats/2021/SAL50024
            text: "Ardross had 1,668 occupied homes at the 2021 census, and 80.3% were separate houses. Just over half (51.3%) had four or more bedrooms. Across Western Australia it was 44.7%.",
        },
    ],
    jobHeading: "How we clean in Ardross",
    job: [
        // Debris from gutters and roof valleys, downpipes flushed: app/services/gutter-cleaning/page.tsx.
        "Early spring is a good time to book your gutters, so they're done before the City's date. They can fill up again over summer, so have another look in the new year.",
        "We take the leaves, seed pods and dirt out of the gutters and roof valleys, then run water through the downpipes to make sure nothing is stuck.",
        // "High-reach pure water pole up to 4 storeys" (app/pricing/page.tsx); poles "without damaging manicured shrubs or lawns":
        // this page's own earlier text (lib/perth_suburbs.json, Ardross, local_challenges_reddit).
        "If your upstairs windows sit above a garden bed or a pool, we can wash the outside from the ground, with purified water and a long pole. Your plants stay as they are.",
    ],
    // No review here: none of our 67 Google reviews names Ardross (all checked, 26 Dec 2026).
    // Prices: app/pricing/page.tsx (gutters $290 / $450; windows single storey $159 / $279, double storey $279 / $499).
    prices:
        "Windows inside and out start at $279 for a single-storey home and $499 for a double-storey. Only want the outside done? That's from $159 or $279. Gutters start at $290 on one level and $450 on two. The more glass and gutter you have, the more it costs, so we'll confirm the price first.",
    faqTitle: "Questions about window and gutter cleaning in Ardross",
    faqs: [
        {
            // "at least twice a year - once in autumn after leaves have fallen, and once in spring. Homes near large trees or in
            // coastal areas may need cleaning three to four times per year." (app/services/gutter-cleaning/page.tsx)
            question: "How often should gutters be cleaned near Wireless Hill?",
            answer: "Twice a year suits most Perth homes: in autumn, after the leaves have come down, and again in spring. With large trees close to your roof, you may need three or four cleans a year.",
        },
        {
            // "Requirements that apply to all properties"; "MelSafe will inspect properties during November/December to ensure
            // compliance." (the City's page above)
            question: "Does the City's fire notice apply if I don't live next to the bush?",
            answer: "Yes. It covers all properties in the City of Melville, whatever the size of the block, and the City inspects in November and December. The full list of what to clear is on the City's website.",
        },
        {
            // "soft-bristle brush system with 100% purified, deionised water" (app/services/solar-panel-washing/page.tsx).
            question: "Can you wash my solar panels while you're doing the gutters?",
            answer: "Yes. Ask for both in one quote. We use a soft brush and purified water on the panels, with no chemicals.",
        },
        {
            // Our case study: mount-pleasant-pre-sale-window-cleaning (content/case-studies.ts): four people, about four hours.
            question: "How long does it take to clean the windows on a large house?",
            answer: "It depends on how much glass there is. As a guide, a big home in Mount Pleasant, the next suburb east, took four of us about four hours, with the louvres, tracks, flyscreens and pool fence included.",
        },
        {
            // Shopfronts: "Includes wiping all frames, sills, and glass"; offices "up to 4 storeys" (app/pricing/page.tsx).
            // "We operate 24 hours a day, 7 days a week." (app/services/commercial-window-cleaning/page.tsx)
            question: "Do you clean shops and restaurants around Riseley Street?",
            answer: "Yes, and offices up to four storeys. We can come before you open or after you close, any day of the week.",
        },
    ],
    ctaLine: "Get your Ardross windows and gutters done in one visit. Quotes are free.",
    nearby: [
        { slug: "applecross", name: "Applecross" },
        { slug: "mount-pleasant", name: "Mount Pleasant" },
        { slug: "booragoon", name: "Booragoon" },
        { slug: "alfred-cove", name: "Alfred Cove" },
        { slug: "brentwood", name: "Brentwood" },
        { slug: "myaree", name: "Myaree" },
    ],
};

export default ardross;
