import type { AreaPage } from "./index";

const attadale: AreaPage = {
    slug: "attadale",
    name: "Attadale",
    // Source: https://www.melvillecity.com.au/our-city/about-our-city/city-profile-and-demographics
    council: "City of Melville",
    heroLine: "Gutter and window cleaning for Attadale's family homes.",
    metaDescription: "Gutter and window cleaning in Attadale. Single-storey gutters from $290, windows from $159 outside or $279 inside and out. Debris taken away.",
    guideHeading: "Gutter and window cleaning in Attadale: family homes on leafy streets",
    answer:
        "Aspect Window Cleaning cleans gutters, windows and solar panels for homes in Attadale. Most homes here are separate houses, many of them large and on leafy streets, so gutters fill up and there's a lot of glass to keep clean. We look after both, on single-storey and two-storey homes.",
    seeHeading: "Attadale at a glance",
    see: [
        {
            title: "Half the homes have four bedrooms or more.",
            // ABS 2021 QuickStats, Attadale (SAL50035): 2,386 occupied private dwellings; separate house 74.9%; 4 or more
            // bedrooms 50.4%; owned outright 45.4%, owned with a mortgage 34.5%.
            // Source: https://www.abs.gov.au/census/find-census-data/quickstats/2021/SAL50035
            text: "The 2021 census counted 2,386 occupied homes in Attadale. Of those, 74.9% were separate houses, 50.4% had at least four bedrooms, and four in five belonged to the people living in them.",
        },
        {
            title: "Streets that follow the slope.",
            // Place AT08 (Marguerite Smith Reserve, 31 Lawlor Road, in the block bound by Lawlor, Davidson and Wichmann Roads):
            // "This area of Attadale was approved for subdivision in 1952"; the plan "has some elements of the Garden City
            // principles including the curved road layout following the contours of the land". (AR14, Baden Powell Reserve, has a
            // similar record but is in Ardross.)
            // Source: City of Melville Local Heritage Survey
            // https://www.melvillecity.com.au/getContentAsset/d41dccb5-512f-424a-b2a4-51ffd64c1f9f/3ca954ad-3848-47c6-8f97-68cebe0b47a2/Local-Heritage-Survey-and-Local-Heritage-List-Place-Records-2019-Updates.pdf?language=en
            text: "The streets around Lawlor, Davidson and Wichmann roads were approved in 1952. The plan borrowed from Garden City ideas, with roads that curve along the contours of the land.",
        },
        {
            title: "Some of Melville's leafiest streets.",
            // "Many of the high canopy cover streets are within the northern part of the City, near the River, in the
            // established suburbs of Applecross, Ardross, Mount Pleasant, and Attadale."
            // Source: City of Melville Urban Forest Strategy Review 2024
            // https://www.melvillecity.com.au/our-city/publications-and-forms/technical-services/urban-forest-strategy-review-2024
            text: "The City of Melville's 2024 tree review says many of its leafiest streets are near the river, in Attadale, Applecross, Ardross and Mount Pleasant.",
        },
    ],
    jobHeading: "How we clean in Attadale",
    job: [
        // Our gutter service: debris cleared, every downpipe flushed, debris bagged and removed
        // (app/services/gutter-cleaning/page.tsx). Standard window clean: purified water, exterior frames and sills wiped,
        // flyscreens dusted (app/pricing/page.tsx).
        "A four-bedroom house has a long run of gutter, and leafy streets keep topping it up. Once it's clear, we run water through every downpipe to check it drains.",
        "On a sloping block, the back of the house can stand a storey higher than the front. Tell us if yours does, so the quote is right for the tall side as well as the street side.",
        "For the windows, we wash the outside with purified water, wipe down the frames and sills, and dust the flyscreens. We'll do the inside glass too if you want it.",
    ],
    // A Google review of a job in this suburb, 31 August 2026. Quoted word for word, in full.
    review: {
        quote: "Very diligent workers and effective job gutter cleaning at our home in Attadale.",
        name: "Elizabeth Campbell",
        about: "Gutter cleaning, reviewed August 2026",
    },
    // Prices: app/pricing/page.tsx (gutters $290 / $450; windows single storey $159 / $279, double storey $279 / $499).
    prices:
        "For a double-storey home, allow from $450 for the gutters and from $499 for the windows, inside and out. On one level it's from $290 for gutters and $279 for windows, or $159 if you only want the outside glass done. These are starting prices, so a bigger home can cost more.",
    faqTitle: "Questions about gutter and window cleaning in Attadale",
    faqs: [
        {
            // app/services/gutter-cleaning/page.tsx: gutters and roof valleys, downpipes, "cracks, rust spots, sagging sections,
            // loose brackets", debris disposal, one price.
            question: "What does a gutter clean in Attadale include?",
            answer: "Clearing the gutters and roof valleys, checking for rust, cracks and loose brackets, and bagging up the debris and taking it away. It's all in one price, downpipes included.",
        },
        {
            // "We will not prune trees for the following reasons: ... The tree produces leaf litter, flowers, fruit and bark".
            // "It is an offence to purposefully vandalise or damage any trees on City-controlled land, including pruning" without approval.
            // Source: https://www.melvillecity.com.au/waste-and-environment/trees-and-our-urban-forest
            question: "The verge tree keeps filling my gutters. Will the City of Melville prune it?",
            answer: "Not for that reason. The City looks after verge trees, but it says it won't prune one for dropping leaves, flowers, fruit or bark, and you can't prune one yourself without its approval. Regular gutter cleaning is the way to stay ahead of it.",
        },
        {
            // "As long as we have safe access to your property and a water connection available, we can complete the job in
            // your absence and send you before/after photos upon completion." (app/services/gutter-cleaning/page.tsx)
            // "unlocked side gates and pets secured indoors" (app/pricing/page.tsx)
            question: "Do I need to be home for a gutter clean?",
            answer: "No, as long as the side gate is unlocked, any pets are inside and there's an outside tap we can use. We can send you before and after photos when it's done.",
        },
        {
            // Bundled on the same visit: "Window Cleaning + Gutter Clearing" (app/pricing/page.tsx).
            question: "Can you do the gutters and windows in one visit?",
            answer: "Yes, and it makes sense to do the gutters first, because bits that drop during the clean land on the glass below. Ask for both in the same quote, as we take something off when you book them together.",
        },
        {
            // Up to four storeys by pole or qualified lift operator: Ahmed's word (Google profile approvals, 19 Dec 2026).
            question: "Can you reach the high windows on a sloping block?",
            answer: "Yes. From the ground, our poles clean the outside of windows up to four storeys high. Send us a photo of the tall side when you ask for a quote, so we bring the right gear.",
        },
    ],
    ctaLine: "Gutters, windows or the whole house: free quotes for Attadale homes.",
    nearby: [
        { slug: "bicton", name: "Bicton" },
        { slug: "alfred-cove", name: "Alfred Cove" },
        { slug: "applecross", name: "Applecross" },
        { slug: "melville", name: "Melville" },
        { slug: "myaree", name: "Myaree" },
        { slug: "palmyra", name: "Palmyra" },
    ],
};

export default attadale;
