"use client";

import { CheckCircle2 } from "lucide-react";
import { isValidPhoneInput } from "@/lib/phone";

export interface LandingLeadFormProps {
    submitted: boolean;
    showPromo?: boolean;
    formData: { name: string; phone: string; suburb: string; promo?: string };
    setFormData: (d: { name: string; phone: string; suburb: string; promo?: string }) => void;
    onSubmit: () => void;
    error?: string | null;
    isSubmitting?: boolean;
    dark?: boolean;
    includeTracks?: boolean;
    setIncludeTracks?: (v: boolean) => void;
}

export function LeadForm({
    submitted,
    formData,
    setFormData,
    onSubmit,
    error,
    isSubmitting = false,
    dark = false,
    showPromo = true,
    includeTracks = false,
    setIncludeTracks,
}: LandingLeadFormProps) {
    const phoneInvalid = formData.phone.length > 0 && !isValidPhoneInput(formData.phone);
    const fields = [
        { key: "name", placeholder: "Your Name", type: "text", autoComplete: "name" },
        { key: "phone", placeholder: "Phone Number", type: "tel", autoComplete: "tel" },
        { key: "suburb", placeholder: "Your Suburb", type: "text", autoComplete: "address-level2" },
        { key: "promo", placeholder: "Promo Code", type: "text", autoComplete: "off" },
    ];

    if (submitted) {
        return (
            <div className="flex flex-col items-center gap-3 py-6">
                <CheckCircle2 className="w-10 h-10 text-green-400" />
                <p className="font-bold text-center" style={{ color: dark ? "#fff" : "#000080" }}>
                    We&apos;ll text you shortly!
                </p>
                <p className="text-sm text-center" style={{ color: dark ? "rgba(255,255,255,0.7)" : "var(--brand-slate)" }}>
                    Usually within 60 minutes.
                </p>
            </div>
        );
    }

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}
            action="/api/quote"
            method="POST"
            className="flex flex-col gap-2.5 text-left"
        >
            <input type="hidden" name="source" value="landing-lead-form" />
            <input type="hidden" name="formName" value="Landing Page - Hero Quote Form (sent before the page finished loading)" />
            <input type="hidden" name="service" value="Residential Window Cleaning" />
            <input type="hidden" name="tracksAddon" value={includeTracks ? "Yes - Deep Track Detailing" : "No"} />
            <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px opacity-0"
            />
            {fields
                .filter((f) => !(f.key === "promo" && !showPromo))
                .map((f) => (
                    <input
                        key={f.key}
                        name={f.key}
                        id={`lead-${f.key}`}
                        autoComplete={f.autoComplete}
                        type={f.type}
                        placeholder={f.placeholder}
                        aria-label={f.placeholder}
                        aria-invalid={f.key === "phone" ? phoneInvalid : undefined}
                        aria-describedby={f.key === "phone" && phoneInvalid ? "landing-phone-error" : undefined}
                        value={formData[f.key as keyof typeof formData] || ""}
                        onChange={(e) => setFormData({ ...formData, [f.key]: e.target.value })}
                        required={f.key !== "promo"}
                        className="w-full rounded-xl px-4 py-3 text-base outline-none transition-all placeholder:text-brand-slate"
                        style={{
                            background: dark ? "rgba(255,255,255,0.92)" : "#f4f6ff",
                            border: "1.5px solid",
                            borderColor: dark ? "transparent" : "#e0e6f5",
                            color: "#1a1a2e",
                            fontFamily: "inherit",
                        }}
                    />
                ))}
            {phoneInvalid && (
                <p id="landing-phone-error" role="alert" className={`text-xs font-medium ${dark ? "text-red-300" : "text-red-600"}`}>
                    Enter a valid phone number (e.g. 0400 000 000).
                </p>
            )}
            {setIncludeTracks && (
                <label
                    className="flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer select-none transition-all"
                    style={{
                        background: dark ? "rgba(255,255,255,0.08)" : "#f8faff",
                        borderColor: dark ? "rgba(255,215,0,0.3)" : "#e0e6f5",
                        color: dark ? "#fff" : "#000080",
                    }}
                >
                    <input
                        type="checkbox"
                        checked={includeTracks}
                        onChange={(e) => setIncludeTracks(e.target.checked)}
                        className="mt-0.5 rounded cursor-pointer w-4 h-4 text-action-gold focus:ring-action-gold shrink-0"
                    />
                    <div className="text-xs leading-snug">
                        <span className="font-bold">Add Deep Track &amp; Sliding Door Scrubbing</span>
                        <span className="block text-[11px] opacity-75 mt-0.5">
                            (Optional Add-On: dislodges stubborn sand, grease &amp; heavy insect buildup)
                        </span>
                    </div>
                </label>
            )}
            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl py-3.5 text-sm font-bold mt-1 transition-all hover:-translate-y-0.5 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                style={{
                    background: "#FFD700",
                    color: "#000080",
                    boxShadow: "0 4px 20px rgba(255,215,0,0.4)",
                }}
            >
                {isSubmitting ? "Sending..." : "Send Me a Quote ➔"}
            </button>
            {error && (
                <p role="alert" className={`text-xs font-medium text-center ${dark ? "text-red-300" : "text-red-600"}`}>
                    {error}
                </p>
            )}
            <p className="text-center text-xs mt-1" style={{ color: dark ? "rgba(255,255,255,0.7)" : "var(--brand-slate)" }}>
                🔒 We never share your details
            </p>
        </form>
    );
}
