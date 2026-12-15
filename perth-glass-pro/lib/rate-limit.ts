type RateLimitEntry = {
    count: number;
    resetAt: number;
};

const store = new Map<string, RateLimitEntry>();

/**
 * Lightweight per-instance rate limiter for public form/chat endpoints.
 * For multi-instance production deployments this should be backed by a
 * shared store (e.g. Redis/Upstash), but it still stops simple abuse and
 * accidental double-submits within a warm server instance.
 */
export function checkRateLimit(key: string, limit: number, windowMs: number): boolean {
    const now = Date.now();
    const entry = store.get(key);

    if (!entry || entry.resetAt <= now) {
        store.set(key, { count: 1, resetAt: now + windowMs });
        if (store.size > 5000) {
            for (const [existingKey, existingEntry] of store) {
                if (existingEntry.resetAt <= now) store.delete(existingKey);
            }
        }
        return true;
    }

    if (entry.count >= limit) return false;
    entry.count += 1;
    return true;
}

export function getClientIpFromHeaders(requestHeaders: { get(name: string): string | null }): string {
    const forwarded = requestHeaders.get("x-forwarded-for");
    if (forwarded) {
        const first = forwarded.split(",")[0]?.trim();
        if (first) return first;
    }
    return requestHeaders.get("x-real-ip")
        || requestHeaders.get("cf-connecting-ip")
        || "unknown";
}
