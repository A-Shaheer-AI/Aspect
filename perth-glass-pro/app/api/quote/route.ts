import { NextRequest, NextResponse } from "next/server";
import { BrevoClient } from "@getbrevo/brevo";
import { sendLeadEmail } from "@/app/actions/send-email";
import { BUSINESS } from "@/lib/config";
import { sanitizePhoneInput } from "@/lib/phone";

export async function POST(request: NextRequest) {
    try {
        const contentType = request.headers.get("content-type") || "";
        const isFormSubmit =
            contentType.includes("application/x-www-form-urlencoded") ||
            contentType.includes("multipart/form-data");

        let data: Record<string, any> = {};

        if (isFormSubmit) {
            const formData = await request.formData();
            data = Object.fromEntries(formData.entries());
        } else {
            data = await request.json();
        }

        // Hidden honeypot field filled in by bots: acknowledge without sending.
        if (data.website || data.honeypot) {
            return NextResponse.json(
                { success: true, message: "Quote request received" },
                { status: 200 }
            );
        }

        // Determine attribution data
        const refererHeader = request.headers.get("referer") || "";
        const submissionUrl = (data.submissionUrl as string) || (data.sourceUrl as string) || refererHeader || "https://aspectwindowcleaning.com.au/landing";
        const landingUrl = (data.landingUrl as string) || submissionUrl;
        const formName = (data.formName as string) || (data.quoteType as string) || (isFormSubmit ? "Website Form (sent before the page finished loading)" : "Direct API Quote");

        const rawPhone = (data.phone as string) || "";
        const cleanPhone = sanitizePhoneInput(rawPhone);

        // Send lead email notification via Server Action logic
        let leadResult: { success: boolean; error?: string } = {
            success: false,
            error: "Failed to process quote request",
        };
        try {
            leadResult = await sendLeadEmail({
                name: (data.name as string) || "Anonymous",
                phone: cleanPhone,
                email: (data.email as string) || "",
                suburb: (data.suburb as string) || (data.address as string) || "Perth Metro",
                serviceType:
                    (data.service as string) ||
                    (data.serviceType as string) ||
                    "Quote Request",
                storeys: (data.storeys as string) || undefined,
                selectedTier: (data.selectedTier as string) || undefined,
                packagePrice: (data.packagePrice as string) || undefined,
                quoteType: (data.quoteType as string) || formName,
                priceEstimate: data.priceEstimate ? Number(data.priceEstimate) : undefined,
                anonId: (data.anonId as string) || undefined,
                message:
                    [
                        (data.message as string) || (data.promo ? `Promo code: ${data.promo}` : ""),
                        data.tracksAddon && data.tracksAddon !== "No" ? `Track Add-On: ${data.tracksAddon}` : "",
                    ].filter(Boolean).join(" | ") || undefined,
                sourceUrl: submissionUrl,
                landingUrl: landingUrl,
                submissionUrl: submissionUrl,
                referrer: (data.referrer as string) || (refererHeader && refererHeader !== submissionUrl ? refererHeader : undefined),
                fullQuery: (data.fullQuery as string) || undefined,
                sourceSummary: (data.sourceSummary as string) || undefined,
                formName: formName,
                gclid: (data.gclid as string) || undefined,
                gbraid: (data.gbraid as string) || undefined,
                wbraid: (data.wbraid as string) || undefined,
                fbclid: (data.fbclid as string) || undefined,
                msclkid: (data.msclkid as string) || undefined,
                utmCampaign: (data.utmCampaign as string) || undefined,
                utmSource: (data.utmSource as string) || undefined,
                utmMedium: (data.utmMedium as string) || undefined,
                utmTerm: (data.utmTerm as string) || undefined,
                utmContent: (data.utmContent as string) || undefined,
                device: (data.device as string) || undefined,
                landingTime: (data.landingTime as string) || undefined,
            });
        } catch (mailErr) {
            console.error("Lead email notification error:", mailErr);
        }

        if (!leadResult.success) {
            if (isFormSubmit) {
                return new NextResponse(
                    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Quote Request Failed</title><style>body{font-family:Arial,sans-serif;background:#07077E;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:20px;text-align:center}.card{background:#fff;color:#07077E;border-radius:24px;padding:32px 24px;max-width:460px;width:100%}a{color:#07077E;font-weight:700}</style></head><body><div class="card"><h1>We couldn&apos;t send your request</h1><p>Please try again in a moment or call <a href="tel:0426996192">0426 996 192</a>.</p></div></body></html>`,
                    { status: 500, headers: { "Content-Type": "text/html; charset=utf-8" } }
                );
            }
            return NextResponse.json(
                {
                    success: false,
                    error: leadResult.error || "Failed to send quote request",
                    message: leadResult.error || "Failed to send quote request",
                },
                { status: 500 }
            );
        }

        if (process.env.BREVO_API && data.email && String(data.email).includes("@")) {
            try {
                const brevo = new BrevoClient({
                    apiKey: process.env.BREVO_API!,
                });

                await brevo.contacts.createContact({
                    email: data.email,
                    attributes: {
                        FIRSTNAME: data.name,
                        SMS: cleanPhone,
                        SUBURB: data.suburb,
                    },
                    listIds: [2],
                    updateEnabled: true,
                });
            } catch (bErr) {
                console.error("Brevo contact error:", bErr);
            }
        }

        console.log("Quote Request Received:", {
            timestamp: new Date().toISOString(),
            ...data,
        });

        // If submitted natively by browser form POST (zero-JS or fallback mode),
        // return a lightweight, styled HTML confirmation page instead of raw JSON.
        if (isFormSubmit) {
            const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Quote Request Received | Aspect Window Cleaning</title>
<style>
body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background-color: #07077E;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    margin: 0;
    padding: 20px;
    box-sizing: border-box;
    text-align: center;
}
.card {
    background: #ffffff;
    color: #07077E;
    border-radius: 24px;
    padding: 40px 24px;
    max-width: 460px;
    width: 100%;
    box-shadow: 0 24px 48px rgba(0,0,0,0.35);
}
.icon {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: #dcfce7;
    color: #16a34a;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
    font-size: 32px;
}
h1 {
    font-size: 26px;
    margin: 0 0 12px;
    font-weight: 800;
}
p {
    color: #4b5563;
    font-size: 15px;
    line-height: 1.6;
    margin: 0 0 24px;
}
.btn {
    display: inline-block;
    background: #FFE54D;
    color: #07077E;
    font-weight: 800;
    text-decoration: none;
    padding: 16px 32px;
    border-radius: 14px;
    font-size: 16px;
}
.tel {
    display: block;
    margin-top: 20px;
    color: #07077E;
    font-weight: 700;
    font-size: 15px;
    text-decoration: underline;
}
</style>
</head>
<body>
<div class="card">
    <div class="icon">&#10004;</div>
    <h1>Quote Request Received!</h1>
    <p>Thank you! Our Perth team has received your quote details and will text or call you within 60 minutes.</p>
    <a href="/landing" class="btn">Return to Page</a>
    <a href="tel:${BUSINESS.phoneRaw}" class="tel">Need immediate help? Call ${BUSINESS.phone}</a>
</div>
</body>
</html>`;
            return new NextResponse(html, {
                status: 200,
                headers: { "Content-Type": "text/html; charset=utf-8" },
            });
        }

        return NextResponse.json(
            { success: true, message: "Quote request received" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Quote API Error:", error);
        return NextResponse.json(
            { success: false, message: "Failed to process quote request" },
            { status: 500 }
        );
    }
}
