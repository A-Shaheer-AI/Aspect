import type { AreaPage } from "./index";

const applecross: AreaPage = {
    slug: "applecross",
    name: "Applecross",
    // Source: https://www.melvillecity.com.au/our-city/about-our-city/city-profile-and-demographics
    council: "City of Melville",
    heroLine: "Window cleaning for Applecross houses, townhouses and freshly renovated homes.",
    metaDescription: "Window cleaning in Applecross for houses, townhouses and renovated homes. Two-storey from $279 outside or $499 inside and out. Free quotes.",
    guideHeading: "Window cleaning in Applecross: jacaranda streets and renovated homes",
    answer:
        "Aspect Window Cleaning cleans windows, glass balustrades and gutters for homes in Applecross. In 2026 we cleaned a two-storey home here after building and rendering work. We also do regular cleans, inside and out, for houses, townhouses and apartments. Quotes are free.",
    seeHeading: "Applecross at a glance",
    see: [
        {
            title: "Mostly houses, with plenty of townhouses.",
            // ABS 2021 QuickStats, Applecross (SAL50022): 2,790 occupied private dwellings; separate house 61.9%,
            // semi-detached, row or terrace house, townhouse etc 21.5%, flat or apartment 16.6%.
            // Source: https://www.abs.gov.au/census/find-census-data/quickstats/2021/SAL50022
            text: "Applecross had 2,790 occupied homes at the 2021 census. Six in ten (61.9%) were separate houses, 21.5% were townhouses, terraces or similar, and 16.6% were flats or apartments.",
        },
        {
            title: "Street trees on the heritage survey.",
            // "Jacaranda and Plane - Street Trees", place AP21 in the City of Melville's 2019 Local Heritage Survey (place
            // 25388 on inHerit): "Applecross has streets lined with mature jacaranda trees and plane trees". The same
            // record: "Applecross hosts a 'Jacaranda Festival' each year in November."
            // Source: https://inherit.dplh.wa.gov.au/public/inventory/details/1db2e1ef-10a5-4877-a716-5975af7923df
            text: "The mature jacarandas and plane trees on Applecross's verges have their own entry in the City of Melville's heritage survey. The village holds a Jacaranda Festival each November.",
        },
        {
            title: "Towers by Canning Bridge.",
            // Sabina, 908 Canning Highway, Applecross: completed in 2020, 164 residences over 30 levels.
            // Source: https://www.finbar.com.au/developments/sabina
            text: "Sabina, on Canning Highway, was finished in 2020 with 164 homes over 30 levels. Windows at that height need a rope-access team, which is a different job from cleaning a house.",
        },
    ],
    jobHeading: "How we clean in Applecross",
    job: [
        // Our own Google post of 13 November 2026, "5-Star Post-Construction Detail in Applecross!": a two-storey
        // post-construction and post-rendering clean; limestone render and paint residue off the glass, dust and handprints
        // off the balustrades, flyscreens deep-cleaned, frames and tracks scrubbed.
        "The home we cleaned after its building work had limestone render and paint on the glass, handprints on the balustrades and dusty flyscreens. We cleaned the lot, and scrubbed the frames and tracks.",
        // Same post: "incorrectly removing render can easily scratch glass".
        "If your windows have render on them too, don't scrape at it. Taken off the wrong way, it can easily scratch the glass, and a scratch doesn't clean off.",
        // Jacarandas in Perth: "October through early December the ideal time to catch them, with the trees usually at their best
        // in November".
        // Source: https://soperth.com.au/lifestyle/seeing-purple-best-jacaranda-locations-in-perth-35500
        // Plane trees: "large leaves, mid to dark green that turn yellow to brown in Autumn"; the same guide pictures "Plane
        // trees along Kintail Rd, Applecross".
        // Source: City of Melville, Street Tree Species Guide: London Plane Tree (copy kept by the Internet Archive)
        // https://web.archive.org/web/20250408214734/https://www.melvillecity.com.au/CityOfMelville/media/Documents-and-PDF-s/Street-Tree-Species-Guide-Platanus-x-acerifolia-London-Plane-Tree.pdf
        // Early leaf drop in a hot summer: https://perthvoiceinteractive.com/2022/01/21/hot-plane-trees-losing-their-cool/
        "The street trees take turns. Jacarandas flower from about October to early December. Plane trees, like the ones along Kintail Road, drop their big leaves in autumn, and a very hot summer can bring some down early. Near both, your sills and gutters catch the flowers and then the leaves.",
    ],
    // A Google review of a job in this suburb, 12 November 2026: a two-storey house, recently renovated and re-rendered,
    // windows and internal glass balustrade. Word for word: the review's last sentence.
    review: {
        quote: "Very responsive, good price and great attention to detail.",
        name: "Hannah Hopkins",
        about: "Windows and an indoor glass balustrade in a renovated two-storey Applecross house, reviewed November 2026",
    },
    // Prices: app/pricing/page.tsx (double storey $279 / $499 / Supreme $859; single storey $159 / $279 / $479; apartment
    // $169 / $309). Supreme covers "paint overspray, plaster, cement render splatter"; balustrades are an add-on there.
    prices:
        "Paint, plaster or render on the glass needs our Supreme package, from $479 on one level or $859 on two. A regular two-storey clean starts at $279 outside or $499 inside and out. On one level that's $159 or $279, and for an apartment $169 or $309. Glass balustrades are an add-on.",
    faqTitle: "Questions about window cleaning in Applecross",
    faqs: [
        {
            // Supreme package: paint overspray, plaster, cement render, construction silicone and stickers (app/pricing/page.tsx).
            question: "Can you clean the windows after a renovation in Applecross?",
            answer: "Yes. Book us once the trades have packed up, and tell us what's stuck to the windows: paint, plaster, silicone or sticker glue. Photos help us quote it properly the first time.",
        },
        {
            // The review above: "our windows and internal glass balustrade".
            question: "Do you clean glass balustrades inside the house?",
            answer: "Yes, on the same visit as your windows. Tell us roughly how many panels you have and we'll price them together.",
        },
        {
            question: "When should I book if there's a jacaranda on my verge?",
            answer: "Once it has finished flowering. Any earlier and fresh petals can land on the clean glass. If you have a home open or a party before then, give us the date and we'll plan around it.",
        },
        {
            // Up to four storeys by pole or qualified lift operator: Ahmed's word (Google profile approvals, 19 Dec 2026).
            question: "Do you clean apartment windows near Canning Bridge?",
            answer: "Yes, up to four storeys, from the ground or with a qualified lift operator. For anything higher, call us before you book.",
        },
        {
            // Our case study: mount-pleasant-pre-sale-window-cleaning (content/case-studies.ts). Quoted the same day, cleaned
            // the next day by four people in about four hours: louvres, tracks, flyscreens and pool fencing.
            question: "How quickly can you clean a house before it goes on the market?",
            answer: "In next-door Mount Pleasant we quoted a seller's home one day and cleaned it the next. Four of us did the louvres, tracks, flyscreens and pool fence in about four hours, ready for the photos.",
        },
    ],
    ctaLine: "Just renovated, or just due a clean? Free quotes for Applecross homes.",
    nearby: [
        { slug: "ardross", name: "Ardross" },
        { slug: "mount-pleasant", name: "Mount Pleasant" },
        { slug: "alfred-cove", name: "Alfred Cove" },
        { slug: "attadale", name: "Attadale" },
        { slug: "booragoon", name: "Booragoon" },
        { slug: "myaree", name: "Myaree" },
    ],
};

export default applecross;
