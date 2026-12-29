import type { AreaPage } from "./index";

const fremantle: AreaPage = {
    slug: "fremantle",
    name: "Fremantle",
    // Source: https://www.fremantle.wa.gov.au/
    council: "City of Fremantle",
    heroLine: "Window and pressure cleaning for Fremantle homes, shops and cafes.",
    metaDescription: "Window and pressure cleaning in Fremantle for homes, apartments and shops. Windows from $159, shopfronts from $120, gutters from $290. Free quotes.",
    guideHeading: "Window and pressure cleaning in Fremantle: old limestone, sea air and shopfronts",
    answer:
        "Aspect Window Cleaning cleans windows, shopfronts, gutters and driveways in Fremantle. The buildings run from old limestone to blocks of flats, so how we clean changes with the job. We do homes, shops, cafes and offices, inside and out. Quotes are free.",
    seeHeading: "Fremantle at a glance",
    see: [
        {
            title: "Built from local limestone.",
            // City of Fremantle, Heritage Building Conservation Technical Advice Sheet 3, "Looking after limestone walls"
            // (April 2015): "the stone was quarried right here beneath the city"; "Don't sandblast or use high pressure water
            // jets, for they will damage stone and mortar."
            // Source: https://www.fremantle.wa.gov.au/wp-content/uploads/2025/04/Heritage-Building-Conservation-Technical-Advice-Sheet-3-Looking-after-limestone-walls.pdf
            text: "So many older buildings here are limestone because it was quarried on the spot. The City of Fremantle tells owners to keep high-pressure water off those walls, as it damages the stone and the mortar.",
        },
        {
            title: "Shopfronts right on the footpath.",
            // West End, Fremantle (place 25225), State Register of Heritage Places, registered 18 July 2017: "attached buildings
            // two to three storeys in height, of stone or rendered masonry constructed to the street boundary"; High Street
            // "comprises buildings with shop-fronts and verandahs or street awnings".
            // Source: https://inherit.dplh.wa.gov.au/public/inventory/details/492237eb-3964-4e3e-8cfb-79ceb66bebd6
            // "Area includes 250 buildings": WA Government media statement, 18 July 2017.
            // Source: https://www.wa.gov.au/government/media-statements/McGowan%20Labor%20Government/Fremantle%27s-West-End-to-be-permanently-heritage-listed-20170718
            text: "The West End was permanently added to the State heritage register in 2017. Its 250 buildings are typically two or three storeys and stand right at the street edge, and High Street is lined with shopfronts under verandahs and awnings.",
        },
        {
            title: "Fewer houses, more terraces and flats.",
            // ABS 2021 QuickStats, Fremantle (SAL50522): 4,068 occupied private dwellings; separate house 39.9% (Western
            // Australia 79.7%); semi-detached, row or terrace house, townhouse etc 32.1%; flat or apartment 27.4%.
            // Source: https://www.abs.gov.au/census/find-census-data/quickstats/2021/SAL50522
            text: "In the 2021 census, 39.9% of Fremantle's 4,068 occupied homes were separate houses, against 79.7% across the state. Another 32.1% were terraces, townhouses or similar, and 27.4% were flats.",
        },
    ],
    jobHeading: "How we clean in Fremantle",
    job: [
        // This page's own earlier text (lib/perth_suburbs.json, Fremantle, cleaning_strategy): "For heritage timber double-hung
        // sashes, fragile leadlights, and vintage colonial glazing, we avoid high-pressure water that could penetrate aging
        // putty seals"; hand applicators, pH-neutral solution and squeegees.
        "Timber sash windows and leadlights are washed and squeegeed by hand, with a mild solution. We keep pressure hoses away from them, because water can get in past old putty.",
        // Sea breeze: "The Fremantle Doctor is a local term given to the afternoon sea breeze that affects the Perth region";
        // "In almost all instances it arrives from a southwesterly direction during the late afternoon."
        // Source: https://media.bom.gov.au/social/blog/2132/meet-the-locals-when-the-weather-gives-the-place-character/
        // Salt, and every 2 to 4 months for "Coastal Areas (e.g., Fremantle, Cottesloe, Scarborough)": our guide in
        // content/blogs.ts.
        "The Fremantle Doctor, the south-westerly that arrives late in the afternoon, brings salt that dries on the glass. We wash it off with purified water. This close to the ocean, we suggest having the windows done every 2 to 4 months.",
        // Rotary flat-surface cleaners: app/pricing/page.tsx. "using lower pressure for delicate materials like render and timber,
        // and higher pressure for concrete and brick": app/services/pressure-washing/page.tsx.
        "Driveways, paths and courtyards get a rotary surface cleaner. Concrete and brick can take more pressure than timber or render, so we set it to suit what you have.",
    ],
    // No review here: none of our Google reviews names Fremantle (checked 26 Dec 2026).
    // Prices: app/pricing/page.tsx (single storey $159 / $279; double storey $279 / $499; apartment $169 / $309; driveways $190;
    // gutters $290 / $450). Ahmed, 19 Dec 2026: $120 is the minimum for any job, so shopfronts start there, and the driveway
    // price is only for a driveway booked with another service.
    prices:
        "Windows start at $159 outside or $279 inside and out on one level, $279 or $499 on two, and $169 or $309 for an apartment. Shopfronts start at $120, our minimum for any job. Pressure cleaning a driveway is from $190 when you book it with another service. Gutters are from $290, or $450 on two levels.",
    faqTitle: "Questions about window and pressure cleaning in Fremantle",
    faqs: [
        {
            // "If you're unsure about a specific surface, just ask - we'll advise the safest and most effective approach."
            // (app/services/pressure-washing/page.tsx)
            question: "Is pressure cleaning safe for my old paving?",
            answer: "The City's advice is about walls. With paving it depends on what it's made of and how worn it is, so send us a few photos and we'll tell you the safest way to clean it before you book.",
        },
        {
            // "an annual pressure wash is sufficient ... Properties near bushland, coastal areas, or with heavy tree coverage may
            // benefit from cleaning every six months due to increased moss, algae, and debris buildup."
            // (app/services/pressure-washing/page.tsx)
            question: "How often does a driveway near the coast need pressure cleaning?",
            answer: "Once a year suits most homes. By the coast, or under trees, moss and algae can come back sooner, so every six months may suit you better.",
        },
        {
            // Shopfronts: "Includes wiping all frames, sills, and glass"; offices "up to 4 storeys" (app/pricing/page.tsx).
            // "We operate 24 hours a day, 7 days a week."
            // (app/services/commercial-window-cleaning/page.tsx).
            question: "Do you clean shop and cafe windows in Fremantle?",
            answer: "Yes, frames and sills included. We work any hour, so tell us when you're closed. We can do upstairs offices too, up to four storeys. If there's a verandah in the way, mention it when you ask for a quote.",
        },
        {
            // app/services/gutter-cleaning/page.tsx: downpipes flushed, debris removed.
            question: "Can you clean the gutters on a terrace or townhouse?",
            answer: "Yes. We clear them, flush the downpipes and take the mess away. If you share walls with next door, tell us how to reach the back.",
        },
        {
            // "identical transparent pricing across all Perth suburbs" (lib/perth_suburbs.json, coverage_guarantee).
            question: "Do you clean in North, South and East Fremantle too?",
            answer: "Yes, for the same prices. Each one has its own page, linked above.",
        },
    ],
    ctaLine: "House, shop or driveway: tell us what needs cleaning in Fremantle and we'll give you a price.",
    nearby: [
        { slug: "north-fremantle", name: "North Fremantle" },
        { slug: "south-fremantle", name: "South Fremantle" },
        { slug: "east-fremantle", name: "East Fremantle" },
        { slug: "beaconsfield", name: "Beaconsfield" },
        { slug: "white-gum-valley", name: "White Gum Valley" },
        { slug: "hilton", name: "Hilton" },
    ],
};

export default fremantle;
