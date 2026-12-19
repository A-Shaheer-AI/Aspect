import type { AreaPage } from "./index";

const subiaco: AreaPage = {
    slug: "subiaco",
    name: "Subiaco",
    // City of Subiaco; the Town of Cambridge also covers a small section of the suburb.
    // Source: https://www.cambridge.wa.gov.au/About/Town-Profile
    council: "City of Subiaco",
    heroLine: "Window cleaning for Subiaco's character houses, apartments and rentals.",
    metaDescription: "Window cleaning in Subiaco for character houses, apartments and rentals. Single-storey inside and out from $279. Police-cleared, $20M insured.",
    guideHeading: "Window cleaning in Subiaco: old houses beside new towers",
    answer:
        "Aspect Window Cleaning cleans windows across Subiaco from our base in Nedlands, a short drive away. We clean glass inside and out, with pure water outside, wipe frames, sills and flyscreens, and reach up to four storeys by pole or with a qualified lift operator. In Subiaco we've worked with a property manager from a renovation through to auction day.",
    seeHeading: "Subiaco at a glance",
    see: [
        {
            title: "More apartments than houses.",
            // ABS 2021 QuickStats, Subiaco (SAL51416): 4,482 occupied private dwellings; flat or apartment 41.7%,
            // separate house 38.8%, semi-detached/townhouse 19.3%; rented 45.0%.
            // Source: https://abs.gov.au/census/find-census-data/quickstats/2021/SAL51416
            text: "At the 2021 census, 41.7% of Subiaco's 4,482 occupied homes were flats or apartments and 38.8% were separate houses, and 45% were rented. A lot of the glass here is looked after by a strata manager, a landlord or a property manager, not only the people living behind it.",
        },
        {
            title: "Federation and Inter-War streets.",
            // Union & Redfern Street heritage area: mostly single storey, Federation (Queen Anne) houses on one side,
            // Inter-War California Bungalows on the other.
            // Source: https://www.subiaco.wa.gov.au/docs/heritage-database/heritage-place-record-union-and-redfern-street-her
            // Hamersley Road Group heritage area: Federation / late Gold Boom (1890s to 1910s) and Inter-War.
            // Source: https://www.subiaco.wa.gov.au/docs/heritage-database/heritage-place-record-hamersley-road-group-heritag
            // Park Street heritage area: mostly single-storey houses.
            // Source: https://www.subiaco.wa.gov.au/media/4lof1zd5/local-planning-policy-3-15-park-street-heritage-area_1.pdf
            text: "Heritage areas such as Union and Redfern Streets, the Hamersley Road group and Park Street are mostly single-storey houses from the 1890s to the 1930s. On Redfern Street, Federation houses face Inter-War bungalows across the road.",
        },
        {
            title: "Tall buildings, old and planned.",
            // Wandana, 93 Thomas St: a ten-storey block and two three-storey blocks, built from 1956.
            // Source: https://inherit.dplh.wa.gov.au/Public/Inventory/Details/55fab9ff-2eee-41d5-bd71-db8472318b37
            // Subi Centro: 80 ha, 800 to 900 new dwellings, railway sunk.
            // Source: https://www.wa.gov.au/government/media-statements/Gallop%20Labor%20Government/State-Government-delivers-Subi-Centro-back-to-City-of-Subiaco-20050918
            // Subi East: Oval lots up to 30 storeys; former hospital lots up to 17 storeys.
            // Sources: https://www.wa.gov.au/government/media-statements/Cook-Labor-Government/Subiaco-Oval-lots-to-deliver-over-400-new-homes--20230816
            // https://www.wa.gov.au/government/media-statements/Cook%20Labor%20Government/First-residential-lots-released-at-Princess-Margaret-Hospital-site-20260304
            text: "Wandana on Thomas Street has stood ten storeys tall since the 1950s. Sinking the railway freed land for Subi Centro, planned for 800 to 900 new homes, and the Subi East sites at the old Oval and hospital are proposed for towers of up to 30 and 17 storeys.",
        },
        {
            title: "Gum trees and Kings Park.",
            // The City's Verge Tree Request list: 10 of its 12 species are eucalypts, tuart among them.
            // Source: https://www.subiaco.wa.gov.au/residents/in-your-street/trees-verges/
            // Kings Park bushland: tuart, jarrah, marri, banksia, sheoak. The park borders Subiaco's south-east edge,
            // about 1.1 km from Subiaco station in a straight line (OpenStreetMap).
            // Source: https://www.bgpa.wa.gov.au/kings-park/area/bushland
            text: "Most trees on the City's verge-tree list are eucalypts, tuart among them, and Kings Park's tuart, jarrah and marri bushland borders the suburb's south-east edge. Leaves and bark end up in gutters and on sills.",
        },
    ],
    jobHeading: "How we clean in Subiaco",
    job: [
        // From our case study: post-renovation-to-auction-window-cleaning-subiaco (content/case-studies.ts).
        "The Subiaco home in our case study had a bit of everything: delicate vintage windows, large modern panels, sliding doors, skylights and a glass pool fence. After the renovation, the glass was covered in paint marks, oil and builders' dust, and each kind of glass needed its own approach.",
        "We cleaned it three to four times over about six months, working with the property manager: a full clean before the photos and home opens, and a touch-up in auction week. Knowing the house made every visit quicker.",
        // Up to four storeys by pole or qualified lift operator: Ahmed's word (Google profile approvals, 19 Dec 2026).
        "We reach apartments and townhouses up to four storeys from the ground, with pure water poles or a qualified lift operator. A tower like Wandana, or the ones proposed for Subi East, needs a look at the building first and a quote of its own.",
    ],
    // Prices: app/pricing/page.tsx (single storey $159 / $279, double storey $279 / $499, apartment $169 / $309).
    prices:
        "A single-storey house starts at $159 for the outside only, or $279 inside and out. A double-storey house starts at $279 outside or $499 inside and out, and an apartment at $169 outside or $309 inside and out.",
    localWork: {
        text: "The full story of a Subiaco home we looked after from its post-renovation clean to auction day, with photos from the job.",
        href: "/case-studies/post-renovation-to-auction-window-cleaning-subiaco",
        linkText: "Read the Subiaco case study",
    },
    faqTitle: "Questions about window cleaning in Subiaco",
    faqs: [
        {
            question: "Can you work with my property manager or agent in Subiaco?",
            answer: "Yes. In our Subiaco case study we worked closely with the property manager: three to four cleans over about six months, from the clean after the renovation to a touch-up in auction week. We can sort out access and timing with whoever manages the property.",
        },
        {
            question: "Do you clean Subiaco apartments and strata buildings?",
            answer: "Yes, up to four storeys from the ground, using pure water poles or a qualified lift operator. Taller buildings, like the towers proposed for Subi East, need a site visit and a quote of their own.",
        },
        {
            question: "Do you clean the windows on older Subiaco houses?",
            answer: "Yes. Subiaco's heritage streets, such as Union and Redfern, are mostly Federation and Inter-War houses, and the home in our case study had delicate vintage windows beside skylights and a glass pool fence. Tell us about your windows when you book.",
        },
        {
            question: "What does window cleaning cost in Subiaco?",
            answer: "A single-storey house starts at $159 for the outside only, or $279 inside and out. A double-storey house starts at $279 outside or $499 inside and out, and an apartment at $169 outside or $309 inside and out. Bigger buildings get a free quote.",
        },
    ],
    ctaLine: "Free quotes for Subiaco houses, apartments and rentals, and we can work with your property manager.",
    nearby: [
        { slug: "jolimont", name: "Jolimont" },
        { slug: "floreat", name: "Floreat" },
        { slug: "daglish", name: "Daglish" },
        { slug: "shenton-park", name: "Shenton Park" },
        { slug: "west-leederville", name: "West Leederville" },
        { slug: "nedlands", name: "Nedlands" },
    ],
};

export default subiaco;
