import type { AreaPage } from "./index";

const jolimont: AreaPage = {
    slug: "jolimont",
    name: "Jolimont",
    // Split between the City of Subiaco and the Town of Cambridge.
    // Sources: https://www.cambridge.wa.gov.au/About/Town-Profile ("small sections of ... Jolimont")
    // https://inherit.dplh.wa.gov.au/public/inventory/details/6d08e68d-3aec-46c9-9286-307a839dc81f (85 Jersey St, Jolimont,
    // listed under the City of Subiaco)
    council: "City of Subiaco and Town of Cambridge",
    heroLine: "Window cleaning for Jolimont's apartments, townhouses and homes around the lake.",
    metaDescription: "Window cleaning for Jolimont apartments, townhouses and homes by the lake, up to four storeys from the ground. Free quotes for owners and strata.",
    guideHeading: "Window cleaning in Jolimont: units and homes around the lake",
    answer:
        "Aspect Window Cleaning cleans windows in Jolimont from our Nedlands base, a short drive away. Most Jolimont homes are apartments and townhouses. We clean their windows, balcony doors and sliding glass inside and out, reaching the outside from the ground up to four storeys, and quote strata managers separately for shared glass such as entries and stairwells.",
    seeHeading: "Jolimont at a glance",
    see: [
        {
            title: "A small suburb of units.",
            // ABS 2021 QuickStats, Jolimont (SAL50700): 752 occupied private dwellings; flat or apartment 53.7%,
            // semi-detached/townhouse 18.4%, separate house 27.3%.
            // Source: https://www.abs.gov.au/census/find-census-data/quickstats/2021/SAL50700
            text: "Jolimont had 752 occupied homes at the 2021 census: 53.7% flats or apartments, 18.4% townhouses and 27.3% separate houses. Most of its windows belong to a unit, not a house.",
        },
        {
            title: "A lake that was once a swamp.",
            // Jolimont Lake (formerly Jolimont Swamp) in Mabel Talbot Park, surrounded by mature trees; drainage problems
            // addressed in 1922; drainage works and lake beautification in the late 1950s.
            // Source: https://inherit.dplh.wa.gov.au/public/inventory/details/6d08e68d-3aec-46c9-9286-307a839dc81f
            text: "Jolimont Lake was once Jolimont Swamp. The area's drainage was fixed in 1922, and in the late 1950s it was improved again and the lake beautified. Today it sits in Mabel Talbot Park, ringed by mature trees.",
        },
        {
            title: "Next to Subi Centro.",
            // Subi Centro is bounded by Salvado and Roberts Roads and Hay and Jersey Streets.
            // Source: https://www.wa.gov.au/government/media-statements/Gallop%20Labor%20Government/State-Government-delivers-Subi-Centro-back-to-City-of-Subiaco-20050918
            text: "Jersey Street marks the edge of Subi Centro, the redevelopment that put the railway underground, so some of Subiaco's newest apartment blocks are Jolimont's neighbours.",
        },
    ],
    jobHeading: "How we clean in Jolimont",
    job: [
        "Shared glass, such as entries, stairwells and common windows, is usually the strata's to book, while each owner looks after their own windows. We quote both, so a building can be done in one go if the owners and the strata agree.",
        "Homes that back onto Mabel Talbot Park and its mature trees get leaves in their gutters and on their sills, so a window clean there is worth pairing with the gutters.",
    ],
    // Prices: app/pricing/page.tsx (apartment $169 / $309; single storey $159 / $279; gutters $290).
    prices:
        "An apartment starts at $169 for the outside only, or $309 inside and out. A single-storey villa or house starts at $159 outside or $279 inside and out. Strata buildings get a free quote.",
    // Subiaco is under 2 km away in a straight line, inside Ahmed's 3 to 5 km rule for showing a nearby job (19 Dec 2026).
    // Distances between suburb points on OpenStreetMap (Nominatim), measured 19 Dec 2026.
    localWork: {
        nearby: true,
        text: "Our nearest published job is under 2 km away, in Subiaco: a home we looked after from its post-renovation clean to auction day, with photos from the job.",
        href: "/case-studies/post-renovation-to-auction-window-cleaning-subiaco",
        linkText: "Read the Subiaco case study",
    },
    faqTitle: "Questions about window cleaning in Jolimont",
    faqs: [
        {
            // Pure water poles up to four storeys: the services list on this page and app/layout.tsx.
            question: "Can you clean the outside of my Jolimont apartment's windows?",
            answer: "Yes, up to four storeys, from the ground with pure water poles. That covers balcony doors, fixed panes and the upper windows you can't reach from inside.",
        },
        {
            question: "Can our strata book the common glass in Jolimont?",
            answer: "Yes. We quote the shared glass for the strata, and owners can book their own windows for the same visit.",
        },
        {
            question: "Do you clean gutters in Jolimont?",
            answer: "Yes, on houses and villas, including those beside Mabel Talbot Park. We clear the debris and flush the downpipes, and gutters on a single-storey home start at $290.",
        },
    ],
    ctaLine: "Owners and strata managers: free quotes for Jolimont apartments, townhouses and homes.",
    nearby: [
        { slug: "subiaco", name: "Subiaco" },
        { slug: "floreat", name: "Floreat" },
        { slug: "wembley", name: "Wembley" },
        { slug: "daglish", name: "Daglish" },
        { slug: "shenton-park", name: "Shenton Park" },
    ],
};

export default jolimont;
