import LandingPageClient from "@/components/landing/LandingPageClient";
import {
    LandingPromoBlock,
    LandingReviews,
    LandingStaticMiddle,
    LandingStickyBar,
} from "@/components/landing/LandingStaticSections";

export default function WindowCleaningAdsPage() {
    return (
        <LandingPageClient
            reviewsBlock={<LandingReviews />}
            staticMiddle={<LandingStaticMiddle />}
            promoBlock={<LandingPromoBlock />}
            stickyBar={<LandingStickyBar />}
        />
    );
}
