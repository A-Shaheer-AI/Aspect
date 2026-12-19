import { sendGTMEvent } from "@next/third-parties/google";

/**
 * The form_name sent with every quote_request_complete, one per form, so the
 * forms can be told apart in Google Analytics. (Analytics records the page
 * each request came from on its own.) landing_quote covers both quote forms on
 * /landing, the hero form and the pop-up, which share one handler.
 */
export type QuoteFormName =
    | "quote_popup"
    | "home_quick_quote"
    | "contact_page"
    | "package_modal"
    | "pricing_estimator"
    | "gutter_page_quote"
    | "pressure_page_quote"
    | "solar_page_quote"
    | "landing_quote"
    | "landing_free_trial"
    | "landing_package";

export const trackFormStart = () => sendGTMEvent({ event: "form_start", form_name: "quote_popup" });
export const trackFormStep2 = (service: string, suburb: string) => sendGTMEvent({ event: 'form_step_2', service, suburb });

/** Call once per quote request, only after the send really succeeded, and not for a bot send. */
export const trackFormCompleted = (formName: QuoteFormName) =>
    sendGTMEvent({ event: "quote_request_complete", form_name: formName });
