import Image from "next/image";
import Link from "next/link";
import { Phone, Building2, Camera, Tag, Droplets, Star } from "lucide-react";
import { FreeTrialForm } from "@/components/landing/FreeTrialForm";
import { BUSINESS } from "@/lib/config";
import GoogleReviews from "@/components/GoogleReviews";
import { windowCleaningReviews } from "@/components/landing/landingData";
import { getGmbData } from "@/app/actions/gmb";

const NAVY = "#000080";
const YELLOW = "#FFD700";

export async function LandingReviews() {
    const gmb = await getGmbData();

    return (
        <section id="reviews" className="py-16 px-5 bg-slate-50 border-b border-gray-100 scroll-mt-20 relative">
            <span id="testimonials" className="absolute -top-20 invisible pointer-events-none" />
            <div className="max-w-7xl mx-auto">
                <div className="mx-auto mb-10 max-w-4xl text-center">
                    <div className="mb-3 flex justify-center gap-1">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />)}
                    </div>
                    <h2 className="mb-2 leading-none" style={{ fontSize: "clamp(24px,5vw,52px)", color: NAVY }}>
                        Perth Homeowners Love Us
                    </h2>
                    <Link
                        href="https://www.google.com/maps/place/Aspect+Window+Cleaning/@-31.9806823,115.7929967,17z"
                        target="_blank"
                        className="text-sm font-medium hover:underline"
                        style={{ color: "var(--brand-slate)" }}
                    >
                        {gmb.rating} across {gmb.reviewCount}+ Google Reviews
                    </Link>
                </div>
                <GoogleReviews reviews={windowCleaningReviews} />
            </div>
        </section>
    );
}

export function LandingStaticMiddle() {
    return (
        <>
<section id="commercial" className="py-12 px-5 bg-white border-y border-gray-100 text-center scroll-mt-20">
                <div className="max-w-3xl mx-auto">
                    <Building2 className="w-8 h-8 text-brand-slate mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-brand-navy mb-2">Looking for Commercial Services?</h2>
                    <p className="text-brand-slate mb-6">We provide specialized cleaning for storefronts, strata complexes, and multi-story office buildings across Perth.</p>
                    <Link href="/services/commercial-window-cleaning" className="text-brand-navy font-bold underline hover:text-action-gold transition-colors">Head to our Commercial Window Cleaning page &rarr;</Link>
                </div>
            </section>

<section id="clients" className="px-6 py-10 text-center scroll-mt-20" style={{ background: "#f4f6ff" }}>
                <p className="mb-8 text-xs font-semibold uppercase tracking-widest" style={{ color: "#666" }}>
                    Trusted by Perth businesses
                </p>
                <div className="flex flex-wrap items-center justify-center gap-10">
                    {[
                        { src: "/assets/images/clients/toyota-logo.png", alt: "Toyota" },
                        { src: "/assets/images/clients/richard-group-logo.png", alt: "Richard Group" },
                        { src: "/assets/images/clients/bespoke-logo.png", alt: "Bespoke" },
                    ].map((logo) => (
                        <div key={logo.alt} className="relative h-13 w-28 grayscale-0 md:grayscale transition duration-300 md:hover:grayscale-0">
                            <Image
                                src={logo.src}
                                alt={logo.alt}
                                fill
                                unoptimized={true}
                                sizes="112px"
                                className="object-contain"
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* REAL ESTATE / PRE-SALE SNIPPET */}
            <section id="pre-sale" className="py-16 px-5 bg-brand-navy text-white relative overflow-hidden scroll-mt-20">
                <div className="absolute top-0 right-0 w-64 h-64 bg-action-gold opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 relative z-10">
                    <div className="shrink-0 bg-white/10 p-5 rounded-2xl border border-white/20 shadow-lg hidden md:block">
                        <Camera className="w-12 h-12 text-action-gold" />
                    </div>
                    <div className="text-center md:text-left">
                        <div className="md:hidden flex justify-center mb-4">
                            <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
                                <Camera className="w-10 h-10 text-action-gold" />
                            </div>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">Pre-Sale & Real Estate Photography Cleaning</h2>
                        <p className="text-brand-water leading-relaxed mb-4 text-lg">
                            Getting ready to list your property on the market? First impressions are everything. We offer specialized pre-sale and pre-photography cleaning packages designed to maximize your home's curb appeal.
                        </p>
                        <p className="text-slate-300 leading-relaxed text-sm">
                            Unlike standard exterior washes, our pre-sale team performs an in-depth, top-to-bottom clean. We detail the inside and outside of the glass, scrub the tracks, wash the flyscreens, and clear out all cobwebs. Let us help you get your property picture-perfect and ready for home opens.
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}

export function LandingPromoBlock() {
    return (
        <>
{/* PROMOS */}
            <section id="promotions" className="py-16 px-5 bg-white border-b border-gray-100 scroll-mt-20 relative">
                <span id="offers" className="absolute -top-20 invisible pointer-events-none" />
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-brand-navy">Current Promotions & Bundles</h2>
                        <p className="text-brand-slate max-w-2xl mx-auto text-lg">Take advantage of our seasonal offers to keep your entire property sparkling from top to bottom.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-blue-50 border border-blue-100 p-8 rounded-2xl shadow-sm text-center">
                            <Tag className="w-10 h-10 text-blue-500 mx-auto mb-4" />
                            <h3 className="font-bold text-xl text-brand-navy mb-2">Bundle & Save 10%</h3>
                            <p className="text-brand-slate mb-4 text-sm leading-relaxed">Group multiple services together, like window cleaning, gutter cleaning, solar panel washing, or pressure washing, and get a flat 10% off your entire package.</p>
                            <p className="text-xs text-brand-slate font-bold uppercase">Min. order value $120</p>
                        </div>
                        <div className="bg-yellow-50 border border-yellow-100 p-8 rounded-2xl shadow-sm text-center transform md:-translate-y-4 mt-4 md:mt-0">
                            <div className="bg-action-gold text-brand-navy font-bold text-xs px-3 py-1 rounded-full w-max mx-auto mb-4 tracking-wider uppercase">Most Popular</div>
                            <h3 className="font-bold text-xl text-brand-navy mb-2">Refer a Friend: $50 Off</h3>
                            <p className="text-brand-slate mb-4 text-sm leading-relaxed">Love our service? Refer a neighbour or friend and get $30-$50 off your next clean when they book with us.</p>
                            <p className="text-xs text-brand-slate font-bold uppercase">Min. order value $250</p>
                        </div>
                        <div className="bg-gray-50 border border-gray-200 p-8 rounded-2xl shadow-sm text-center">
                            <Droplets className="w-10 h-10 text-brand-slate mx-auto mb-4" />
                            <h3 className="font-bold text-xl text-brand-navy mb-2">$50 Off Flyscreen Detail</h3>
                            <p className="text-brand-slate mb-4 text-sm leading-relaxed">Add comprehensive flyscreen deep cleaning to any standard or supreme window cleaning package and save $50 instantly.</p>
                            <p className="text-xs text-brand-slate font-bold uppercase">Min. order value $300</p>
                        </div>
                    </div>
                </div>
            </section>

            
{/* FREE TRIAL */}
            <section id="free-trial" className="py-20 px-5 bg-gray-50 scroll-mt-20">
                <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 flex flex-col md:flex-row gap-10 items-center">
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold text-brand-navy mb-4">Still Not Convinced?</h2>
                        <h3 className="text-xl text-action-gold font-bold mb-4">Try Us For Free</h3>
                        <p className="text-brand-slate mb-6 leading-relaxed">We are so confident in the quality of our work and the power of our Pure Water systems that we want to prove it to you. Ask us to come over and clean <strong>2 windows absolutely free of charge</strong>.</p>
                        <p className="text-brand-slate mb-6 leading-relaxed">See the level of service, experience our professionalism, and witness the difference it makes to your home before you spend a single cent. Just drop your address below!</p>
                        <p className="text-sm text-brand-slate italic">* Offer valid for accessible residential ground-floor windows. Subject to availability.</p>
                    </div>
                    <div className="w-full md:w-96 bg-gray-50 p-6 rounded-2xl border border-gray-200">
                        <h4 className="font-bold text-brand-navy mb-4 text-center">Request Your Free Trial</h4>
                        <FreeTrialForm />
                    </div>
                </div>
            </section>

            {/* COMMERCIAL SNIPPET */}
        </>
    );
}

export function LandingStickyBar() {
    return (
        <>
{/* 🔹🔹🔹 STICKY BAR 🔹🔹🔹 */}
            <div
                className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
                style={{ backgroundColor: NAVY, borderTop: `2px solid ${YELLOW}`, boxShadow: "0 -4px 24px rgba(0,0,128,0.3)" }}
            >
                <div className="hidden sm:block">
                    <p className="text-xs font-semibold text-white">Aspect Window Cleaning</p>
                    <p className="text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>Perth&apos;s #1 Rated</p>
                </div>
                <a
                    href={`tel:${BUSINESS.phoneRaw}`}
                    className="flex items-center gap-2 rounded-xl px-5 py-3 font-bold text-sm transition-all hover:scale-105 sm:ml-auto shiny-call-btn"
                    style={{ background: YELLOW, color: NAVY }}
                >
                    <Phone className="w-4 h-4" />
                    Call Now - {BUSINESS.phone}
                </a>
            </div>
            {/* spacer */}
            <div className="h-16 pb-[env(safe-area-inset-bottom)]" style={{ background: NAVY }} />
        </>
    );
}
