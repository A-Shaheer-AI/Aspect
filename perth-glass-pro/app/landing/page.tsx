import LandingPageClient from "@/components/landing/LandingPageClient";
import {
    LandingPromoBlock,
    LandingStaticMiddle,
    LandingStickyBar,
} from "@/components/landing/LandingStaticSections";

export default function WindowCleaningAdsPage() {
    return (
        <LandingPageClient
            staticMiddle={<LandingStaticMiddle />}
            promoBlock={<LandingPromoBlock />}
            stickyBar={<LandingStickyBar />}
        />
    );
}
