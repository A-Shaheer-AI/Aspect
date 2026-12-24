"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import QuoteModal from "@/components/QuoteModal";
import { COMMERCIAL_QUOTE_SERVICE } from "@/lib/config";

/**
 * Opens the quote pop-up with the commercial service already chosen, so the
 * request reaches Aspect labelled as commercial. It stays a link to /contact
 * for crawlers, new tabs and visitors without JavaScript.
 */
export default function CommercialQuoteButton({ className, children }: { className?: string; children: React.ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <a
                href="/contact"
                aria-haspopup="dialog"
                className={className}
                onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    setIsOpen(true);
                }}
            >
                {children}
            </a>
            {/* Rendered on <body>: inside the hero, the section below would cover it. */}
            {isOpen && createPortal(
                <QuoteModal
                    isOpen
                    onClose={() => setIsOpen(false)}
                    quoteType="commercial"
                    initialService={COMMERCIAL_QUOTE_SERVICE}
                />,
                document.body
            )}
        </>
    );
}
