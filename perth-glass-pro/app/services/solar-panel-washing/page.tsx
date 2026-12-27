import { Metadata } from "next";
import { getGmbData } from "@/app/actions/gmb";
import Image from "next/image";
import Link from "next/link";
import ClickableBadge from "@/components/ClickableBadge";
import { CheckCircle2, CheckCircle, Shield, BadgeCheck, Clock, TrendingDown, Calendar, ShieldCheck, Star, Zap, Sun } from "lucide-react";


import FAQ from "@/components/FAQ";

import CTA from "@/components/CTA";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import CaseStudiesSection from "@/components/CaseStudiesSection";

type FaqsType = {
    question: string;
    answer: React.ReactNode;
    // Plain text for the FAQ schema, word for word as on the page; needed when the answer is JSX.
    schemaAnswer?: string;
}

export const metadata: Metadata = {
    title: { absolute: "Solar Panel Cleaning Perth | Professional Solar Cleaners | Aspect" },
    description: "Restore up to 30% solar efficiency with specialist solar panel cleaning in Perth. 100% pure water, chemical-free, manufacturer-approved & safe roof access. Book today!",
    alternates: { canonical: "https://aspectwindowcleaning.com.au/services/solar-panel-washing" }
};

// The rating comes from Google once a day (app/actions/gmb.ts).
const stats = (rating: string) => [
    {
        icon: TrendingDown,
        value: "30%",
        label: "Average efficiency lost to grime in Perth",
    },
    {
        icon: Calendar,
        value: "6–12 Months",
        label: "Optimal cleaning interval for Perth climate",
    },
    {
        icon: ShieldCheck,
        value: "100%",
        label: "Jobs completed with zero panel damage",
    },
    {
        icon: Star,
        value: `${rating} ★`,
        label: "Google rating from Perth homeowners",
    },
];

const whatsInclude = [
    {
        icon: CheckCircle2,
        title: "Dust & Debris Removal",
        description:
            "Full removal of Perth's red dust, eucalyptus pollen, and airborne debris from every panel surface - the buildup that silently costs you money on every sunny day.",
    },
    {
        icon: CheckCircle2,
        title: "Bird Dropping Treatment",
        description:
            "Bird droppings are highly acidic and can permanently etch panel glass if left more than a few weeks. We pre-soak and gently lift every dropping without scratching the anti-reflective coating.",
    },
    {
        icon: CheckCircle2,
        title: "Purified Water Wash",
        description:
            "100% deionised water contains zero minerals - so it evaporates leaving no residue, no spots, and no chemical film on your panels. Maximum light transmission, every time.",
    },
    {
        icon: CheckCircle2,
        title: "Panel Surface Inspection",
        description:
            "While cleaning, our technician visually inspects each panel for micro-cracks, hotspot discolouration, loose connections, and physical damage - and flags anything that warrants your installer's attention.",
    },
    {
        icon: CheckCircle2,
        title: "Frame & Edge Cleaning",
        description:
            "Grime and moisture in panel frames and around mounting brackets traps water and accelerates corrosion. We clean edges and frames thoroughly - protecting the structure of your solar investment.",
    },
    {
        icon: CheckCircle2,
        title: "Safe Roof Access",
        description:
            "We use appropriate ladders, soft-soled footwear, and roof-safe equipment. We never step directly on panels or compromise your roof's integrity - just safe, methodical access every time.",
    },
];

const benefitsOfCleaning = [
    {
        number: "01",
        title: "Restore & Maximise Energy Output",
        description:
            "Perth receives over 3,200 hours of sunshine annually - more than almost any other major city in the world. A layer of grime between your panels and that sunshine is pure waste. Professional cleaning removes that barrier and restores your system to full generating capacity - recovering up to 30% of lost output.",
    },
    {
        number: "02",
        title: "Reduce Your Power Bills",
        description:
            "Even a modest 10-15% efficiency restoration from a single clean can add up to significant savings across a Perth year. Given our solar irradiance levels, dirty panels in summer aren't just inefficient - they're expensive. Most homeowners find cleaning pays for itself within a few billing cycles.",
    },
    {
        number: "03",
        title: "Extend the Lifespan of Your Panels",
        description:
            "Eucalyptus sap and bird droppings are mildly to strongly acidic. Left on panel glass, they don't just block light - they chemically attack the anti-reflective coating, permanently reducing clarity and output. Once the coating is damaged, it cannot be restored. Regular cleaning prevents this irreversible degradation.",
    },
    {
        number: "04",
        title: "Maintain Manufacturer Warranty Compliance",
        description:
            "Most major solar panel warranties (LG, SunPower, REC, Jinko) include maintenance requirements - and some explicitly require documented professional cleaning to remain valid. If you ever need to make a warranty claim, having a cleaning record can be the difference between a successful claim and a rejected one.",
    },
];

const whyAspectPoints = [
    {
        title: "Manufacturer-Approved Methods",
        description:
            "We use only soft-bristle brushes and purified water - the cleaning method explicitly recommended by LG, REC, SunPower, and all major manufacturers. No harsh chemicals, no abrasive pads, no voided warranty - ever.",
    },
    {
        title: "Trained & Insured Technicians",
        description:
            "Our technicians are trained specifically in safe solar panel handling and roof access, with $20M public liability insurance and police clearance on every job. We treat your roof - and your investment - with care.",
    },
    {
        title: "Transparent Pricing, No Hidden Fees",
        description:
            "You receive a clear, itemised quote before any work begins. The price we quote is the price you pay - guaranteed. No surprises when the invoice arrives.",
    },
    {
        title: "100% Satisfaction Guaranteed",
        description:
            "We're not finished until you're completely happy with the result. If anything doesn't meet expectations, we return and fix it at no extra cost - that's our promise.",
    },
];

const processSteps = [
    {
        number: "01",
        title: "Free Quote",
        description:
            "Share your panel count and address - we'll give you a fast, transparent quote with no obligation.",
    },
    {
        number: "02",
        title: "Book a Time",
        description:
            "Same-week availability across Perth. Choose a time that works for you.",
    },
    {
        number: "03",
        title: "We Clean",
        description:
            "Our technician uses purified water and soft-brush equipment to clean every panel safely.",
    },
    {
        number: "04",
        title: "You Inspect",
        description:
            "We walk you through results and provide a post-clean report. Satisfied? Job done.",
    },
];

const solarFAQs: FaqsType[] = [
    {
        question: "Why is solar panel cleaning important?",
        answer:
            "Dust, bird droppings, and environmental buildup act as a barrier on your panel surface, reducing the amount of sunlight reaching the photovoltaic cells. Even a thin layer of grime can reduce output by 15–30%, meaning you're generating significantly less than your system is capable of.",
    },
    {
        question: "How often should I have my solar panels cleaned in Perth?",
        answer:
            "Most Perth homeowners benefit from cleaning every 6 to 12 months. However, homes near bushland, farmland, or high bird activity areas may need quarterly cleaning. We can assess your specific situation and recommend the ideal schedule.",
    },
    {
        question: "Can I clean my solar panels myself?",
        answer:
            "While basic rinsing is possible, DIY cleaning carries real risks - including roof fall hazards, scratching panel surfaces, and using tap water that leaves mineral deposits. Professional cleaning is safer and more effective.",
    },
    {
        question: "What method do you use to clean solar panels?",
        answer:
            "We use a soft-bristle brush system with 100% purified, deionised water - the method recommended by virtually all solar panel manufacturers. It removes debris without scratching or leaving residue.",
    },
    {
        question: "Will cleaning my solar panels void the warranty?",
        answer:
            "No - professional cleaning using approved methods helps maintain your warranty. Many manufacturers require documented maintenance, including cleaning.",
    },
    {
        question: "How do I know if my panels need cleaning?",
        answer:
            "Visible dirt, bird droppings, or reduced inverter output are key signs. If your system is producing less than usual, dirty panels are often the cause.",
    },
    {
        question: "Do you service residential and commercial systems?",
        answer:
            "Yes. We clean residential rooftop systems as well as larger commercial and strata installations across Perth.",
    },
    {
        question: "Does rain clean solar panels in Perth?",
        answer:
            "No, this is a costly misconception. In Perth's climate, light rain and coastal morning dew mix with red Darling Scarp silica dust, exhaust emissions, and eucalyptus pollen to form a muddy, baked-on crust. Rainwater lacks the mechanical agitation needed to remove baked bird droppings or calcified minerals.",
    },
    {
        question: "How much power do dirty solar panels lose in Perth's climate?",
        answer:
            "Rooftop solar arrays across Perth typically lose between 15% and 30% of their electricity generation when left unwashed. Because Perth receives over 3,200 hours of sunshine annually, uncleaned panels directly cost homeowners hundreds of dollars each year in forfeited solar feed-in credits and higher utility bills.",
    },
    {
        question: "Why shouldn't I use tap water or household detergents on solar panels?",
        answer:
            "Perth tap water is notoriously hard, containing 150 to 400 ppm in dissolved calcium and magnesium that dry into a chalky mineral scale. Standard detergents leave sticky chemical residues that attract dirt even faster and can void manufacturer warranties (including SunPower, LG, REC, and Jinko). Aspect uses exclusively 0ppm deionised pure water.",
    },
    {
        question: "Do you service southern and eastern solar hubs like Canning Vale, Gosnells, and Armadale?",
        answer:
            "Yes, absolutely. We frequently service residential solar arrays and commercial rooftop systems across Canning Vale, Gosnells, Armadale, Thornlie, and Kelmscott where heavy inland dust from the Darling Scarp causes rapid efficiency drops.",
    },
    {
        question: "How much does solar panel cleaning cost in Perth?",
        answer: (
            <div className="space-y-2">
                <p>
                    Solar panel cleaning in Perth starts from <strong>$10 per panel</strong> for up to 20 panels, or <strong>$8 per panel</strong> for more than 20, with a <strong>$120 minimum</strong> for any job. A basic wash for a standard home usually comes to <strong>$150 to $250</strong>, depending on roof pitch, height (single vs. double storey), and accessibility. Panels that haven&apos;t been cleaned in a while may not come up 100% spotless.
                </p>
                <p>
                    For commercial rooftop arrays or large installations (50 to 500+ panels), commercial volume rates start from <strong>$1.80 to $3.50 per panel</strong>. Furthermore, you can unlock <strong>15% to 20% multi-service bundle savings</strong> when adding solar panel washing to a residential window cleaning or gutter clearing booking. Check our full rates on our <Link href="/pricing" className="text-action-gold font-semibold underline">window cleaning prices Perth</Link> page.
                </p>
            </div>
        ),
        schemaAnswer: "Solar panel cleaning in Perth starts from $10 per panel for up to 20 panels, or $8 per panel for more than 20, with a $120 minimum for any job. A basic wash for a standard home usually comes to $150 to $250, depending on roof pitch, height (single vs. double storey), and accessibility. Panels that haven't been cleaned in a while may not come up 100% spotless. For commercial rooftop arrays or large installations (50 to 500+ panels), commercial volume rates start from $1.80 to $3.50 per panel. Furthermore, you can unlock 15% to 20% multi-service bundle savings when adding solar panel washing to a residential window cleaning or gutter clearing booking. Check our full rates on our window cleaning prices Perth page.",
    },
];

const SolarPanelCleaningPage = async () => {
    const gmb = await getGmbData();
    return (
        <div className="bg-white text-brand-slate">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Clean Solar Panels Perth: Professional Solar Panel Cleaning",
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
            "url": "https://aspectwindowcleaning.com.au/services/solar-panel-washing"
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
                "name": "Solar Panel Washing",
                "item": "https://aspectwindowcleaning.com.au/services/solar-panel-washing"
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
            "mainEntity": solarFAQs.map((f) => ({
              "@type": "Question",
              "name": f.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": f.schemaAnswer ?? String(f.answer)
              }
            }))
          })
        }}
      />


            {/* HERO */}
            <section className="bg-brand-navy text-white pt-32 sm:pt-36 pb-16 sm:pb-24 text-center px-4">
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                    Solar Panel Cleaning Perth: Maximize System Output
                </h1>
                <p className="text-base md:text-xl max-w-3xl mx-auto mb-6 text-slate-200 leading-relaxed">
                    Aspect provides professional <strong>solar panel cleaning Perth</strong> to restore up to 30% lost efficiency and protect your photovoltaic investment. Using 100% deionised 0ppm pure water and scratch-free soft-bristle reach poles across all Perth suburbs, we safely <Link href="/pricing" className="text-action-gold hover:underline font-semibold">clean solar panels in Perth</Link> with zero chemical residue.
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
                                <div className="text-xs text-brand-slate">200+ Happy Customers</div>
                            </div>
                        </ClickableBadge>
                    </div>
                </div>
            </section>

            {/* ABOUT */}
            <section className="mt-5 py-8 max-w-5xl mx-auto px-4">
                <span className="text-action-gold font-semibold mb-2 block uppercase tracking-wider text-xs">About This Service</span>
                <h2 className="text-3xl font-heading font-bold text-brand-navy text-left mb-5">
                    Clean Solar Panels Perth: Maximise Your System's Efficiency
                </h2>
                <p className="mb-4 text-base md:text-lg leading-relaxed text-slate-700">
                    Solar panels are one of the highest-yielding investments a <Link href="/locations" className="text-action-gold underline">Perth</Link> homeowner or commercial facility can make — but only when they are operating at full peak capacity. When you clean solar panels in Perth on a regular schedule, you prevent baked-on mineral deposits, coastal salt film, and acidic bird droppings from permanently etching into the glass and silently reducing your daily power generation by up to 30%.
                </p>
                <p className="mb-4 text-base md:text-lg leading-relaxed text-slate-700">
                    At Aspect Window Cleaning, we specialise in professional pure-water solar washing using 100% deionised water and scratch-free, soft-bristle brushes — the exact manufacturer-approved methodology recommended by SunPower, LG, REC, and Jinko. Combine your solar clean with our <Link href="/services/gutter-cleaning" className="text-action-gold underline">gutter cleaning</Link> or <Link href="/services/residential-window-cleaning" className="text-action-gold underline">residential window cleaning</Link> packages for a comprehensive exterior refresh.
                </p>
            </section>

            {/* IMAGE */}
            <section className="py-5">
                <div className="max-w-5xl mx-auto px-4">
                    <Image
                        src="https://res.cloudinary.com/dr8tjrszy/image/upload/f_auto,q_auto,w_800/v1771960144/WhatsApp_Image_2026-02-22_at_8.48.18_PM_vt57zl.jpg"
                        alt="Technician cleaning solar panels in Perth"
                        width={1200}
                        height={300}
                        sizes="(max-width: 1024px) 100vw, 1024px"
                        className="rounded-xl"
                    />
                </div>
            </section>

            {/* STATS */}
            <section className="py-16 bg-slate-100">
                <div className="max-w-5xl mx-auto px-4">

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {stats(gmb.rating.toFixed(1)).map((stat, index) => {
                            const Icon = stat.icon;

                            return (
                                <div
                                    key={index}
                                    className="text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition"
                                >
                                    {/* Icon */}
                                    <Icon className="w-8 h-8 text-action-gold mx-auto mb-3" />

                                    {/* Value */}
                                    <div className="text-xl md:text-2xl  font-heading font-bold text-brand-navy mb-1">
                                        {stat.value}
                                    </div>

                                    {/* Label */}
                                    <div className="text-sm text-brand-slate">
                                        {stat.label}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </section>

            {/* DID YOU KNOW SECTION */}
            <section className="py-16 bg-white">
                <div className="max-w-5xl mx-auto px-4">
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-3xl p-8 md:p-14 shadow-sm">

                        <div className="flex flex-col md:flex-row gap-10 items-center">

                            {/* Left Icon / Visual */}
                            <div className="flex-shrink-0">
                                <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-2xl shadow flex items-center justify-center border border-amber-200">
                                    <Zap className="w-10 h-10 md:w-12 md:h-12 text-amber-500" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex-1">
                                <div className="inline-flex items-center gap-2 bg-white text-amber-700 text-sm font-medium px-4 py-1.5 rounded-full border border-amber-200 mb-4">
                                    <Zap className="w-4 h-4 text-amber-600" />
                                    DID YOU KNOW?
                                </div>

                                <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy leading-tight mb-6">
                                    Dirty Panels Could Be Costing You Money Right Now
                                </h2>

                                <div className="prose prose-slate max-w-none text-lg leading-relaxed">
                                    <p className="text-brand-slate">
                                        Studies show that a thin layer of dust and grime can reduce solar panel output by
                                        <span className="font-semibold text-orange-700"> 15–30%</span>.
                                    </p>
                                    <p className="text-brand-slate">
                                        In Perth's dusty climate — with frequent easterly winds, bushfire smoke, and high bird activity —
                                        panels can lose significant efficiency within just a few months.
                                    </p>
                                    <p className="text-brand-slate font-medium">
                                        Regular professional cleaning is the single most effective way to protect your energy returns.
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* Optional subtle footer highlight */}
                        <div className="mt-10 pt-8 border-t border-amber-100 text-center">
                            <p className="text-sm text-amber-800 font-medium flex items-center justify-center gap-2">
                                <Sun className="w-4 h-4 text-amber-500" />
                                Clean panels = Maximum savings
                                <Sun className="w-4 h-4 text-amber-500" />
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* INCLUDED */}
            <section className="py-16 max-w-5xl mx-auto px-4">
                <span className="text-sm text-action-gold font-semibold uppercase mb-2 block uppercase tracking-wider text-xs">What's Included</span>
                <h2 className="text-3xl font-heading font-bold text-brand-navy mb-8">
                    What Our Solar Panel Cleaning Service Covers
                </h2>
                <p className="mb-10 text-brand-slate">
                    A complete, safe, and manufacturer-approved clean of your entire solar system - not just a quick rinse.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                    {whatsInclude.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div key={index} className="flex gap-4">
                                <Icon className="w-6 h-6 text-action-gold flex-shrink-0 mt-1" />
                                <div>
                                    <h3 className="font-semibold text-lg text-brand-navy mb-1">{item.title}</h3>
                                    <p className="text-brand-slate text-sm">{item.description}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Real benefits of cleaning */}
            <section className="bg-slate-50 py-16">
                <div className="max-w-6xl mx-auto px-4">

                    {/* Subheading */}
                    <span className="text-action-gold font-bold text-lg text-center mb-2 block uppercase tracking-wider text-xs">WHY IT MATTERS</span>

                    {/* Main Heading */}
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy text-center mb-6">
                        The Real Benefits of Regular Solar Panel Cleaning
                    </h2>

                    {/* Intro paragraph */}
                    <p className="text-center text-brand-slate max-w-3xl mx-auto mb-12">
                        Cleaning your solar panels isn't just about aesthetics — keeping clean solar panels in Perth directly impacts your daily energy output, electricity savings, and the operating lifespan of your photovoltaic system.
                    </p>

                    {/* Benefits List */}
                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        {benefitsOfCleaning.map((benefit) => (
                            <div key={benefit.number} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition">
                                <div className="text-action-gold font-bold text-xl mb-2">{benefit.number}</div>
                                <h3 className="font-semibold text-lg text-brand-navy mb-2">{benefit.title}</h3>
                                <p className="text-brand-slate">{benefit.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="max-w-4xl mx-auto w-full">
                        <BeforeAfterSlider
                            initial={50}
                            beforeImage="https://res.cloudinary.com/dr8tjrszy/image/upload/f_auto,q_auto,w_800/v1771960139/solar-pannel-clean_cigwab.jpg"
                            afterImage="https://res.cloudinary.com/dr8tjrszy/image/upload/f_auto,q_auto,w_800/v1771960138/sollar-plats-cleaning_gyngjf.jpg"
                        />
                    </div>

                    {/* Images
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="relative w-full max-h-[500px]">
                            <Image
                                src="https://res.cloudinary.com/dr8tjrszy/image/upload/f_auto,q_auto,w_800/v1771960139/solar-pannel-clean_cigwab.jpg"
                                alt="Dirty solar panel - dust and bird dropping buildup"
                                fill
                                className="rounded-xl shadow-md object-cover"
                            />
                        </div>

                        <div className="w-full">
                            <Image
                                src="https://res.cloudinary.com/dr8tjrszy/image/upload/f_auto,q_auto,w_800/v1771960138/sollar-plats-cleaning_gyngjf.jpg"
                                alt="Clean solar panel - full output after professional wash"
                                width={500}
                                height={500}
                                className="rounded-xl shadow-md object-cover"
                            />
                        </div>
                    </div> */}

                </div>
            </section>

            {/* Perth Homeowners */}
            <section className="py-16 bg-white">
                <div className="max-w-5xl mx-auto px-4">

                    {/* Subheading */}
                    <span className="text-action-gold font-bold text-lg text-center mb-2 block uppercase tracking-wider text-xs">WHY ASPECT</span>

                    {/* Main Heading */}
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy text-center mb-6">
                        Why Perth Homeowners Trust Aspect for Solar Cleaning
                    </h2>

                    {/* Intro paragraph */}
                    <p className="text-center text-brand-slate max-w-3xl mx-auto mb-12">
                        We specialise in safe, effective solar panel cleaning using manufacturer-approved methods - so your panels are cleaned thoroughly without any risk of damage.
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
                        How Our Solar Panel Cleaning Works
                    </h2>

                    {/* Intro */}
                    <p className="text-center text-brand-slate max-w-3xl mx-auto mb-12">
                        Simple, safe, and hassle-free - from first contact to fully restored panels.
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

            {/* Solar Panel Cleaning Near Me Section */}
            <section className="py-16 bg-white border-t border-slate-100">
                <div className="max-w-6xl mx-auto px-4">
                    <span className="text-action-gold font-bold text-center mb-2 block uppercase tracking-wider text-xs">GREATER PERTH SERVICE REACH</span>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy text-center mb-6">
                        Solar Panel Cleaning Near Me: Serving All Perth Suburbs
                    </h2>
                    <p className="text-center text-brand-slate max-w-3xl mx-auto mb-12 text-base sm:text-lg">
                        Looking for trusted <strong>solar panel cleaning companies near you</strong>? Aspect Window Cleaning provides dedicated, fully equipped mobile solar cleaning units across all 370+ suburbs in Western Australia — with <strong>zero travel surcharges</strong>. Whether your panels are coated in coastal salt crust or red Darling Scarp clay dust, our certified technicians restore peak generating efficiency.
                    </p>

                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h3 className="font-bold text-xl text-brand-navy mb-2">Northern Suburbs &amp; Coastal</h3>
                            <p className="text-sm text-brand-slate leading-relaxed mb-4">
                                Fast mobile dispatch to Joondalup, Wanneroo, Alkimos, Clarkson, Hillarys, Scarborough, and Cottesloe. Defeating airborne ocean salt residue that bakes onto coastal solar arrays.
                            </p>
                            <span className="text-xs font-semibold text-action-gold uppercase tracking-wider block">Same-Week Mobile Booking</span>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h3 className="font-bold text-xl text-brand-navy mb-2">Southern Suburbs &amp; River</h3>
                            <p className="text-sm text-brand-slate leading-relaxed mb-4">
                                Daily routes servicing Canning Vale, Fremantle, Cockburn, Rockingham, Mandurah, Melville, and Applecross. Removing persistent vehicle exhaust and tree pollen film.
                            </p>
                            <span className="text-xs font-semibold text-action-gold uppercase tracking-wider block">Zero Travel Surcharges</span>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                            <h3 className="font-bold text-xl text-brand-navy mb-2">Eastern Suburbs &amp; Hills</h3>
                            <p className="text-sm text-brand-slate leading-relaxed mb-4">
                                Specialized care for Midland, Swan Valley, Kalamunda, Gosnells, and Armadale properties where inland red silica dust rapidly cuts rooftop photovoltaic output.
                            </p>
                            <span className="text-xs font-semibold text-action-gold uppercase tracking-wider block">100% Deionised Pure Water</span>
                        </div>
                    </div>

                    <div className="bg-brand-navy text-white p-8 rounded-2xl text-center md:flex items-center justify-between gap-6">
                        <div className="text-left mb-6 md:mb-0">
                            <h3 className="text-2xl font-bold mb-2">Combine &amp; Save: Bundle Solar + Windows</h3>
                            <p className="text-slate-300 text-sm max-w-xl">
                                Save 15% to 20% on your solar panel wash when combined with our residential window cleaning or gutter vacuuming services on the same day.
                            </p>
                        </div>
                        <Link
                            href="/pricing"
                            className="inline-block bg-action-gold hover:bg-yellow-500 text-brand-navy font-bold px-8 py-3.5 rounded-full transition-colors whitespace-nowrap"
                        >
                            View Solar Pricing &rarr;
                        </Link>
                    </div>
                </div>
            </section>

            {/* REAL SOLAR PROJECT CASE STUDY */}
            <CaseStudiesSection
                slugs={["joondalup-solar-panel-efficiency-restoration"]}
                title="Clean Solar Panels Perth: Proven Efficiency Recovery Case Study"
                subtitle="24% Output Restored (Joondalup 6.6kW Array)"
                limit={1}
            />

            {/* FAQ */}
            <section className="pt-5 pb-10 max-w-5xl mx-auto px-4">
                <FAQ
                    title="Solar Panel Cleaning FAQs"
                    faqs={solarFAQs}
                />
            </section>

            {/* CTA */}
            <CTA title="Ready to Boost Your Solar Efficiency" />

        </div>
    );
}

export default SolarPanelCleaningPage

