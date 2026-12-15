import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Admin Portal",
    description: "Aspect Window Cleaning administrative portal.",
    robots: {
        index: false,
        follow: false,
    },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return children;
}
