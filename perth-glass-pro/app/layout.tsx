import type { Metadata } from "next";
import Script from "next/script";
import { Montserrat, Inter } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyInterface from "@/components/ui/StickyInterface";
import CertificateModalWrapper from "@/components/CertificateModalWrapper";
import ConditionalLayout from "@/components/ConditionalLayout";
import { getGmbData } from "@/app/actions/gmb";
import GmbProvider from "@/components/GmbProvider";
import AttributionTracker from "@/components/AttributionTracker";
import { BUSINESS } from "@/lib/config";

const SITE_URL = "https://aspectwindowcleaning.com.au";
// One service in the business details: what it is and the page that covers it.
const offer = (name: string, path: string) => ({
    "@type": "Offer",
    "itemOffered": { "@type": "Service", "name": name, "url": `${SITE_URL}${path}` },
});

const montserrat = Montserrat({
    subsets: ["latin"],
    weight: ["600", "700"],
    variable: "--font-montserrat",
    display: "swap",
    preload: true,
});

const inter = Inter({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    variable: "--font-inter",
    display: "swap",
    preload: true,
});

export const metadata: Metadata = {
    metadataBase: new URL("https://aspectwindowcleaning.com.au"),
    title: {
        template: "%s | Aspect Window Cleaning",
        default: "Aspect Window Cleaning Perth | Residential & Commercial",
    },
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "any" },
            { url: "/favicon.svg", type: "image/svg+xml" },
            { url: "/icon.png", type: "image/png", sizes: "32x32" },
            { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
        ],
        apple: [
            { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
        ],
        shortcut: "/favicon.ico",
    },
    manifest: "/site.webmanifest",
    description:
        "Professional window cleaning in Perth. Specialists in residential homes and commercial high-reach (EWP) cleaning. Streak-free results. Fully insured. Same-week service.",
    keywords: [
        "window cleaning Perth",
        "commercial window cleaning",
        "residential window cleaning",
        "high-rise window cleaning",
        "solar panel cleaning Perth",
        "pressure washing Perth",
        "gutter cleaning Perth",
    ],
    authors: [{ name: "Aspect Window Cleaning" }],
    openGraph: {
        title: "Aspect Window Cleaning | Perth's Premier Specialists",
        description:
            "Professional window cleaning in Perth. Residential and commercial high-reach specialists. Fully insured. 5-star rated.",
        locale: "en_AU",
        type: "website",
        siteName: "Aspect Window Cleaning",
        images: [
            {
                url: "/og-image.webp",
                type: "image/webp",
                width: 1200,
                height: 630,
                alt: "Aspect Window Cleaning Perth",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Aspect Window Cleaning | Perth's Premier Specialists",
        description: "Professional window cleaning in Perth. Residential and commercial high-reach specialists. Fully insured. 5-star rated.",
        images: ["/og-image.webp"],
    },
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    const gmbData = await getGmbData();

    return (
        <html lang="en-AU" className={`${montserrat.variable} ${inter.variable}`} suppressHydrationWarning>
            <head>
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link rel="preconnect" href="https://res.cloudinary.com" />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "LocalBusiness",
                            "name": "Aspect Window Cleaning",
                            "image": "https://aspectwindowcleaning.com.au/og-image.webp",
                            "logo": "https://aspectwindowcleaning.com.au/brand/white-logo.png",
                            "@id": "https://aspectwindowcleaning.com.au/",
                            "url": "https://aspectwindowcleaning.com.au/",
                            "telephone": "+61426996192",
                            "priceRange": "$$",
                            "taxID": BUSINESS.abn.replace(/\s/g, ""),
                            "identifier": {
                                "@type": "PropertyValue",
                                "propertyID": "ABN",
                                "value": BUSINESS.abn
                            },
                            "aggregateRating": {
                                "@type": "AggregateRating",
                                "ratingValue": gmbData.rating.toString(),
                                "reviewCount": gmbData.reviewCount.toString(),
                                "bestRating": "5",
                                "worstRating": "1"
                            },
                            "address": {
                                "@type": "PostalAddress",
                                "streetAddress": "183 Stirling Hwy",
                                "addressLocality": "Nedlands",
                                "addressRegion": "WA",
                                "postalCode": "6009",
                                "addressCountry": "AU"
                            },
                            "areaServed": {
                                "@type": "GeoCircle",
                                "geoMidpoint": {
                                    "@type": "GeoCoordinates",
                                    "latitude": -31.9505,
                                    "longitude": 115.8605
                                },
                                "geoRadius": "50000"
                            },
                            "geo": {
                                "@type": "GeoCoordinates",
                                "latitude": -31.9806823,
                                "longitude": 115.7929967
                            },
                            "openingHoursSpecification": {
                                "@type": "OpeningHoursSpecification",
                                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                                "opens": "00:00",
                                "closes": "23:59"
                            },
                            "sameAs": [
                                "https://maps.app.goo.gl/Ebz6bpfT7M4YguZs6",
                                "https://www.trustpilot.com/review/aspectwindowcleaning.com.au",
                                "https://www.facebook.com/profile.php?id=61576666721111",
                                "https://www.instagram.com/aspectwindowcleaningperth/",
                                "https://www.tiktok.com/@aspect.window.cle",
                                "https://hipages.com.au/connect/aspectwindowcleaning"
                            ],
                            "hasOfferCatalog": {
                                "@type": "OfferCatalog",
                                "name": "Cleaning services",
                                "itemListElement": [
                                    {
                                        "@type": "OfferCatalog",
                                        "name": "Window cleaning",
                                        "itemListElement": [
                                            offer("Residential window cleaning", "/services/residential-window-cleaning"),
                                            offer("Commercial and strata window cleaning", "/services/commercial-window-cleaning"),
                                        ]
                                    },
                                    offer("Solar panel cleaning", "/services/solar-panel-washing"),
                                    offer("Gutter cleaning", "/services/gutter-cleaning"),
                                    offer("Pressure cleaning", "/services/pressure-washing"),
                                    offer("Office and commercial cleaning", "/services/commercial-cleaning"),
                                ]
                            },
                            "description": "Professional window cleaning in Perth. Residential and commercial multi-storey pure water specialists up to 4 storeys. Fully insured. 5-star rated."
                        })
                    }}
                />
            </head>
            <body className="bg-brand-snow text-brand-navy font-body antialiased">
                <GmbProvider value={{ rating: Number(gmbData.rating).toFixed(1), reviewCount: gmbData.reviewCount + "+", address: gmbData.address }}>
                {/* ACCESSIBILITY: Skip to content link */}
                <a href="#main-content" className="skip-link">
                    Skip to main content
                </a>

                {/* <Navbar />
                <main id="main-content">
                    {children}
                </main>
                <Footer /> */}
                <ConditionalLayout children={children} />
                <AttributionTracker />
                {/* Tag Manager - loaded after interactive */}

                <GoogleTagManager gtmId="GTM-KFLNCF23" />
                <SpeedInsights />
                <Script
                    id="opinly-pixel"
                    strategy="afterInteractive"
                    src="https://static.opinly.ai/p.js"
                    data-key="pk-ShLsgn2k4ISr5PAiQqqkx69tn35GLZxg3Wbwq4V"
                />
            </GmbProvider>
            </body>
        </html>
    );
}
