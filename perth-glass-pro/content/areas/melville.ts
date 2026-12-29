import type { AreaPage } from "./index";

const melville: AreaPage = {
    slug: "melville",
    name: "Melville",
    // Source: https://www.melvillecity.com.au/our-city/about-our-city/city-profile-and-demographics
    council: "City of Melville",
    heroLine: "Windows, gutters and driveways for Melville houses and townhouses.",
    metaDescription: "Window and gutter cleaning in Melville, from Canning Highway to Leach Highway. Windows from $159, gutters from $290. Free quotes.",
    // "bound to the north by Canning Highway and Leach Highway in the south".
    // Source: https://reiwa.com.au/suburb/melville/
    guideHeading: "Window and gutter cleaning in Melville: homes between two highways",
    answer:
        "Aspect Window Cleaning looks after windows, gutters, driveways and solar panels in Melville. Most homes here are separate houses, and nearly one in five is a townhouse, terrace or similar. Book one job or several together, and we'll give you a free quote for the lot.",
    seeHeading: "Melville at a glance",
    see: [
        {
            title: "More three-bedroom homes than usual.",
            // ABS 2021 QuickStats, Melville (WA) (SAL50932): 2,296 occupied private dwellings; separate house 78.0%;
            // semi-detached, row or terrace house, townhouse etc 19.0%; 3 bedrooms 46.2% (Western Australia 37.5%).
            // Source: https://www.abs.gov.au/census/find-census-data/quickstats/2021/SAL50932
            text: "In the 2021 census, 46.2% of Melville's 2,296 occupied homes had three bedrooms. The figure for Western Australia was 37.5%. Separate houses made up 78%, and townhouses, terraces and similar homes another 19%.",
        },
        {
            title: "Mostly built up in the 1950s.",
            // "Melville's most substantial development took place in the 1950s."
            // Source: Real Estate Institute of Western Australia, https://reiwa.com.au/suburb/melville/
            text: "That's when the suburb did most of its growing, according to REIWA, the state's real estate institute.",
        },
        {
            title: "A big park in the middle.",
            // "Almost four hectares in size, located in the heart of Melville and bounded by Curtis and Kitchener Roads"; "located
            // on the old Melville Primary School site"; "opened to the public in late 2010"; "a Noongar word meaning 'learning'".
            // Source: https://www.melvillecity.com.au/things-to-do/find-parks-and-reserves/kadidjiny-park
            text: "Kadidjiny Park opened in 2010 on the old Melville Primary School site, between Curtis and Kitchener roads. Its name is a Noongar word for learning.",
        },
    ],
    jobHeading: "How we clean in Melville",
    job: [
        // Bruce Moore's Google review, 24 July 2026 (below): "placing ladders on the sides of the house", "they were on the roof
        // cleaning the gutters", "They took photos of the work they had done".
        "At the Melville home in the review below, we cleaned the gutters from ladders and up on the roof, then took photos of the finished work.",
        "Is yours one of the older houses, with an extension on it? Tell us when you ask for a quote. The old part and the new part can have quite different windows, and we'd like to get the price right the first time.",
        "In a townhouse, let us know which windows are yours and how we get to the back. If your neighbours want theirs done too, we can price the group together.",
        // Rotary flat-surface cleaners for driveways and paving: app/pricing/page.tsx.
        "Driveways and paving are pressure cleaned with a rotary surface cleaner. It makes sense to do them before the windows, so any splashes come off when we wash the glass.",
    ],
    // A Google review of a job in this suburb, 24 July 2026: "my place in Melville to clean my gutters". One sentence of it,
    // word for word.
    review: {
        quote: "They took photos of the work they had done and I was extremely impressed with the completed work.",
        name: "Bruce Moore",
        about: "Gutter cleaning at home in Melville, reviewed July 2026",
    },
    // Prices: app/pricing/page.tsx (windows single storey $159 / $279, double storey $279 / $499; driveways $190; gutters
    // $290 / $450). Ahmed, 19 Dec 2026: the driveway price is only for a driveway booked with another service.
    prices:
        "On a single-storey home, windows start at $159 for the outside or $279 for both sides. On a double-storey it's $279 or $499. Pressure cleaning a driveway starts at $190 when you book it with another service. Gutters are from $290, or $450 if you have an upstairs.",
    faqTitle: "Questions about window and gutter cleaning in Melville",
    faqs: [
        {
            // Boundaries: REIWA (above) for the two highways.
            question: "Which parts of Melville do you cover?",
            answer: "All of it, from Canning Highway down to Leach Highway, with the streets around Kadidjiny Park in between. If parking is tight on yours, tell us the best spot.",
        },
        {
            // The package cards (components/pricing/pricingData.ts): Essential is the outside glass, frames and sills, "No
            // flyscreen washing"; Standard adds the inside, "Flyscreens dusted and wiped down" and "Basic track wipe included";
            // deep track cleaning is an add-on or part of Supreme.
            question: "What do I get for the starting price?",
            answer: "For windows, the lower price covers the outside glass, frames and sills. The higher one adds the inside, dusts the flyscreens and gives the tracks a basic wipe. Deep cleaning of the tracks is extra.",
        },
        {
            // "a professional clean every 3 to 6 months ... extensive tree canopy coverage or is exposed to garden bore sprinklers,
            // cleaning every 8 to 12 weeks": this page's own earlier FAQ (lib/perth_suburbs.json, Melville).
            question: "How often should windows be cleaned in Melville?",
            answer: "Every three to six months suits most homes. If sprinklers hit the glass, or big trees hang over the house, every 8 to 12 weeks keeps on top of it.",
        },
        {
            // "Bundling window cleaning with solar panel washing, gutter cleaning, or driveway pressure washing on the same visit
            // unlocks multi-service bundle savings" (app/pricing/page.tsx).
            question: "Is it cheaper to book the windows, gutters and driveway together?",
            answer: "Yes. We take something off when you add gutters, a driveway or solar panels to a window clean on the same visit. Ask for everything in one quote and you'll see the saving.",
        },
        {
            // The Melville District Activity Centre: "the area around the Melville Plaza Shopping Centre and the corner of Stock Road
            // and Canning Highway, and includes parts of Attadale, Bicton, Melville and Palmyra".
            // Source: https://www.melvillecity.com.au/planning-and-building/local-planning-strategy,-scheme-policies-and-plans/activity-centre-and-structure-plans/melville-district-activity-centre
            question: "Do you clean shops near Stock Road and Canning Highway?",
            answer: "Yes, on any side of that corner, in Melville, Palmyra, Bicton or Attadale. We do shopfronts, and offices up to four storeys.",
        },
    ],
    ctaLine: "Windows, gutters, driveway: tell us what your Melville home needs and we'll price it for you.",
    nearby: [
        { slug: "attadale", name: "Attadale" },
        { slug: "palmyra", name: "Palmyra" },
        { slug: "bicton", name: "Bicton" },
        { slug: "myaree", name: "Myaree" },
        { slug: "willagee", name: "Willagee" },
        { slug: "alfred-cove", name: "Alfred Cove" },
    ],
};

export default melville;
