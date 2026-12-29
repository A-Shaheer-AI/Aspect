import type { AreaPage } from "./index";

const dalkeith: AreaPage = {
    slug: "dalkeith",
    name: "Dalkeith",
    council: "City of Nedlands",
    heroLine: "Window and gutter cleaning for Dalkeith's bungalows, new builds and river homes.",
    metaDescription: "Window and gutter cleaning in Dalkeith, for bungalows, new builds and river homes. Windows from $159 outside or $279 inside and out, gutters from $290.",
    guideHeading: "Window cleaning in Dalkeith: big houses and small panes",
    // "The price you are quoted is the price on your invoice" (app/pricing/page.tsx).
    answer:
        "Aspect Window Cleaning cleans windows and gutters for homes in Dalkeith. We do the glass inside and out, wipe down the frames and sills, and can clear the gutters on the same visit. Quotes are free, and the price we quote you is the price on your invoice.",
    seeHeading: "Dalkeith at a glance",
    see: [
        {
            title: "Nearly all houses, and large ones.",
            // ABS 2021 QuickStats, Dalkeith (SAL50374): 1,423 occupied private dwellings; separate house 1,370 (96.3%); 4 or more
            // bedrooms 1,069 (75.2%; Western Australia 44.7%).
            // Source: https://www.abs.gov.au/census/find-census-data/quickstats/2021/SAL50374
            text: "In the 2021 census, 1,370 of Dalkeith's 1,423 occupied homes were separate houses. Three in four had at least four bedrooms, compared with 44.7% of homes statewide.",
        },
        {
            title: "Bungalows beside modern homes.",
            // "Housing density is low, with substantial dwellings set on large lots, nearly all of which are 1,012m2 in area. There is
            // an even mix of established character homes and new modernist architecture. The established character homes are mostly
            // single storey Californian Bungalows".
            // Source: City of Nedlands Local Planning Strategy, endorsed 26 September 2017, page 146
            // https://www.wa.gov.au/system/files/2021-11/LST-Nedlands_Local_Planning_Strategy.pdf
            text: "The City of Nedlands' 2017 planning strategy describes an even mix of modern homes and older character ones. The older ones are mostly single-storey Californian bungalows. It says nearly every lot is 1,012 square metres, about a quarter of an acre.",
        },
        {
            title: "Leadlights and small panes.",
            // Old English is "a popular inter-war style in Nedlands and Dalkeith" (25 Birdwood Parade, whose "ground floor windows are
            // timber-framed multi-paned casement windows"), pages 73 and 74. 15 Browne Avenue, same style, page 105: "Windows are
            // timber-framed leadlights, some with tile sun shades above."
            // Source: City of Nedlands Municipal Heritage Inventory 2012 (final draft, February 2014)
            // https://nedlands.wa.gov.au/documents/491/local-heritage-survey
            text: "Old English was a popular style here between the wars. The City's heritage records describe one Dalkeith house in that style with leadlight windows, and another with timber windows made up of small panes.",
        },
        {
            title: "River views on a slope.",
            // "Birdwood Parade, Jutland Parade and Victoria Avenue all have views to the Swan River with sloping topography"; "These
            // areas with river views have substantial, grand dwellings, most of multiple levels set on sloping blocks. ... Most
            // include large front fences which seclude them from the street." Page 147 of the planning strategy above.
            text: "Birdwood Parade, Jutland Parade and Victoria Avenue look out on the Swan River and have sloping ground. The City's strategy says most of the big homes there are on several levels, and most have large front fences.",
        },
    ],
    jobHeading: "How we clean in Dalkeith",
    job: [
        // Our case study: grounded-office-window-cleaning-west-perth (content/case-studies.ts): "holding up to 24 individual miniature
        // glass panes per partition. Cleaning dozens of small panes is significantly more labor-intensive than squeegeeing wide glass
        // panels: every individual square requires precision hand blade work".
        "Small panes take a lot longer than one wide sheet of glass. In a West Perth office we cleaned dividers with up to 24 little panes in each, every one by hand. If your windows are like that, let us know before we quote.",
        // Our case study shown on this page: post-renovation-to-auction-window-cleaning-subiaco (content/case-studies.ts): "large
        // glass panels, sliding doors, delicate vintage windows, skylights, and glass pool fencing"; "a 'one size fits all' approach
        // wouldn't work"; "which glass needs a gentler approach".
        "The Subiaco house in our case study further down had delicate vintage windows, large modern panels, skylights and a glass pool fence, all in one home. Some of that glass needs a gentler approach than the rest, so we don't treat it all the same way.",
        // Poles up to four storeys: Ahmed's word (Google profile approvals, 19 Dec 2026). "This eliminates the need for heavy ladders
        // on your tile or Colorbond roof" (app/services/residential-window-cleaning/page.tsx).
        "On a tall house, we can wash the outside glass from the ground. We use purified water and poles that reach up to four storeys, so we don't need ladders on your roof to do the windows.",
    ],
    // No review here: none of our 67 Google reviews names Dalkeith (all checked, 26 Dec 2026).
    // Prices: app/pricing/page.tsx (windows single storey $159 / $279, double storey $279 / $499; gutters $290 / $450; add-ons "include
    // ... glass pool fencing, balustrades, and skylights"). More bedrooms, higher price: the estimator adds an amount for each one
    // (components/ResidentialEstimator.tsx).
    prices:
        "Windows start at $159 for the outside of a single-storey home, or $279 inside and out. A two-storey home starts at $279 for the outside, or $499 inside and out. Gutters are from $290, or $450 on two storeys. These are starting prices, and a home with four or more bedrooms will usually cost more. Pool fences, balustrades and skylights are add-ons.",
    faqTitle: "Questions about window cleaning in Dalkeith",
    faqs: [
        {
            // app/pricing/page.tsx lists single storey and double storey only. "For custom architectural homes, ... an experienced
            // technician visits in person ..., providing a fixed written quote with zero obligation." (same page)
            question: "What does it cost to clean a house with three levels?",
            answer: "Our house prices cover one and two storeys, so we'd work out a price for yours. Photos of each side of the house help us start, or we can come and look, then give you a fixed price in writing.",
        },
        {
            // "For difficult-access interior glass (such as high stairwell voids), our technician performs an access check and quotes a
            // fixed price upfront." (app/pricing/page.tsx)
            question: "Can you clean the inside of a high window over the stairs?",
            answer: "Yes, if we can get to it safely. We check that first, then tell you the price before we start.",
        },
        {
            // "If you have booked an exterior-only clean, you don't need to be home as long as we have unlocked side gate access,
            // exterior power/water taps accessible, and pets secured indoors. For interior cleaning, an adult must be present".
            // (app/services/residential-window-cleaning/page.tsx)
            question: "My house is behind a front gate. Do I need to be home?",
            answer: "Not if you're only having the outside done. Leave the gates unlocked, keep any pets indoors, and make sure we can get to an outside tap and power point. For the inside, an adult needs to be there to let us in.",
        },
        {
            // Our own guide (content/blogs.ts, how-often-should-perth-homes-clean-their-windows) names Dalkeith among the leafy suburbs:
            // "every 8 to 12 weeks", because of "eucalyptus resin, tree sap, bird droppings, and seasonal pollen"; "Quarterly cleaning
            // is generally the sweet spot". Without "dense, overhanging tree canopies": "every 3 to 6 months". Quarterly also suits
            // "garden reticulation" (app/pricing/page.tsx).
            question: "How often should windows be cleaned in Dalkeith?",
            answer: "About every three months if you have trees or sprinklers close to the glass. Sap, pollen and bird droppings bake on in the sun, and sprinklers can leave marks. If you have neither, every three to six months is usually enough.",
        },
        {
            // "a single standard window clean will NOT remove heavy bore water scale"; "Fix or Re-Angle Your Reticulation Sprinklers";
            // "Deeply etched glass may require dual applications"; "For heavily stained panels, explore our Supreme Detailing package"
            // (content/blogs.ts). "If only a few specific panes suffer from sprinkler mineral etching, we can quote a standard clean with
            // detailing applied only to the affected panels." (app/pricing/page.tsx)
            question: "Can you get sprinkler marks off my windows?",
            answer: "Usually, yes, but it's a separate treatment from a standard clean. Our Supreme package covers the whole house, or we can treat only the windows that need it. Turn the sprinklers away from the glass first, or the marks will come back. Badly marked glass can take more than one treatment, and marks left too long can be permanent.",
        },
        {
            // "All pruning of street trees requires City approval and pruning is only to be undertaken by persons authorised by the City
            // of Nedlands"; where it "is not associated with matters of safety or tree health, the ratepayer shall bear 100% of the
            // cost to prune the tree if approved."
            // Source: City of Nedlands, Street Trees council policy https://nedlands.wa.gov.au/documents/238/street-trees
            // Gutters "at least twice a year - once in autumn after leaves have fallen, and once in spring. Homes near large trees ... may
            // need cleaning three to four times per year"
            // (app/services/gutter-cleaning/page.tsx).
            question: "Will the City of Nedlands prune the street tree that fills my gutters?",
            answer: "You can ask. Unless the pruning is for safety or the tree's health, the City's policy is that you pay the full cost, and only if it's approved. You can't prune it yourself. Most homes need their gutters cleaned at least twice a year, in autumn once the leaves are down and again in spring. With a large tree close by, it may be three or four times.",
        },
    ],
    ctaLine: "Tell us about your Dalkeith home, and we'll work out a price for the windows, the gutters or both.",
    nearby: [
        { slug: "nedlands", name: "Nedlands" },
        { slug: "claremont", name: "Claremont" },
        { slug: "crawley", name: "Crawley" },
        { slug: "swanbourne", name: "Swanbourne" },
        { slug: "peppermint-grove", name: "Peppermint Grove" },
        { slug: "subiaco", name: "Subiaco" },
    ],
};

export default dalkeith;
