"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function LazyVisible({
    children,
    className = "",
    rootMargin = "400px",
}: {
    children: ReactNode;
    className?: string;
    rootMargin?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        if (typeof IntersectionObserver === "undefined") {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { rootMargin }
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [rootMargin]);

    return (
        <div ref={ref} className={className}>
            {visible ? children : null}
        </div>
    );
}
