"use client";

import { useState, useEffect, useRef } from "react";
import { X, ArrowRight, Loader2, CheckCircle, Home, Building2, MapPin, Sparkles } from "lucide-react";
import { sendLeadEmail } from "@/app/actions/send-email";
import { trackFormStart, trackFormStep2, trackFormCompleted } from "@/hooks/useGtm";
import { getOpinlyAnonId, identifyOpinly } from "@/lib/opinly-client";
import { getLeadAttribution, currentPageName } from "@/lib/attribution";
import { isValidPhoneInput, sanitizePhoneInput } from "@/lib/phone";

interface QuoteModalProps {
    isOpen: boolean;
    onClose: () => void;
    quoteType?: "general" | "residential" | "commercial";
    initialService?: string;
    initialSuburb?: string;
}

export default function QuoteModal({
    isOpen,
    onClose,
    quoteType = "general",
    initialService = "",
    initialSuburb = "",
}: QuoteModalProps) {
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [honeypot, setHoneypot] = useState("");
    const modalRef = useRef<HTMLDivElement>(null);
    const loadingRef = useRef(false);
    loadingRef.current = isLoading;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: initialService,
        suburb: initialSuburb,
        message: "",
    });

    // CRITICAL: Sync props with form state when modal opens or props change
    useEffect(() => {
        if (isOpen) {
            setFormData((prev) => ({
                ...prev,
                service: initialService || prev.service,
                suburb: initialSuburb || prev.suburb,
            }));
            trackFormStart();
        }
    }, [isOpen, initialService, initialSuburb]);

    const handleNextStep = () => {
        if (!formData.name.trim() || !formData.suburb.trim()) return;
        setErrorMessage(null);
        trackFormStep2(formData.service, formData.suburb);
        setStep(2);
    }

    // Dynamic greeting based on quote type
    const getGreeting = () => {
        switch (quoteType) {
            case "residential":
                return "Ready for sparkling clean windows?";
            case "commercial":
                return "Let's discuss your commercial needs";
            default:
                return "Get your free quote";
        }
    };

    const handleSubmit = async () => {
        const phoneValid = isValidPhoneInput(formData.phone);
        const emailValue = formData.email.trim();
        const emailValid = !emailValue || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
        if (!phoneValid || !emailValid) {
            setErrorMessage("Please enter a valid phone number and email address.");
            return;
        }

        setIsLoading(true);
        setErrorMessage(null);

        try {
            if (formData.email) {
                identifyOpinly(formData.email);
            }
            const attribution = getLeadAttribution(`Quote Pop-up - ${currentPageName()} Page (${quoteType})`);
            const cleanPhone = sanitizePhoneInput(formData.phone);
            const result = await sendLeadEmail({
                name: formData.name.trim(),
                phone: cleanPhone,
                email: formData.email.trim(),
                suburb: formData.suburb.trim(),
                serviceType: formData.service || quoteType || "General Inquiry",
                message: formData.message.trim(),
                anonId: getOpinlyAnonId(),
                honeypot,
                ...attribution,
            });
            if (result.success) {
                if (!honeypot) trackFormCompleted("quote_popup"); // a bot send: the server dropped it
                setIsSuccess(true);
            } else {
                setErrorMessage(result.error || "Failed to send quote request. Please call us directly or try again.");
            }
        } catch (error) {
            console.error("Quote submission error:", error);
            setErrorMessage("An unexpected network error occurred. Please call us directly or try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleClose = () => {
        setStep(1);
        setIsSuccess(false);
        setErrorMessage(null);
        setHoneypot("");
        setFormData({ name: "", email: "", phone: "", service: "", suburb: "", message: "" });
        onClose();
    };

    useEffect(() => {
        if (!isOpen) return;

        const previousActive = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const initialFocus = modalRef.current?.querySelector<HTMLElement>(
            'input:not([tabindex="-1"]), textarea:not([tabindex="-1"])'
        ) ?? modalRef.current?.querySelector<HTMLElement>("button:not([disabled])");
        initialFocus?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" && !loadingRef.current) {
                event.preventDefault();
                handleClose();
                return;
            }
            if (event.key !== "Tab") return;

            const focusable = Array.from(
                modalRef.current?.querySelectorAll<HTMLElement>(
                    'button:not([disabled]):not([tabindex="-1"]), [href], input:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
                ) ?? []
            );
            if (focusable.length === 0) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
            previousActive?.focus();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    if (!isOpen) return null;

    // Check if we have pre-filled service/suburb to show them
    const hasPrefilledData = formData.service || formData.suburb;
    const emailValue = formData.email.trim();
    const emailValid = !emailValue || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
    const phoneValid = isValidPhoneInput(formData.phone);
    const inputClass = "w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/40 outline-none text-base transition-all";

    return (
        <div className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto py-10 p-4">
            {/* Backdrop */}
            <div
                onClick={() => { if (!isLoading) handleClose(); }}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                style={{ animation: "fadeIn 0.2s ease-out" }}
            />

            {/* Modal Card */}
            <div
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="quote-modal-title"
                className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto my-auto"
                style={{ animation: "scaleIn 0.2s ease-out" }}
            >
                {/* Close Button */}
                <button
                    type="button"
                    onClick={handleClose}
                    disabled={isLoading}
                    aria-label="Close modal"
                    className="cursor-pointer absolute top-4 right-4 p-3 text-brand-slate hover:text-brand-navy transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    <X className="w-5 h-5" aria-hidden="true" />
                </button>

                {/* Success State */}
                {isSuccess ? (
                    <div className="text-center py-8">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 id="quote-modal-title" className="text-2xl font-heading font-bold text-brand-navy mb-2">
                            Quote Request Sent!
                        </h3>
                        <p className="text-brand-slate mb-6">
                            We&apos;ll get back to you within 60 minutes.
                        </p>
                        <button
                            onClick={handleClose}
                            className="bg-brand-navy text-white font-bold px-6 py-3 rounded-full hover:bg-brand-navy/90 transition-colors"
                        >
                            Close
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Header */}
                        <div className="text-center mb-6">
                            <div className="flex justify-center mb-3">
                                {quoteType === "residential" ? (
                                    <Home className="w-10 h-10 text-action-gold" aria-hidden="true" />
                                ) : quoteType === "commercial" ? (
                                    <Building2 className="w-10 h-10 text-action-gold" aria-hidden="true" />
                                ) : (
                                    <Sparkles className="w-10 h-10 text-action-gold" aria-hidden="true" />
                                )}
                            </div>
                            <h3 id="quote-modal-title" className="text-xl sm:text-2xl font-heading font-bold text-brand-navy">
                                {getGreeting()}
                            </h3>
                            <p className="text-brand-slate text-sm mt-1">
                                Step {step} of 2
                            </p>
                        </div>

                        {/* Pre-filled Info Banner */}
                        {hasPrefilledData && step === 1 && (
                            <div className="bg-action-gold/10 border border-action-gold/30 rounded-lg p-3 mb-4">
                                <p className="text-sm text-brand-navy">
                                    <span className="font-medium">Your selection:</span>{" "}
                                    {formData.service && <span className="font-bold">{formData.service}</span>}
                                    {formData.service && formData.suburb && " in "}
                                    {formData.suburb && (
                                        <span className="font-bold flex-inline items-center gap-1">
                                            <MapPin className="w-3 h-3 inline" aria-hidden="true" /> {formData.suburb}
                                        </span>
                                    )}
                                </p>
                            </div>
                        )}

                        {/* Step 1: Basic Info */}
                        {step === 1 && (
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    handleNextStep();
                                }}
                                className="space-y-4"
                                noValidate
                            >
                                <input
                                    type="text"
                                    name="website"
                                    value={honeypot}
                                    onChange={(e) => setHoneypot(e.target.value)}
                                    tabIndex={-1}
                                    autoComplete="off"
                                    aria-hidden="true"
                                    className="absolute -left-[9999px] h-px w-px opacity-0"
                                />
                                <div>
                                    <label htmlFor="name" className="block text-xs font-semibold text-brand-slate mb-1">Your name</label>
                                    <input
                                        id="name"
                                        type="text"
                                        autoComplete="name"
                                        placeholder="Your name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className={inputClass}
                                    />
                                </div>
                                <div>
                                    <label htmlFor="suburb" className="block text-xs font-semibold text-brand-slate mb-1">Your suburb</label>
                                    <input
                                        id="suburb"
                                        type="text"
                                        autoComplete="address-level2"
                                        placeholder="Your suburb (e.g., Joondalup)"
                                        value={formData.suburb}
                                        onChange={(e) => setFormData({ ...formData, suburb: e.target.value })}
                                        className={inputClass}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={!formData.name.trim() || !formData.suburb.trim()}
                                    className="w-full bg-action-gold text-brand-navy font-bold py-3 rounded-full flex items-center justify-center gap-2 hover:bg-action-gold/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    Continue
                                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </button>
                            </form>
                        )}

                        {/* Step 2: Contact Details */}
                        {step === 2 && (
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    handleSubmit();
                                }}
                                className="space-y-4"
                                noValidate
                            >
                                <input
                                    type="text"
                                    name="website"
                                    value={honeypot}
                                    onChange={(e) => setHoneypot(e.target.value)}
                                    tabIndex={-1}
                                    autoComplete="off"
                                    aria-hidden="true"
                                    className="absolute -left-[9999px] h-px w-px opacity-0"
                                />
                                <div>
                                    <label htmlFor="email" className="block text-xs font-semibold text-brand-slate mb-1">Email address (optional)</label>
                                    <input
                                        id="email"
                                        type="email"
                                        autoComplete="email"
                                        placeholder="Email address (optional)"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        aria-invalid={!!emailValue && !emailValid}
                                        aria-describedby={emailValue && !emailValid ? "email-error" : undefined}
                                        className={inputClass}
                                    />
                                    {emailValue && !emailValid && (
                                        <p id="email-error" className="text-xs text-red-600 mt-1">Enter a valid email address.</p>
                                    )}
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-xs font-semibold text-brand-slate mb-1">Phone number</label>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        inputMode="tel"
                                        autoComplete="tel-national"
                                        placeholder="0400 000 000"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        onBlur={(e) => setFormData({ ...formData, phone: sanitizePhoneInput(e.target.value) })}
                                        aria-invalid={!!formData.phone && !phoneValid}
                                        aria-describedby={formData.phone && !phoneValid ? "phone-error" : undefined}
                                        className={inputClass}
                                    />
                                    {formData.phone && !phoneValid && (
                                        <p id="phone-error" className="text-xs text-red-600 mt-1">Enter a valid phone number (e.g. 0400 000 000).</p>
                                    )}
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-xs font-semibold text-brand-slate mb-1">Additional details (optional)</label>
                                    <textarea
                                        id="message"
                                        placeholder="Any additional details? (optional)"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        rows={3}
                                        className={`${inputClass} resize-none`}
                                    />
                                </div>
                                {errorMessage && (
                                    <div role="alert" className="text-red-600 text-xs text-center bg-red-50 p-2.5 rounded-lg border border-red-200">
                                        <p>{errorMessage}</p>
                                        <a href="tel:0426996192" className="font-bold underline text-[#000080] hover:text-action-gold mt-1 inline-block">
                                            Call 0426 996 192 directly
                                        </a>
                                    </div>
                                )}
                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        disabled={isLoading}
                                        className="flex-1 border border-slate-200 text-brand-slate font-medium py-3 rounded-full hover:bg-slate-50 transition-colors"
                                    >
                                        Back
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={!phoneValid || !emailValid || isLoading}
                                        className="flex-1 bg-brand-navy text-white font-bold py-3 rounded-full flex items-center justify-center gap-2 hover:bg-brand-navy/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        {isLoading ? (
                                            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                                        ) : (
                                            <>
                                                Send Quote
                                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}
                    </>
                )}
            </div>

            {/* CSS Animations */}
            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes scaleIn {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
            `}</style>
        </div>
    );
}
