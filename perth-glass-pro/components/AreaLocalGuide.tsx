import Link from "next/link";
import { MapPin, Eye, Wrench, Tag, Camera, ArrowRight } from "lucide-react";
import type { AreaPage } from "@/content/areas";

// The local guide for a suburb with words of its own (content/areas). It takes the place of the template's area profile
// and cards on that suburb's page only.
// Body text is slate-600 (7.6:1 on white), not brand-slate (#6d8196, 4.0:1), so it meets WCAG AA contrast.
export default function AreaLocalGuide({ area }: { area: AreaPage }) {
    return (
        <div id="local-guide">
            <div className="text-center max-w-3xl mx-auto mb-10">
                <div className="inline-flex items-center gap-1.5 bg-brand-navy/10 text-brand-navy px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                    <MapPin className="w-3.5 h-3.5 text-action-gold" />
                    <span>Local Area Guide • {area.name} WA • {area.council}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-brand-navy mb-4">
                    {area.guideHeading}
                </h2>
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed">{area.answer}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
                    <h3 className="flex items-center gap-2.5 text-brand-navy font-bold text-lg mb-4">
                        <span className="w-9 h-9 rounded-xl bg-brand-navy/10 flex items-center justify-center">
                            <Eye className="w-5 h-5 text-action-gold" />
                        </span>
                        {area.seeHeading}
                    </h3>
                    <ul className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {area.see.map((fact) => (
                            <li key={fact.title}>
                                <strong className="text-brand-navy">{fact.title}</strong> {fact.text}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
                    <h3 className="flex items-center gap-2.5 text-brand-navy font-bold text-lg mb-4">
                        <span className="w-9 h-9 rounded-xl bg-green-500/10 flex items-center justify-center text-green-600">
                            <Wrench className="w-5 h-5" />
                        </span>
                        {area.jobHeading}
                    </h3>
                    <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {area.job.map((para, i) => (
                            <p key={i}>{para}</p>
                        ))}
                    </div>
                </div>
            </div>

            <div className={`grid gap-6 ${area.localWork ? "md:grid-cols-2" : ""}`}>
                <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-sm">
                    <h3 className="flex items-center gap-2 text-brand-navy font-bold text-base sm:text-lg mb-2">
                        <Tag className="w-4 h-4 text-action-gold shrink-0" />
                        Prices in {area.name}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-3">{area.prices}</p>
                    <Link href="/pricing" className="text-sm font-semibold text-brand-navy hover:text-action-gold underline underline-offset-4 decoration-action-gold">
                        See all prices
                    </Link>
                </div>

                {area.localWork && (
                    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-sm">
                        <h3 className="flex items-center gap-2 text-brand-navy font-bold text-base sm:text-lg mb-2">
                            <Camera className="w-4 h-4 text-action-gold shrink-0" />
                            {area.localWork.nearby ? "Our work near" : "Our work in"} {area.name}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-3">{area.localWork.text}</p>
                        <Link href={area.localWork.href} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-navy hover:text-action-gold underline underline-offset-4 decoration-action-gold">
                            {area.localWork.linkText} <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                )}
            </div>

            <nav aria-label={`Suburbs near ${area.name}`} className="mt-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">Nearby suburbs we clean</h3>
                <ul className="flex flex-wrap gap-2">
                    {area.nearby.map((n) => (
                        <li key={n.slug}>
                            <Link
                                href={`/locations/${n.slug}`}
                                className="inline-flex items-center gap-1 bg-white border border-slate-200 text-brand-navy text-sm font-semibold px-3 py-1.5 rounded-lg hover:border-action-gold/60 hover:text-action-gold transition-colors"
                            >
                                <MapPin className="w-3.5 h-3.5 text-action-gold" />
                                Window cleaning in {n.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}
