// ===========================================
// Site Configuration Constants
// ===========================================

// Cal.com Booking Links
export const CAL_LINK = "aspect-window-cleaning/booking";
export const CAL_COMMERCIAL_LINK = "aspect-window-cleaning/commercial-quote";

// Cal.com Styling
export const CAL_BRAND_COLOR = "#D4AF37";

// Business Information
export const BUSINESS = {
    name: "Aspect Window Cleaning",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "0426 996 192",
    phoneRaw: "+61426996192",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@aspectwindowcleaning.com.au",
    location: "183 Stirling Hwy, Nedlands WA 6009",
    // Australian Business Number, as on the Business Register (abr.business.gov.au)
    abn: "44 847 810 035",
    insurance: "$20M Public Liability",
    google: process.env.NEXT_PUBLIC_GMB_URL || "https://maps.app.goo.gl/Ebz6bpfT7M4YguZs6",
    trustpilot: "https://www.trustpilot.com/review/aspectwindowcleaning.com.au",
} as const;

// The service sent with a quote request from the commercial page. Same words as the suburb pages' commercial card.
export const COMMERCIAL_QUOTE_SERVICE = "Commercial & Strata";

// Social Links (add when ready)
export const SOCIAL = {
    google: "https://maps.app.goo.gl/Ebz6bpfT7M4YguZs6",
    trustpilot: "https://www.trustpilot.com/review/aspectwindowcleaning.com.au",
    facebook: "",
    instagram: "",
} as const;
