// Suburb pages with words of their own.
//
// A suburb listed here gets its own local guide, questions, prices line and nearby links on /locations/<slug>, in place
// of the template text every other suburb page shares. Every other suburb page is unchanged.
//
// The rule for what goes in a file:
// - A local fact carries its public source in a comment beside it.
// - Anything about our own work comes from our published case studies or Ahmed's word, never a guess.
// - Prices are the published ones on app/pricing/page.tsx, with a comment naming them. If those change, change these.
// - A sentence that would still be true with another suburb's name in it doesn't belong here.

import subiaco from "./subiaco";
import floreat from "./floreat";
import jolimont from "./jolimont";
import applecross from "./applecross";
import attadale from "./attadale";
import fremantle from "./fremantle";
import ardross from "./ardross";
import melville from "./melville";
import dalkeith from "./dalkeith";

export interface AreaFact {
    /** Short lead-in, shown in bold. */
    title: string;
    text: string;
}

export interface AreaPage {
    slug: string;
    name: string;
    /** The council(s), shown in the hero and the guide's label. */
    council: string;
    /** One line under the H1. */
    heroLine: string;
    /** The page's meta description, under 160 characters. */
    metaDescription: string;
    /** The guide's heading. */
    guideHeading: string;
    /** A whole answer on its own, 40 to 60 words: who cleans windows here, and how. */
    answer: string;
    /** What we see here: local facts that change the job. */
    seeHeading: string;
    see: AreaFact[];
    /** How the job goes here. */
    jobHeading: string;
    job: string[];
    /** A Google review of a job in this suburb, quoted word for word. Leave it out where there isn't one. */
    review?: { quote: string; name: string; about: string };
    /** The confirmed prices, said the way that fits this suburb. */
    prices: string;
    faqTitle: string;
    faqs: { question: string; answer: string }[];
    /** The closing band's line. */
    ctaLine: string;
    /** Neighbouring suburb pages, by slug. Each must be a real /locations page. */
    nearby: { slug: string; name: string }[];
}

export const AREA_PAGES: Record<string, AreaPage> = {
    [subiaco.slug]: subiaco,
    [floreat.slug]: floreat,
    [jolimont.slug]: jolimont,
    [applecross.slug]: applecross,
    [attadale.slug]: attadale,
    [fremantle.slug]: fremantle,
    [ardross.slug]: ardross,
    [melville.slug]: melville,
    [dalkeith.slug]: dalkeith,
};
