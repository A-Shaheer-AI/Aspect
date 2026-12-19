if (!process.env.NODE_OPTIONS?.includes('--max-old-space-size')) {
    process.env.NODE_OPTIONS = `${process.env.NODE_OPTIONS || ''} --max-old-space-size=4096`.trim();
}

import type { NextConfig } from "next";
import { withOpinlyConfig } from "@opinly/next";

const nextConfig: NextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "*",
            },
            {
                protocol: "https",
                hostname: "res.cloudinary.com",
                pathname: "/**",
            },
        ],
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
    experimental: {
        optimizePackageImports: [
            "lucide-react",
            "date-fns",
            "framer-motion",
            "swiper",
        ],
    },

    async redirects() {
        return [
            {
                source: "/prices",
                destination: "/pricing",
                permanent: true,
            },
            {
                source: "/quote",
                destination: "/pricing",
                permanent: true,
            },
            {
                source: "/:path*",
                has: [{ type: "host", value: "www.aspectwindowcleaning.com.au" }],
                destination: "https://aspectwindowcleaning.com.au/:path*",
                permanent: true,
            },
            {
                source: "/residential",
                destination: "/services/residential-window-cleaning",
                permanent: true,
            },
            {
                source: "/commercial",
                destination: "/services/commercial-window-cleaning",
                permanent: true,
            },
            {
                source: "/booking",
                destination: "/pricing",
                permanent: true,
            },
            {
                source: "/booking/:path*",
                destination: "/pricing",
                permanent: true,
            },
            // The daily blog is gone (Ahmed, 19 Dec 2026). Anyone with an old link lands on the blog.
            {
                source: "/blog-daily",
                destination: "/blog",
                permanent: true,
            },
            {
                source: "/blog-daily/:path*",
                destination: "/blog",
                permanent: true,
            },
            {
                source: "/sitemap-0.xml",
                destination: "/sitemap.xml",
                permanent: true,
            },
            {
                source: "/solar-cleaning",
                destination: "/services/solar-panel-washing",
                permanent: true,
            },
            {
                source: "/solar-panel-cleaning",
                destination: "/services/solar-panel-washing",
                permanent: true,
            },
            {
                source: "/gutter-cleaning",
                destination: "/services/gutter-cleaning",
                permanent: true,
            },
            {
                source: "/pressure-cleaning",
                destination: "/services/pressure-washing",
                permanent: true,
            }
        ]
    },

    async rewrites() {
        return [
            {
                source: "/media/:path*",
                destination: "https://res.cloudinary.com/dr8tjrszy/:path*",
            },
        ];
    },

    async headers() {
        return [
            {
                source: "/media/:path*",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, s-maxage=31536000, immutable",
                    },
                    {
                        key: "CDN-Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                    {
                        key: "Cloudflare-CDN-Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
            {
                source: "/:folder(brand|certificates|assets|gallery)/:path*",
                headers: [
                    {
                        key: "Cache-Control",
                        value: "public, max-age=31536000, s-maxage=31536000, immutable",
                    },
                    {
                        key: "CDN-Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                    {
                        key: "Cloudflare-CDN-Cache-Control",
                        value: "public, max-age=31536000, immutable",
                    },
                ],
            },
        ];
    }
};

export default withOpinlyConfig({
    blogPath: '/blog',
    imagesPath: '/images',
    companyName: 'Aspect Window Cleaning',
    cdnNamespace: 'ilGRqUw5shCGM2jPUvhHH',
    siteUrl: 'https://aspectwindowcleaning.com.au',
})(nextConfig);