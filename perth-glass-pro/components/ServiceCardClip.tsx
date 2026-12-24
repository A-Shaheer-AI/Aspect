"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

interface ServiceCardClipProps {
    src: string;
    poster: string;
    alt: string;
    className?: string;
}

/**
 * A silent looping clip behind a service card. The still loads like any other card photo; the clip itself downloads only
 * once the card is on screen, so the hidden phone or desktop copy never fetches it. People who ask their device for less
 * motion keep the still.
 */
export default function ServiceCardClip({ src, poster, alt, className = "" }: ServiceCardClipProps) {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // React doesn't write the muted attribute, and phones only autoplay muted video.
        video.muted = true;

        const observer = new IntersectionObserver(
            (entries) => {
                // A fast scroll can queue several entries; only the last one is where the card is now.
                if (entries[entries.length - 1].isIntersecting) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            },
            { threshold: 0.1 }
        );
        observer.observe(video);

        return () => observer.disconnect();
    }, []);

    return (
        <>
            <Image src={poster} alt={alt} fill unoptimized={true} className={`object-cover ${className}`} />
            <video
                ref={videoRef}
                src={src}
                loop
                muted
                playsInline
                preload="none"
                aria-hidden="true"
                tabIndex={-1}
                className={`absolute inset-0 w-full h-full object-cover ${className}`}
            />
        </>
    );
}
