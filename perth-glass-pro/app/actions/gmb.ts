// The Google rating and review count shown across the site, and in its schema.
//
// With GOOGLE_PLACES_API_KEY set, they come from Google's Places API (New): one lookup, kept for a
// day (revalidate below), so every page picks up the new count within a day of a new review. Google's older Places API
// is tried next, for a key made before it was retired. Without a key, or if Google can't be reached, the site shows
// FALLBACK_GMB.
//
// The address is not taken from Google: the one written here always matches the site and the directory listings.
//
// This file has no "use server": GmbProvider, a client component, imports FALLBACK_GMB from it, and getGmbData is
// only called on the server. The key has no NEXT_PUBLIC_ prefix, so it never reaches the browser.

/**
 * Aspect Window Cleaning Perth's Google Place ID, from Google's Place ID Finder (19 Dec 2026). Not a secret: it is in
 * every Google Maps link to the business. GOOGLE_PLACE_ID overrides it.
 */
const ASPECT_PLACE_ID = "ChIJgxFZ3cPXu68RZCYh56fIg-Y";

/** The count on 19 December 2026. Shown only while there is no key or Google can't be reached. */
export const FALLBACK_GMB = { rating: 5.0, reviewCount: 67, address: "183 Stirling Hwy, Nedlands WA 6009" };

export type GmbData = typeof FALLBACK_GMB;

const ONE_DAY = 86400;

const usable = (rating: unknown, count: unknown): boolean =>
    typeof rating === "number" && rating >= 1 && rating <= 5
    && typeof count === "number" && Number.isInteger(count) && count > 0;

// Places API (New). The key goes in a header, never in the address. Rating and review count are the
// Place Details Enterprise fields: free for the first 1,000 lookups a month, and this makes about 30.
async function fromPlacesApi(apiKey: string, placeId: string): Promise<GmbData | null> {
    const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
        headers: { "X-Goog-Api-Key": apiKey, "X-Goog-FieldMask": "rating,userRatingCount" },
        next: { revalidate: ONE_DAY, tags: ["gmb"] },
    });
    if (!response.ok) return null;
    const data = await response.json();
    return usable(data.rating, data.userRatingCount)
        ? { ...FALLBACK_GMB, rating: data.rating, reviewCount: data.userRatingCount }
        : null;
}

// Google's older Places API, which new Google Cloud projects can no longer switch on.
async function fromLegacyPlacesApi(apiKey: string, placeId: string): Promise<GmbData | null> {
    const params = new URLSearchParams({ place_id: placeId, fields: "rating,user_ratings_total", key: apiKey });
    const response = await fetch(`https://maps.googleapis.com/maps/api/place/details/json?${params}`, {
        next: { revalidate: ONE_DAY, tags: ["gmb"] },
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.status === "OK" && usable(data.result?.rating, data.result?.user_ratings_total)
        ? { ...FALLBACK_GMB, rating: data.result.rating, reviewCount: data.result.user_ratings_total }
        : null;
}

export async function getGmbData(): Promise<GmbData> {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    const placeId = process.env.GOOGLE_PLACE_ID || ASPECT_PLACE_ID;
    if (!apiKey || !placeId) return FALLBACK_GMB;

    for (const source of [fromPlacesApi, fromLegacyPlacesApi]) {
        try {
            const data = await source(apiKey, placeId);
            if (data) return data;
        } catch (error) {
            console.error(`Google review count (${source.name}) failed:`, error instanceof Error ? error.message : error);
        }
    }
    console.error("Google review count: no usable answer from Google, showing the fallback count");
    return FALLBACK_GMB;
}
