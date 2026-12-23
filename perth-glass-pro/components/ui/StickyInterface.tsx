"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Home, Building2 } from "lucide-react";
import QuoteModal from "@/components/QuoteModal";
import { BUSINESS, COMMERCIAL_QUOTE_SERVICE } from "@/lib/config";

export default function StickyInterface() {
    // On the commercial page, Quote opens the commercial form instead of the residential one.
    const pathname = usePathname();
    const isCommercialPage = pathname === "/services/commercial-window-cleaning";
    const [showMobileCTA, setShowMobileCTA] = useState(false);
    const [showDesktopScroll, setShowDesktopScroll] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Leaving the page (browser Back, for example) closes the form, so its service never follows to another page.
    const [lastPathname, setLastPathname] = useState(pathname);
    if (pathname !== lastPathname) {
        setLastPathname(pathname);
        setIsModalOpen(false);
    }

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    useEffect(() => {
        let lastScrollTime = 0;

        const handleScroll = () => {
            const now = Date.now();
            if (now - lastScrollTime < 100) return;
            lastScrollTime = now;

            if (isMobile) {
                const heroButton = document.getElementById("hero-call-button");
                if (heroButton) {
                    const rect = heroButton.getBoundingClientRect();
                    setShowMobileCTA(rect.bottom < 0 || window.scrollY > 250);
                } else {
                    // Fallback for pages without hero-call-button (subpages, blogs, service hubs)
                    setShowMobileCTA(window.scrollY > 150);
                }
            } else {
                setShowDesktopScroll(window.scrollY > 500);
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, [isMobile]);

    return (
        <>
            {/* Mobile: Sticky Bottom Bar with full labels */}
            {isMobile && showMobileCTA && (
                <nav
                    aria-label="Quick actions"
                    className="fixed bottom-0 left-0 right-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-white/95 backdrop-blur-md border-t border-slate-200 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.1)]"
                    style={{ animation: "slideUp 0.3s ease-out" }}
                >
                    <div className="flex gap-2">
                        <a
                            href={`tel:${BUSINESS.phoneRaw}`}
                            className="flex-1 bg-white border border-slate-200 text-brand-navy font-bold py-3 rounded-lg text-xs sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2 transition-colors hover:bg-slate-50"
                        >
                            <Phone className="w-4 h-4" aria-hidden="true" />
                            Call
                        </a>
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(true)}
                            className="flex-1 bg-action-gold text-brand-navy font-bold py-3 rounded-lg text-xs sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2 transition-colors hover:bg-action-gold/90"
                        >
                            <Home className="w-4 h-4" aria-hidden="true" />
                            Quote
                        </button>
                        <Link
                            href="/services/commercial-window-cleaning"
                            className="flex-1 bg-brand-navy text-white font-bold py-3 rounded-lg text-xs sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2 transition-colors hover:bg-brand-navy/90"
                        >
                            <Building2 className="w-4 h-4" aria-hidden="true" />
                            Commercial
                        </Link>
                    </div>
                </nav>
            )}

            {/* Desktop: Scroll to top button */}
            {!isMobile && showDesktopScroll && (
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="fixed bottom-8 right-8 z-50 hidden md:flex items-center justify-center w-12 h-12 bg-brand-navy text-white rounded-full shadow-lg hover:bg-brand-slate transition-colors"
                    aria-label="Scroll to top"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                </button>
            )}

            {isModalOpen && <QuoteModal
                isOpen
                onClose={() => setIsModalOpen(false)}
                quoteType={isCommercialPage ? "commercial" : "residential"}
                initialService={isCommercialPage ? COMMERCIAL_QUOTE_SERVICE : ""}
            />}

            {/* CSS Animations */}
            <style jsx>{`

                @keyframes btn-shine {
                    0% { left: -100%; }
                    20% { left: 100%; }
                    100% { left: 100%; }
                }
                .shiny-call-btn {
                    position: relative;
                    overflow: hidden;
                }
                .shiny-call-btn::before {
                    content: "";
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 50%;
                    height: 100%;
                    background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0) 100%);
                    transform: skewX(-25deg);
                    animation: btn-shine 3s infinite;
                }

                @keyframes slideUp {
                    from { transform: translateY(100%); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                @keyframes scaleIn {
                    from { transform: scale(0.5); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
            `}</style>
        </>
    );
}
