import type { AreaPage } from "./index";

const floreat: AreaPage = {
    slug: "floreat",
    name: "Floreat",
    // Town of Cambridge (not the City of Perth, which it was part of until 1 July 1994); a part of the Floreat locality
    // is in the City of Nedlands.
    // Sources: https://www.cambridge.wa.gov.au/About/Town-Profile/Our-History
    // https://www.wa.gov.au/system/files/2026-03/map2_nedlands_lps3_floreat_shenton_park_local.pdf
    council: "Town of Cambridge",
    heroLine: "Window, gutter and solar panel cleaning for Floreat's family homes.",
    metaDescription: "Window and gutter cleaning for Floreat homes under one of the Town of Cambridge's highest tree canopies. Gutters from $290. Free quotes.",
    guideHeading: "Window and gutter cleaning in Floreat: houses under big trees",
    answer:
        "Aspect Window Cleaning cleans windows, gutters and solar panels for homes across Floreat, a short drive from our Nedlands base. Nine in ten Floreat homes are separate houses under one of the Town of Cambridge's highest tree canopies, so we can do the whole house in one visit: glass inside and out, frames, sills, flyscreens and gutters.",
    seeHeading: "Floreat at a glance",
    see: [
        {
            title: "Nine in ten homes are houses.",
            // ABS 2021 QuickStats, Floreat (SAL50510): 2,846 occupied private dwellings; separate house 89.9%,
            // flat or apartment 7.5%; owned outright 45.7%, owned with a mortgage 40.5%.
            // Source: https://abs.gov.au/census/find-census-data/quickstats/2021/SAL50510
            text: "At the 2021 census, 89.9% of Floreat's 2,846 occupied homes were separate houses, and 86% were owned outright or being paid off.",
        },
        {
            title: "One of Cambridge's highest tree canopies.",
            // Floreat canopy 22.7%, second highest in the Town of Cambridge after Wembley Downs (ArborCarbon / WESROC
            // report, July 2020; imagery from March 2020).
            // Source: https://www.cottesloe.wa.gov.au/documents/11858/arbor-carbon-wesroc-urban-forrest-cover-and-condition-report-july-2020
            // An avenue of pines, palms and gums on The Boulevard between Cambridge St and Chipping Rd.
            // Source: https://inherit.dplh.wa.gov.au/public/inventory/details/e41d26a7-6cde-4843-8409-0617d4b7102c
            // Bold Park: 442 ha, mostly Banksia and Tuart woodland.
            // Source: https://www.bgpa.wa.gov.au/bold-park/area/bushland
            text: "In 2020, trees covered 22.7% of Floreat, the second-highest share in the Town of Cambridge. An avenue of pines, palms and gums lines The Boulevard, and Bold Park, 442 hectares of mostly banksia and tuart woodland, is next door.",
        },
        {
            title: "The Town generally won't prune for leaves.",
            // The Town generally won't prune a street tree because it drops leaves or shades solar panels; its
            // town-wide prune runs in April and May.
            // Source: https://www.cambridge.wa.gov.au/Residents/Home-Neighbourhood/Your-property/Tree-Canopy/Street-Trees
            text: "The Town of Cambridge generally won't prune a street tree because it drops leaves or shades solar panels, and its own pruning round runs in April and May.",
        },
    ],
    jobHeading: "How we clean in Floreat",
    job: [
        // Our gutter service: debris removal and downpipe flushing (the services list on this page, and
        // app/services/gutter-cleaning). Windows and gutters on one visit: his "Roof-to-Glass Gutter Combo" offer
        // (components/SummerPromotions.tsx, shown on /pricing).
        "Under this much canopy, gutters fill with leaves and bark long before you notice. We clear the debris and flush the downpipes, and you can book the gutters and windows together, so the house is done in one visit.",
        "Leaves and dust settle on solar panels too, most of all under a street tree. We wash them with pure water, so nothing is left on the glass to dry into spots.",
    ],
    // Prices: app/pricing/page.tsx (gutters $290 / $450; windows single storey $159 / $279, double storey $279 / $499).
    prices:
        "Gutters start at $290 on a single-storey home and $450 on a double-storey. Windows start at $159 outside only or $279 inside and out on a single-storey house, and at $279 or $499 on a double-storey.",
    // Subiaco is about 3 km away in a straight line, inside Ahmed's 3 to 5 km rule for showing a nearby job (19 Dec 2026).
    // West Perth, the other job near here, is about 5.4 km away, so it isn't shown. Distances between suburb points on
    // OpenStreetMap (Nominatim), measured 19 Dec 2026.
    localWork: {
        nearby: true,
        text: "Our nearest published job is about 3 km away, in Subiaco: a home we looked after from its post-renovation clean to auction day, with photos from the job.",
        href: "/case-studies/post-renovation-to-auction-window-cleaning-subiaco",
        linkText: "Read the Subiaco case study",
    },
    faqTitle: "Questions about window and gutter cleaning in Floreat",
    faqs: [
        {
            question: "How often should gutters be cleaned in Floreat?",
            answer: "It depends on the trees over and around your roof. With one of the highest tree canopies in the Town of Cambridge, Floreat gutters are worth checking every year before the winter rain.",
        },
        {
            question: "Do you clean solar panels under trees in Floreat?",
            answer: "Yes. Leaves and dust from Floreat's street and garden trees settle on panels and can cut their output. We wash them with pure water. See our prices page for solar panel cleaning.",
        },
        {
            question: "Can you clean the windows and gutters in one visit?",
            answer: "Yes. Tell us you'd like both when you book and we'll quote them together.",
        },
    ],
    ctaLine: "Windows, gutters or both: free quotes for Floreat homes.",
    nearby: [
        { slug: "jolimont", name: "Jolimont" },
        { slug: "subiaco", name: "Subiaco" },
        { slug: "wembley", name: "Wembley" },
        { slug: "city-beach", name: "City Beach" },
        { slug: "churchlands", name: "Churchlands" },
        { slug: "mount-claremont", name: "Mount Claremont" },
    ],
};

export default floreat;
