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
        "Aspect Window Cleaning cleans windows, gutters and solar panels for homes across Floreat, a short drive from our Nedlands base. Nine in ten Floreat homes are separate houses under one of the Town of Cambridge's highest tree canopies, so we look after the whole house: glass inside and out, frames, sills, flyscreens and gutters.",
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
        {
            title: "Bushfire-prone beside Bold Park.",
            // "Major reserves and adjacent residential properties in City Beach, Mt Claremont, and Floreat are designated
            // bushfire-prone areas." Source: https://www.cambridge.wa.gov.au/Plan-Build/Planning/Planning-Framework/Bushfire-Prone-Areas
            // "The fire started in Bold Park"; the advice warning covered "parts of City Beach, Floreat and Mount
            // Claremont". Source: https://aapnews.aap.com.au/news/warning-of-bushfire-threat-to-homes-in-perth-s-west
            // The year: The New Daily filed its report of the Bold Park fire under 2023/10/23, a Monday, as in AAP's "early on
            // Monday". Source: https://www.thenewdaily.com.au/news/state/wa/2023/10/23/bushfire-perth-bold-park
            text: "The Town of Cambridge designates its major reserves, and the homes beside them in Floreat, City Beach and Mount Claremont, as bushfire-prone. In 2023 a fire that started in Bold Park put parts of Floreat under a bushfire advice warning.",
        },
    ],
    jobHeading: "How we clean in Floreat",
    job: [
        // Our gutter service: debris removal and downpipe flushing (the services list on this page, and
        // app/services/gutter-cleaning).
        "Under this much canopy, gutters fill with leaves and bark long before you notice. We clear the debris and flush the downpipes.",
        // DFES, 13 October 2025: "In the lead-up to summer residents are encouraged to: ... clear gutters and
        // undergrowth", and embers "can travel kilometres ahead of the fire front".
        // Source: https://news.dfes.wa.gov.au/media-releases-feature-stories/dfes-burn-smart-2025/
        "Beside the bush, a clear gutter matters for more than rainwater. DFES asks residents to clear their gutters in the lead-up to summer, because embers can travel kilometres ahead of a fire and dry leaves in a gutter can catch.",
        "Leaves and dust settle on solar panels too, most of all under a street tree. We wash them with pure water, so nothing is left on the glass to dry into spots.",
    ],
    // Prices: app/pricing/page.tsx (gutters $290 / $450; windows single storey $159 / $279, double storey $279 / $499).
    prices:
        "Gutters start at $290 on a single-storey home and $450 on a double-storey. Windows start at $159 outside only or $279 inside and out on a single-storey house, and at $279 or $499 on a double-storey.",
    faqTitle: "Questions about window and gutter cleaning in Floreat",
    faqs: [
        {
            question: "How often should gutters be cleaned in Floreat?",
            answer: "It depends on the trees over and around your roof. Under a canopy as thick as Floreat's, gutters are worth checking every year before the winter rain, and again in spring if your home backs onto a reserve.",
        },
        {
            question: "Do you clean solar panels under trees in Floreat?",
            answer: "Yes, on their own or on the same visit as your windows or gutters. Solar panel cleaning prices are on our prices page.",
        },
        {
            // Windows and gutters on one visit: his "Roof-to-Glass Gutter Combo" offer (components/SummerPromotions.tsx,
            // shown on /pricing).
            question: "Can you clean the windows and gutters in one visit?",
            answer: "Yes. Tell us you'd like both when you book and we'll quote them together.",
        },
        {
            // The DFES map and the Town's online maps, and the extra planning and building requirements: the Town of
            // Cambridge's Bushfire Prone Areas page (source above).
            question: "How do I check if my Floreat home is bushfire-prone?",
            answer: "Look up your address on the DFES Map of Bush Fire Prone Areas, or on the Town of Cambridge's online maps. It matters most if you plan to build or extend, because extra planning and building rules can apply there.",
        },
        {
            // Standard packages: "wiping exterior frames and sills, and dusting flyscreens"; Supreme: "removing and
            // deep-washing flyscreens and HEPA-vacuuming tracks and sliding channels" (app/pricing/page.tsx).
            question: "Do you clean flyscreens and window tracks in Floreat?",
            answer: "Yes. Our Standard packages wipe the outside frames and sills and dust the flyscreens. The Supreme package also takes the flyscreens out to wash them and vacuums the tracks and sliding channels, which helps where leaves and dust blow in from the trees.",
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
