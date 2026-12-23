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
        "Aspect Window Cleaning cleans windows in Jolimont from our Nedlands base, a short drive away. Most Jolimont homes are apartments and townhouses. We clean their windows, balcony doors and sliding glass inside and out.",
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
            // addressed in 1922; drainage works and lake beautification in the late 1950s. "Trees were planted by the Subiaco
            // branch of the Tree Society, and in 1966 the surrounding reserve was named after the society's founder president."
            // Source: https://inherit.dplh.wa.gov.au/public/inventory/details/6d08e68d-3aec-46c9-9286-307a839dc81f
            text: "Jolimont Lake was once Jolimont Swamp. The area's drainage was fixed in 1922, and in the late 1950s it was improved again and the lake beautified. Today it sits in Mabel Talbot Park, ringed by mature trees. Trees there were planted by the Subiaco branch of the Tree Society, and in 1966 the park was named after the society's founding president.",
        },
        {
            title: "Next to Subi Centro.",
            // Subi Centro is bounded by Salvado and Roberts Roads and Hay and Jersey Streets.
            // Source: https://www.wa.gov.au/government/media-statements/Gallop%20Labor%20Government/State-Government-delivers-Subi-Centro-back-to-City-of-Subiaco-20050918
            text: "Jersey Street marks the edge of Subi Centro, the redevelopment that put the railway underground, so some of Subiaco's newest apartment blocks are Jolimont's neighbours.",
        },
        {
            title: "A third of homes are rented.",
            // ABS 2021 QuickStats, Jolimont (SAL50700), tenure: rented 251 of 752 occupied private dwellings (33.4%).
            // Source: https://www.abs.gov.au/census/find-census-data/quickstats/2021/SAL50700
            text: "At the 2021 census, 33.4% of Jolimont's occupied homes were rented, so the booking often comes from a landlord or a property manager rather than the tenant.",
        },
    ],
    jobHeading: "How we clean in Jolimont",
    job: [
        "Shared glass, such as entries, stairwells and common windows, is usually the strata's to book. Who looks after the outside of each apartment's windows depends on the strata plan and by-laws, so check with your strata first.",
        "Homes that back onto Mabel Talbot Park and its mature trees get leaves in their gutters and on their sills, so a window clean there is worth pairing with the gutters.",
    ],
    // Prices: app/pricing/page.tsx (apartment $169 / $309; single storey $159 / $279; double storey $279 / $499;
    // gutters $290). A two-storey townhouse is a double-storey home on that page's packages.
    prices:
        "An apartment starts at $169 for the outside only, or $309 inside and out. A single-storey villa or house starts at $159 outside or $279 inside and out. A two-storey townhouse is priced as a double-storey home, from $279 for the outside or $499 for inside and out. Strata buildings get a free quote.",
    faqTitle: "Questions about window cleaning in Jolimont",
    faqs: [
        {
            // Pure water poles up to four storeys: the services list on this page and app/layout.tsx.
            question: "Can you clean the outside of my Jolimont apartment's windows?",
            answer: "Yes, up to four storeys, from the ground with pure water poles. That covers balcony doors, fixed panes and the upper windows you can't reach from inside.",
        },
        {
            question: "Can our strata book the common glass in Jolimont?",
            answer: "Yes. We quote the shared glass for the strata, and owners can book any windows that are theirs to look after for the same visit, so the building is done in one go.",
        },
        {
            question: "Do you clean gutters in Jolimont?",
            // Roof inspection: "Full gutter debris clearing, downpipe flush & roof inspection" (app/services/gutter-cleaning).
            answer: "Yes, on houses and villas. We clear the debris, flush the downpipes and look over the roof while we're up there, and gutters on a single-storey home start at $290.",
        },
        {
            // "rapid turnaround deadlines for real estate photography, auction day, end-of-lease handovers"
            // (app/pricing/page.tsx).
            question: "Can you clean the windows when a Jolimont tenant moves out?",
            answer: "Yes. We clean for end-of-lease handovers, home opens and listing photos, and work to the deadline your agent or landlord gives you.",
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
