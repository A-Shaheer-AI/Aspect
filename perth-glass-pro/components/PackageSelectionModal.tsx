"use client";
import { useState } from "react";
import { X, CheckCircle2 } from "lucide-react";
import { getLeadAttribution, currentPageName } from "@/lib/attribution";
import { isValidPhoneInput, sanitizePhoneInput } from "@/lib/phone";
import { trackFormCompleted } from "@/hooks/useGtm";

type PackageSelectionModalProps = {
    isOpen: boolean;
    onClose: () => void;
    packageName: string;
    packagePrice?: string;
    storeys?: string;
};

export default function PackageSelectionModal({ isOpen, onClose, packageName, packagePrice, storeys }: PackageSelectionModalProps) {
    const [pkgForm, setPkgForm] = useState({ name: "", phone: "", suburb: "" });
    const [honeypot, setHoneypot] = useState("");
    const [includeTracks, setIncludeTracks] = useState(false);
    const [isPkgSubmitting, setIsPkgSubmitting] = useState(false);
    const [pkgSubmitted, setPkgSubmitted] = useState(false);
    const [isDoubleStorey, setIsDoubleStorey] = useState(
        storeys ? storeys.toLowerCase().includes("double") : false
    );

    if (!isOpen) return null;

    const getPackageRate = (pkg: string, isDouble: boolean) => {
        const clean = (pkg || "").toLowerCase();
        if (clean.includes("essential")) return isDouble ? "Starting From $279" : "Starting From $159";
        if (clean.includes("standard")) return isDouble ? "Starting From $499" : "Starting From $279";
        if (clean.includes("supreme")) return isDouble ? "Starting From $859" : "Starting From $479";
        return packagePrice || (isDouble ? "Starting From $279" : "Starting From $159");
    };

    const activePrice = getPackageRate(packageName, isDoubleStorey);
    const activeStoreys = isDoubleStorey ? "Double Storey" : "Single Storey";

    const handlePkgSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isValidPhoneInput(pkgForm.phone)) {
            alert("Please enter a valid phone number.");
            return;
        }
        setIsPkgSubmitting(true);
        try {
            const attribution = getLeadAttribution(`${currentPageName()} Page - Package Selection Modal`);
            const res = await fetch("/api/quote", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: pkgForm.name,
                    phone: pkgForm.phone,
                    suburb: pkgForm.suburb,
                    serviceType: "Residential Window Cleaning",
                    storeys: activeStoreys,
                    selectedTier: packageName,
                    packagePrice: activePrice,
                    quoteType: "Pricing Page Package Selection",
                    message: `Selected Price: ${activePrice}${includeTracks ? " | Deep Track Restoration Add-On Requested" : ""}`,
                    website: honeypot,
                    ...attribution,
                }),
            });
            const data = await res.json();
            if (!res.ok || data.error || data.success === false) {
                throw new Error(data.error || data.message || "Failed to send request");
            }
            
            if (!honeypot) trackFormCompleted("package_modal"); // a bot send: the server dropped it
            setPkgSubmitted(true);
            setPkgForm({ name: "", phone: "", suburb: "" });
            setHoneypot("");
        } catch (error) {
            console.error("Error submitting package form:", error);
            alert("Something went wrong. Please try again or call us.");
        } finally {
            setIsPkgSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-md w-full relative max-h-[92vh] overflow-y-auto my-auto">
                <button onClick={() => { onClose(); setPkgSubmitted(false); }} className="absolute top-4 right-4 text-brand-slate hover:text-slate-900 cursor-pointer">
                    <X className="w-6 h-6" />
                </button>
                
                {pkgSubmitted ? (
                    <div className="text-center py-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-500 mb-4">
                            <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-[#000080] mb-2">Thank you!</h3>
                        <p className="text-brand-slate mb-2">We will reach out soon to confirm your {packageName} package.</p>
                        <p className="text-action-gold font-bold">We will get back to you within 60 mins.</p>
                    </div>
                ) : (
                    <>
                        <h3 className="text-xl md:text-2xl font-bold text-[#000080] mb-1">Book Your Package</h3>
                        <p className="text-brand-slate text-xs sm:text-sm mb-4 leading-relaxed">
                            Confirm your property storey type below for exact starting rates.
                        </p>

                        {/* Storey Toggle inside Modal */}
                        <div className="bg-gray-100 p-1 rounded-xl flex gap-1 mb-4">
                            <button
                                type="button"
                                onClick={() => setIsDoubleStorey(false)}
                                className={"flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer " + (!isDoubleStorey ? "bg-white text-brand-navy shadow-sm" : "text-brand-slate hover:text-slate-700")}
                            >
                                Single Storey
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsDoubleStorey(true)}
                                className={"flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer " + (isDoubleStorey ? "bg-brand-navy text-white shadow-sm" : "text-brand-slate hover:text-slate-700")}
                            >
                                Double Storey
                            </button>
                        </div>

                        <div className="p-3 bg-brand-navy/5 rounded-xl border border-brand-navy/10 mb-4 flex items-center justify-between">
                            <div>
                                <span className="text-[11px] font-semibold text-brand-slate block uppercase tracking-wider">Package</span>
                                <span className="text-base font-bold text-brand-navy">{packageName}</span>
                            </div>
                            <div className="text-right">
                                <span className="text-[11px] font-semibold text-brand-slate block uppercase tracking-wider">{activeStoreys}</span>
                                <span className="text-base font-black text-brand-navy">{activePrice}</span>
                            </div>
                        </div>
                        
                        <form onSubmit={handlePkgSubmit} className="space-y-4 text-left">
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
                                <label className="block text-xs font-bold text-[#000080] uppercase tracking-wider mb-1">Name</label>
                                <input
                                    type="text"
                                    required
                                    value={pkgForm.name}
                                    onChange={(e) => setPkgForm({...pkgForm, name: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD700] text-base transition-all"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#000080] uppercase tracking-wider mb-1">Phone Number</label>
                                <input
                                    name="phone"
                                    type="tel"
                                    inputMode="tel"
                                    autoComplete="tel-national"
                                    required
                                    value={pkgForm.phone}
                                    onChange={(e) => setPkgForm({...pkgForm, phone: e.target.value})}
                                    onBlur={(e) => setPkgForm({...pkgForm, phone: sanitizePhoneInput(e.target.value)})}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD700] text-base transition-all"
                                    placeholder="0400 000 000"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#000080] uppercase tracking-wider mb-1">Suburb</label>
                                <input
                                    type="text"
                                    required
                                    value={pkgForm.suburb}
                                    onChange={(e) => setPkgForm({...pkgForm, suburb: e.target.value})}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FFD700] text-base transition-all"
                                    placeholder="Your Suburb"
                                />
                            </div>
                            {packageName.toLowerCase().includes("standard") && (
                                <label className="flex items-start gap-2.5 p-3 rounded-xl border border-amber-200 bg-amber-50/80 cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        checked={includeTracks}
                                        onChange={(e) => setIncludeTracks(e.target.checked)}
                                        className="mt-0.5 rounded text-[#000080] focus:ring-[#FFD700] w-4 h-4 cursor-pointer"
                                    />
                                    <div className="text-xs leading-tight text-[#000080]">
                                        <span className="font-bold">Add Deep Track & Sliding Channel Scrubbing</span>
                                        <span className="block text-[11px] text-brand-slate mt-0.5">
                                            (Optional Add-On: basic wipe included for maintained tracks. Check this if tracks have heavy insects, dirt or sand).
                                        </span>
                                    </div>
                                </label>
                            )}
                            <button
                                type="submit"
                                disabled={isPkgSubmitting}
                                className="w-full py-4 bg-[#FFD700] text-[#000080] font-bold text-lg rounded-xl hover:bg-action-gold/90 transition-colors disabled:opacity-70 mt-2 cursor-pointer"
                            >
                                {isPkgSubmitting ? "Submitting..." : "Lock In Package \u2192"}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}
