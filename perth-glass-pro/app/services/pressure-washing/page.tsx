import { Metadata } from "next";
import { getGmbData } from "@/app/actions/gmb";
import Image from "next/image";
import Link from "next/link";
import ClickableBadge from "@/components/ClickableBadge";
import { ChevronsRight, Shield, BadgeCheck, Clock, Star, CheckCircle, CheckCircle2 } from "lucide-react";

import FAQ from "@/components/FAQ";

import CTA from "@/components/CTA";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import CaseStudiesSection from "@/components/CaseStudiesSection";

type FaqsType = {
    question: string;
    answer: React.ReactNode;
}

export const metadata: Metadata = {
    title: { absolute: "Pressure Washing Perth | High-Pressure Driveway Cleaning | Aspect" },
    description: "High-pressure cleaning for Perth driveways, patios & building exteriors. Strip away tough grime, oil & algae safely. $20M insured. Get your free fast quote!",
    alternates: { canonical: "https://aspectwindowcleaning.com.au/services/pressure-washing" }
};

const whatWeClean = [
    {
        icon: ChevronsRight,
        title: "Driveways & Pathways",
        description:
            "Years of oil drips, tyre marks, and ground-in grime don't stand a chance. We restore concrete, brick, and paved surfaces to near-new condition - the kind of clean that makes your whole property look better.",
    },
    {
        icon: ChevronsRight,
        title: "Patios & Decks",
        description:
            "Algae and mould turn timber and concrete entertaining areas into slip hazards within a single Perth winter. We strip them clean and restore the surface safely - without damaging timber grain or composite materials.",
    },
    {
        icon: ChevronsRight,
        title: "Walls & Fences",
        description:
            "Rendered walls, brick, and Colorbond fencing accumulate years of biological growth, dust staining, and cobwebs. A single pressure wash session restores them to a clean, uniform finish that lasts.",
    },
    {
        icon: ChevronsRight,
        title: "House Exterior Surfaces",
        description:
            "Perth's summer dust and winter rain leave exterior walls streaked and grimy. A full exterior house wash removes all of it - cobwebs, dust lines, algae patches, and insect nests - in a single visit.",
    },
    {
        icon: ChevronsRight,
        title: "Car Parks & Commercial Areas",
        description:
            "Oil stains, rubber skid marks, and general grime in commercial hard-stand areas create a poor first impression. Our high-volume pressure washing handles large areas efficiently with commercial-grade equipment.",
    },
    {
        icon: ChevronsRight,
        title: "Pool Surrounds & Entertaining Areas",
        description:
            "Algae growth on pool coping and surrounding tiles isn't just ugly - it's a serious slip risk. We remove it completely and safely, restoring grip and appearance to your outdoor entertaining zone.",
    },
];

const benefitsOfPressureWashing = [
    {
        number: "01",
        title: "Restore & Protect Your Property's Value",
        description:
            "Perth buyers judge a property in seconds - and dirty driveways, stained walls, and grimy fences dramatically reduce perceived value before anyone steps inside. A pressure wash session can add thousands to your property's presentation without a single renovation.",
    },
    {
        number: "02",
        title: "Eliminate Slip Hazards & Improve Safety",
        description:
            "Algae, moss, and wet grime on outdoor surfaces cause serious injuries - particularly around pools, driveways, and steps. Pressure washing removes these hazards completely. For businesses, it's also a public liability consideration - clean surfaces are safe surfaces.",
    },
    {
        number: "03",
        title: "Extend the Lifespan of Your Surfaces",
        description:
            "Biological growth on concrete and render isn't just cosmetic. Algae and lichen chemically attack the surface over time, breaking down the binder and causing surface degradation. Left too long, pressure washing alone isn't enough - resurfacing is required. Regular washing prevents that.",
    },
    {
        number: "04",
        title: "Eco-Friendly & Highly Effective",
        description:
            "Our pressure washing process uses biodegradable degreasers and pH-balanced detergents that break down stains without harming your lawn, garden beds, or stormwater system. We pre-treat, wash, and rinse thoroughly - powerful results with zero environmental guilt.",
    },
];

const whyAspectPoints = [
    {
        title: "Professional Equipment & Adjusted Pressure",
        description:
            "We use commercial-grade pressure washers with adjustable settings - matching the right pressure and nozzle to each surface type to deliver a thorough clean without any risk of damage to pavers, render, or timber.",
    },
    {
        title: "Fully Insured - $20M Cover",
        description:
            "Complete public liability insurance on every job gives you total peace of mind. We work safely and responsibly on your property from start to finish.",
    },
    {
        title: "Eco-Friendly Detergents & Safe Techniques",
        description:
            "All cleaning solutions we use are biodegradable and safe for your garden, lawn, pets, and the environment. We pre-treat stubborn stains and rinse thoroughly - leaving no chemical residue behind.",
    },
    {
        title: "100% Satisfaction Guaranteed",
        description:
            "We're not finished until you're completely happy with the result. If anything doesn't meet your expectations, we return and fix it at no extra cost - every time.",
    },
];

const processSteps = [
    {
        number: "01",
        title: "Assessment",
        description:
            "We assess the surface type, level of soiling, and any stubborn stains - then select the right pressure settings and solutions.",
    },
    {
        number: "02",
        title: "Pre-Treatment",
        description:
            "Eco-friendly degreaser is applied to break down oil, grease, and biological growth before washing begins.",
    },
    {
        number: "03",
        title: "Pressure Wash",
        description:
            "Methodical, high-pressure cleaning across every area - removing all dirt, staining, and  buildup completely.",
    },
    {
        number: "04",
        title: "Final Rinse",
        description:
            "A thorough final rinse removes all detergent and loosened debris, leaving surfaces clean, safe, and residue-free.",
    },
];

const pressureWashing: FaqsType[] = [
    {
        question: "What surfaces can be pressure washed?",
        answer:
            "We pressure wash concrete driveways and pathways, brick and paved areas, rendered and brick walls, Colorbond fences, timber and composite decking, pool surrounds, house exteriors, and commercial hard-stand areas. If you're unsure about a specific surface, just ask - we'll advise the safest and most effective approach.",
    },
    {
        question: "Will pressure washing damage my surfaces?",
        answer:
            "Not when done correctly. Our technicians adjust pressure settings and nozzle types to match each surface - using lower pressure for delicate materials like render and timber, and higher pressure for concrete and brick. We never use settings that could cause damage.",
    },
    {
        question: "Can pressure washing remove oil stains from driveways?",
        answer:
            "Yes. We pre-treat oil and grease stains with an eco-friendly degreaser before pressure washing. This breaks down the oil at a molecular level, allowing the pressure wash to remove even deep-set stains that have been there for years.",
    },
    {
        question: "How often should I have my property pressure washed?",
        answer:
            "For most Perth homes, an annual pressure wash is sufficient to maintain driveways, patios, and exterior walls. Properties near bushland, coastal areas, or with heavy tree coverage may benefit from cleaning every six months due to increased moss, algae, and debris buildup.",
    },
    {
        question: "Do I need to be home during the service?",
        answer:
            "Not necessarily. As long as we have safe access to the areas being cleaned and a water connection is available, our team can complete the job independently. We'll notify you when the work is done and can send before and after photos on request.",
    },
    {
        question: "Are your cleaning products safe for my garden and pets?",
        answer:
            "Yes. All detergents and degreasers we use are biodegradable and environmentally responsible. We take care to avoid direct contact with garden beds and lawn areas, and rinse all surfaces thoroughly so no chemical residue remains after the service.",
    },
    {
        question: "Do you offer pressure washing for commercial properties?",
        answer:
            "Absolutely. We service commercial car parks, loading docks, retail forecourts, strata complexes, and other commercial hard surfaces across the Perth metro area. Contact us for a tailored quote based on your site size and requirements.",
    },
];

const PressureWashing = async () => {
    const gmb = await getGmbData();
    return (
        <div className="bg-white text-brand-slate">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Pressure Washing Perth: High-Pressure Driveway & Exterior Cleaning",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Aspect Window Cleaning",
              "telephone": "0426 996 192",
              "priceRange": "$$",
              "url": "https://aspectwindowcleaning.com.au",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": gmb.rating.toFixed(1),
        "reviewCount": String(gmb.reviewCount),
                "bestRating": "5",
                "worstRating": "1"
              }
            },
            "areaServed": {
              "@type": "State",
              "name": "Western Australia"
            },
            "url": "https://aspectwindowcleaning.com.au/services/pressure-washing"
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://aspectwindowcleaning.com.au"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Services",
                "item": "https://aspectwindowcleaning.com.au/services"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Pressure Washing",
                "item": "https://aspectwindowcleaning.com.au/services/pressure-washing"
              }
            ]
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": pressureWashing.map((f) => ({
              "@type": "Question",
              "name": f.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": String(f.answer)
              }
            }))
          })
        }}
      />


            {/* HERO */}
            <section className="bg-brand-navy text-white pt-32 sm:pt-36 pb-16 sm:pb-24 text-center px-4">
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                    Pressure Washing Perth: High-Pressure Driveway &amp; Exterior Cleaning
                </h1>
                <p className="text-base md:text-xl max-w-2xl mx-auto mb-6 text-slate-200">
                    Professional <strong>pressure washing Perth</strong> to restore driveways, patios, pavers, and building facades to immaculate condition.
                </p>
                <Link href="/pricing" className="inline-flex items-center justify-center bg-action-gold text-brand-navy hover:bg-action-gold/90 px-8 py-4 rounded-full font-bold text-base shadow-md transition-all">
                    View Pricing Guide
                </Link>
            </section>

            {/* TRUST BADGES */}
            <section className="bg-white py-8 sm:py-10 -mt-6 sm:-mt-8 relative z-10">
                <div className="max-w-5xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">

                        {/* Badge 1 */}
                        <ClickableBadge type="insured" className="flex items-center gap-2.5 sm:gap-3 bg-white border border-slate-200 hover:border-action-gold/40 px-3.5 sm:px-5 py-3.5 sm:py-4 rounded-2xl shadow-sm hover:shadow transition-all">
                            <div className="w-9 h-9 flex items-center justify-center bg-action-gold/10 rounded-xl flex-shrink-0"><Shield className="w-5 h-5 text-action-gold" /></div>
                            <div className="min-w-0">
                                <div className="font-semibold text-brand-navy text-sm md:text-base leading-tight">
                                    $20M Insured
                                </div>
                                <div className="text-xs text-brand-slate">Fully protected</div>
                            </div>
                        </ClickableBadge>
                        {/* Badge 2 */}
                        <ClickableBadge type="police" className="flex items-center gap-2.5 sm:gap-3 bg-white border border-slate-200 hover:border-action-gold/40 px-3.5 sm:px-5 py-3.5 sm:py-4 rounded-2xl shadow-sm hover:shadow transition-all">
                            <div className="w-9 h-9 flex items-center justify-center bg-action-gold/10 rounded-xl flex-shrink-0"><BadgeCheck className="w-5 h-5 text-action-gold" /></div>
                            <div className="min-w-0">
                                <div className="font-semibold text-brand-navy text-sm md:text-base leading-tight">
                                    Police Cleared
                                </div>
                                <div className="text-xs text-brand-slate">Background checked</div>
                            </div>
                        </ClickableBadge>
                        {/* Badge 3 */}
                        <ClickableBadge className="flex items-center gap-2.5 sm:gap-3 bg-white border border-slate-200 hover:border-action-gold/40 px-3.5 sm:px-5 py-3.5 sm:py-4 rounded-2xl shadow-sm hover:shadow transition-all">
                            <div className="w-9 h-9 flex items-center justify-center bg-action-gold/10 rounded-xl flex-shrink-0"><Clock className="w-5 h-5 text-action-gold" /></div>
                            <div className="min-w-0">
                                <div className="font-semibold text-brand-navy text-sm md:text-base leading-tight">
                                    Same-Week Bookings
                                </div>
                                <div className="text-xs text-brand-slate">Fast service</div>
                            </div>
                        </ClickableBadge>
                        {/* Badge 4 */}
                        <ClickableBadge className="flex items-center gap-2.5 sm:gap-3 bg-white border border-slate-200 hover:border-action-gold/40 px-3.5 sm:px-5 py-3.5 sm:py-4 rounded-2xl shadow-sm hover:shadow transition-all">
                            <div className="w-9 h-9 flex items-center justify-center bg-action-gold/10 rounded-xl flex-shrink-0"><Star className="w-5 h-5 text-action-gold fill-action-gold" /></div>
                            <div className="min-w-0">
                                <div className="font-semibold text-brand-navy text-sm md:text-base leading-tight">
                                    {gmb.rating.toFixed(1)} Google Reviews
                                </div>
                                <div className="text-xs text-brand-slate">{gmb.reviewCount}+ Happy Customers</div>
                            </div>
                        </ClickableBadge>
                    </div>
                </div>
            </section>

            {/* ABOUT */}
            <section className="mt-5 py-8 max-w-5xl mx-auto px-4">
                <span className="text-action-gold font-semibold mb-2 block uppercase tracking-wider text-xs">About This Service</span>
                <h2 className="text-3xl font-heading font-bold text-brand-navy text-left mb-5">
                    Restore Every Surface with Professional Pressure Washing in Perth
                </h2>
                <p className="mb-4">
                    Over time, Perth's outdoor surfaces accumulate years of dirt, oil stains, algae, and grime that regular cleaning
                    simply cannot remove. At Aspect Window Cleaning, we use professional-grade pressure washing equipment to
                    strip away even the toughest buildup - restoring driveways, patios, walls, and exterior surfaces to their original
                    condition quickly and efficiently. Our technicians adjust pressure settings and cleaning solutions to suit each
                    surface type, ensuring a thorough clean every time without causing any damage. Whether it's a <Link href="/services/residential-window-cleaning" className="text-action-gold hover:underline">residential</Link>
                    driveway or a large <Link href="/services/commercial-window-cleaning" className="text-action-gold hover:underline">commercial</Link> car park, we deliver results that make an immediate difference to the look and
                    safety of your property. Add <Link href="/services/gutter-cleaning" className="text-action-gold hover:underline">gutter cleaning</Link> to ensure your whole property is protected, and check our <Link href="/locations" className="text-action-gold hover:underline">service areas</Link>.
                </p>
            </section>

            {/* IMAGE */}
            <section className="py-5">
                <div className="max-w-5xl mx-auto px-4">
                    <Image
                        src="https://res.cloudinary.com/dr8tjrszy/image/upload/f_auto,q_auto,w_800/v1771960122/indoor-cleaning_ioqiqq.jpg"
                        alt="Technician cleaning solar panels in Perth"
                        width={1200}
                        height={300}
                        className="rounded-xl"
                        sizes="(max-width: 1024px) 100vw, 1024px"
                    />
                </div>
            </section>

            {/* WHAT WE CLEAN */}
            <section className="py-16 max-w-5xl mx-auto px-4">
                <span className="text-sm text-action-gold font-semibold uppercase mb-2 block uppercase tracking-wider text-xs">WHAT WE CLEAN</span>
                <h2 className="text-3xl font-heading font-bold text-brand-navy mb-8">
                    Surfaces We Pressure Wash
                </h2>
                <p className="mb-10 text-brand-slate">
                    From driveways to pool surrounds - we restore all outdoor surfaces safely and effectively.
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                    {whatWeClean.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={index}
                                className="flex flex-col gap-4 p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                            >
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <Icon className="w-7 h-7 text-action-gold" />
                                </div>
                                <h3 className="font-semibold text-lg text-brand-navy">{item.title}</h3>
                                <p className="text-brand-slate text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Real benefits of pessure washing */}
            <section className="bg-slate-50 py-16">
                <div className="max-w-6xl mx-auto px-4">

                    {/* Subheading */}
                    <span className="text-action-gold font-bold text-lg text-center mb-2 block uppercase tracking-wider text-xs">WHY IT MATTERS</span>

                    {/* Main Heading */}
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy text-center mb-6">
                        The Real Benefits of Professional Pressure Washing
                    </h2>

                    {/* Intro paragraph */}
                    <p className="text-center text-brand-slate max-w-3xl mx-auto mb-12">
                        Pressure washing is more than cosmetic - it actively protects your property, improves safety, and extends the life of your outdoor surfaces.
                    </p>

                    {/* Benefits List */}
                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        {benefitsOfPressureWashing.map((benefit) => (
                            <div key={benefit.number} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
                                <div className="text-action-gold font-bold text-xl mb-2">{benefit.number}</div>
                                <h3 className="font-semibold text-lg text-brand-navy mb-2">{benefit.title}</h3>
                                <p className="text-brand-slate">{benefit.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="max-w-3xl mx-auto w-full">
                        <BeforeAfterSlider
                            initial={50}
                            beforeImage="https://res.cloudinary.com/dr8tjrszy/image/upload/f_auto,q_auto,w_800/v1772967205/street-before-cleaning_iupbdq.jpg"
                            afterImage="https://res.cloudinary.com/dr8tjrszy/image/upload/f_auto,q_auto,w_800/v1772800983/after-cleaning-street_lhtqux.jpg"
                        />
                    </div>

                </div>
            </section>

            {/* Perth Homeowners */}
            <section className="py-16 bg-white">
                <div className="max-w-5xl mx-auto px-4">

                    {/* Subheading */}
                    <span className="text-action-gold font-bold text-lg text-center mb-2 block uppercase tracking-wider text-xs">WHY ASPECT</span>

                    {/* Main Heading */}
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy text-center mb-6">
                        Why Perth Homeowners Choose Us for Pressure Washing
                    </h2>

                    {/* Intro paragraph */}
                    <p className="text-center text-brand-slate max-w-3xl mx-auto mb-12">
                        With a {gmb.rating.toFixed(1)}-star Google rating from {gmb.reviewCount}+ reviews across Perth, Aspect Window Cleaning is the trusted name for safe, effective pressure washing that delivers results every time.
                    </p>

                    {/* Points grid */}
                    <div className="grid md:grid-cols-2 gap-8">
                        {whyAspectPoints.map((point, index) => (
                            <div
                                key={index}
                                className="bg-slate-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition"
                            >
                                <h3 className="text-action-gold font-bold text-xl mb-2">{point.title}</h3>
                                <p className="text-brand-slate">{point.description}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* PROCESS Solar Pannel Cleaning */}
            <section className="py-16 bg-brand-snow">
                <div className="max-w-5xl mx-auto px-4">

                    {/* Subheading */}
                    <span className="text-action-gold font-semibold uppercase mb-2 text-center block uppercase tracking-wider text-xs">OUR PROCESS</span>

                    {/* Heading */}
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy text-center mb-6">
                        How Our Pressure Washing Service Works
                    </h2>

                    {/* Intro */}
                    <p className="text-center text-brand-slate max-w-3xl mx-auto mb-12">
                        Simple, fast, and hassle-free - from your first call to freshly restored surfaces.
                    </p>

                    {/* Steps */}
                    <div className="grid md:grid-cols-4 gap-8">
                        {processSteps.map((step) => (
                            <div key={step.number} className="text-center">

                                {/* Number circle (same style as your main site) */}
                                <div className="w-12 h-12 rounded-full bg-action-gold text-brand-navy font-bold text-xl flex items-center justify-center mx-auto mb-4">
                                    {step.number}
                                </div>

                                {/* Title */}
                                <h3 className="font-bold text-brand-navy mb-2">
                                    {step.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm text-brand-slate leading-relaxed">
                                    {step.description}
                                </p>

                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* REAL PRESSURE WASHING CASE STUDY */}
            <CaseStudiesSection
                slugs={["fremantle-heritage-brick-paver-pressure-clean"]}
                title="Pressure Washing Perth & Driveway Cleaning: Proven Fremantle Heritage Case Study"
                subtitle="Restoring Delicate Limestone Pavers & Non-Destructive Surface Detailing"
                limit={1}
            />

            {/* FAQ */}
            <section className="pt-5 pb-10 max-w-5xl mx-auto px-4">
                <FAQ
                    title="Everything you need to know about our pressure washing service in Perth."
                    faqs={pressureWashing}
                />
            </section>

            {/* CTA */}
            <CTA title="Ready to Restore Your Property" />

        </div>
    );
}

export default PressureWashing

