"use client";

import { useState } from "react";
import { ArrowRight, Loader2, CheckCircle, Lock } from "lucide-react";
import { sendLeadEmail } from "@/app/actions/send-email";
import { trackFormCompleted } from "@/hooks/useGtm";
import { getOpinlyAnonId } from "@/lib/opinly-client";
import { getLeadAttribution } from "@/lib/attribution";
import { isValidPhoneInput, sanitizePhoneInput } from "@/lib/phone";

export default function HomeQuoteForm() {
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [honeypot, setHoneypot] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        suburb: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!formData.name || !formData.phone || !formData.suburb) {
            setErrorMessage("Please fill in all fields.");
            return;
        }
        if (!isValidPhoneInput(formData.phone)) {
            setErrorMessage("Please enter a valid phone number.");
            return;
        }

        setIsLoading(true);
        setErrorMessage(null);

        try {
            const attribution = getLeadAttribution("Homepage - Quick Quote Form");
            const cleanPhone = sanitizePhoneInput(formData.phone);
            const result = await sendLeadEmail({
                name: formData.name.trim(),
                phone: cleanPhone,
                email: "No email provided (Quick Form)",
                suburb: formData.suburb.trim(),
                serviceType: "General (Quick Form)",
                message: "Submitted from Home Page Quick Form",
                anonId: getOpinlyAnonId(),
                honeypot,
                ...attribution,
            });
            
            if (result.success) {
                if (!honeypot) trackFormCompleted("home_quick_quote"); // a bot send: the server dropped it
                setIsSuccess(true);
                setFormData({ name: "", phone: "", suburb: "" });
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

    return (
        <div className="bg-white w-full rounded-[2rem] shadow-2xl p-6 lg:p-8 mx-auto relative overflow-hidden border border-slate-100">
            {/* Dark Blue Top Accent Line */}
            <div className="absolute top-0 left-0 w-full h-3 bg-[#000080]" />

            {isSuccess ? (
                <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-[#000080] mb-2">
                        Quote Request Sent!
                    </h3>
                    <p className="text-brand-slate mb-6">
                        We&apos;ll get back to you within 60 minutes.
                    </p>
                    <button
                        onClick={() => setIsSuccess(false)}
                        className="bg-action-gold text-[#000080] font-bold px-8 py-3 rounded-xl hover:bg-action-gold/90 transition-colors shadow-md"
                    >
                        Send Another Request
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-stretch md:items-center gap-4 w-full">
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
                    <div className="flex-1 relative">
                        <label htmlFor="quick-name" className="sr-only">Your Name</label>
                        <input
                            id="quick-name"
                            type="text"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-[#000080] font-medium placeholder:text-slate-400 placeholder:font-normal focus:bg-white focus:border-[#000080] focus:ring-2 focus:ring-[#000080]/20 outline-none transition-all shadow-sm"
                            required
                        />
                    </div>
                    <div className="flex-1 relative">
                        <label htmlFor="quick-phone" className="sr-only">Phone Number</label>
                        <input
                            id="quick-phone"
                            name="phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel-national"
                            placeholder="0400 000 000"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            onBlur={(e) => setFormData({ ...formData, phone: sanitizePhoneInput(e.target.value) })}
                            className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-[#000080] font-medium placeholder:text-slate-400 placeholder:font-normal focus:bg-white focus:border-[#000080] focus:ring-2 focus:ring-[#000080]/20 outline-none transition-all shadow-sm"
                            required
                        />
                    </div>
                    <div className="flex-1 relative">
                        <label htmlFor="quick-suburb" className="sr-only">Your Suburb</label>
                        <input
                            id="quick-suburb"
                            type="text"
                            placeholder="Your Suburb"
                            value={formData.suburb}
                            onChange={(e) => setFormData({ ...formData, suburb: e.target.value })}
                            className="w-full px-5 py-4 rounded-xl bg-slate-50 border border-slate-200 text-[#000080] font-medium placeholder:text-slate-400 placeholder:font-normal focus:bg-white focus:border-[#000080] focus:ring-2 focus:ring-[#000080]/20 outline-none transition-all shadow-sm"
                            required
                        />
                    </div>

                    <div className="flex-none">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full md:w-auto h-full flex items-center justify-center gap-2 bg-[#FFD700] text-[#000080] font-bold text-lg px-8 py-4 rounded-xl hover:bg-[#FFD700]/90 transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                <>
                                    Send Me a Quote
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            )}

            {errorMessage && !isSuccess && (
                <div className="text-red-600 text-sm text-center bg-red-50 p-3 rounded-xl mt-4 border border-red-200 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                    <span>{errorMessage}</span>
                    <a href="tel:0426996192" className="font-bold underline text-[#000080] hover:text-action-gold">
                        Call 0426 996 192 directly
                    </a>
                </div>
            )}
        </div>
    );
}
