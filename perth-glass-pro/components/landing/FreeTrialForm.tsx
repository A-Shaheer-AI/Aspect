"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { sendLeadEmail } from "@/app/actions/send-email";
import { trackFormCompleted } from "@/hooks/useGtm";
import { getLeadAttribution } from "@/lib/attribution";
import { isValidPhoneInput, sanitizePhoneInput } from "@/lib/phone";

export function FreeTrialForm() {
    const [formData, setFormData] = useState({ name: "", phone: "", address: "" });
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.phone || !formData.address) return;
        if (!isValidPhoneInput(formData.phone)) {
            setError("Please enter a valid phone number.");
            return;
        }
        setError("");
        setIsSubmitting(true);
        try {
            const attribution = getLeadAttribution("Landing Page - Free Trial Form");
            const result = await sendLeadEmail({
                name: formData.name,
                phone: formData.phone,
                email: "No Email Provided (Free Trial)",
                suburb: formData.address,
                serviceType: "FREE TRIAL - 2 Windows",
                message: "User requested the 2-window free trial.",
                ...attribution,
            });
            if (result.success) {
                setSubmitted(true);
                trackFormCompleted("landing_free_trial");
            } else {
                setError(result.error || "Failed to send your request. Please try again or call us.");
            }
        } catch (error) {
            console.error(error);
            setError("An unexpected error occurred. Please try again or call us.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <div className="text-center py-6">
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <p className="font-bold text-brand-navy">Request Received!</p>
                <p className="text-sm text-brand-slate mt-2">We&apos;ll text you shortly to arrange your free trial.</p>
            </div>
        );
    }

    return (
        <form
            onSubmit={handleSubmit}
            action="/api/quote"
            method="POST"
            className="flex flex-col gap-3"
        >
            <input type="hidden" name="formName" value="Landing Page - Free Trial Form (sent before the page finished loading)" />
            <input type="hidden" name="service" value="FREE TRIAL - 2 Windows" />
            <input type="hidden" name="message" value="User requested the 2-window free trial." />
            <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px opacity-0"
            />
            <label htmlFor="trial-name" className="sr-only">Your Name</label>
            <input
                id="trial-name"
                name="name"
                autoComplete="name"
                required
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-xl px-4 py-3 text-base outline-none bg-white border border-gray-200 text-slate-900 focus:border-brand-navy placeholder:text-brand-slate"
            />
            <label htmlFor="trial-phone" className="sr-only">Phone Number</label>
            <input
                id="trial-phone"
                name="phone"
                autoComplete="tel-national"
                inputMode="tel"
                required
                type="tel"
                placeholder="0400 000 000"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                onBlur={(e) => setFormData({ ...formData, phone: sanitizePhoneInput(e.target.value) })}
                aria-invalid={!!formData.phone && !isValidPhoneInput(formData.phone)}
                aria-describedby={!!formData.phone && !isValidPhoneInput(formData.phone) ? "trial-phone-error" : undefined}
                className="w-full rounded-xl px-4 py-3 text-base outline-none bg-white border border-gray-200 text-slate-900 focus:border-brand-navy placeholder:text-brand-slate"
            />
            {!!formData.phone && !isValidPhoneInput(formData.phone) && (
                <p id="trial-phone-error" role="alert" className="text-xs font-medium text-red-600">
                    Enter a valid phone number (e.g. 0400 000 000).
                </p>
            )}
            <label htmlFor="trial-address" className="sr-only">Full Property Address</label>
            <input
                id="trial-address"
                name="suburb"
                autoComplete="street-address"
                required
                type="text"
                placeholder="Full Property Address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full rounded-xl px-4 py-3 text-base outline-none bg-white border border-gray-200 text-slate-900 focus:border-brand-navy placeholder:text-brand-slate"
            />
            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-navy text-white font-bold rounded-xl py-3.5 text-sm mt-2 hover:shadow-lg transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
            >
                {isSubmitting ? "Sending..." : "Claim 2 Free Windows"}
            </button>
            {error && <p role="alert" className="text-xs font-medium text-center text-red-600">{error}</p>}
        </form>
    );
}
