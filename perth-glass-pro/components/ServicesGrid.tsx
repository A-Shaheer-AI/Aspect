"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Droplets, Home, Building2, Zap, Sparkles, Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import ServiceCardClip from "@/components/ServiceCardClip";

export default function ServicesGrid() {

    const services = [
        {
            id: "residential",
            title: "Residential Window Cleaning",
            subtext: "Inside & out residential window cleaning. Flyscreens & tracks included for a complete finish.",
            link: "/services/residential-window-cleaning",
            image: "/assets/images/services/house-windows-cleaning.webp",
            icon: Home,
            className: "md:col-span-2 md:row-span-2", // Hero size - 2x2
            accent: "from-blue-500/20 to-cyan-500/20",
            iconBg: "bg-blue-500",
        },
        {
            id: "commercial",
            title: "Commercial & Strata Window Cleaning",
            subtext: "Offices, retail & multi-storey scissor lift commercial window cleaning up to 4 storeys.",
            link: "/services/commercial-window-cleaning",
            image: "/assets/images/services/commercial-sign-cleaning.webp",
            icon: Building2,
            className: "md:col-span-1 md:row-span-2", // Tall - 1x2
            accent: "from-purple-500/20 to-pink-500/20",
            iconBg: "bg-purple-500",
        },
        {
            id: "office-cleaning",
            title: "Office & Commercial Cleaning",
            subtext: "Workstation hygiene, restroom sanitation, floor care & routine janitorial for Perth workplaces.",
            link: "/services/commercial-cleaning",
            image: "/assets/images/services/commercial-office-cleaning.webp",
            icon: Briefcase,
            className: "md:col-span-2 md:row-span-1", // Wide - 2x1
            accent: "from-indigo-500/20 to-blue-600/20",
            iconBg: "bg-indigo-600",
        },
        {
            id: "pressure",
            title: "Pressure Cleaning",
            subtext: "Driveways, pavers & exterior pressure cleaning. Soft washing available.",
            link: "/services/pressure-washing",
            image: "/assets/images/services/pressure-cleaning.webp",
            clip: "/assets/images/services/pressure-cleaning.mp4",
            icon: Zap,
            className: "md:col-span-1 md:row-span-1", // Standard - 1x1
            accent: "from-orange-500/20 to-red-500/20",
            iconBg: "bg-orange-500",
        },
        {
            id: "solar",
            title: "Solar Maintenance",
            subtext: "Increase solar efficiency with pure water solar panel cleaning.",
            link: "/services/solar-panel-washing",
            image: "/assets/images/services/solar-panel-cleaning.webp",
            icon: Sparkles,
            className: "md:col-span-1 md:row-span-1", // Standard - 1x1
            accent: "from-yellow-500/20 to-amber-500/20",
            iconBg: "bg-yellow-500",
        },
        {
            id: "gutter",
            title: "Gutter Cleaning",
            subtext: "Roof gutters, downpipes & valleys cleared. Prevent water damage with regular maintenance.",
            link: "/services/gutter-cleaning",
            image: "/assets/images/services/gutter-cleaning.webp",
            icon: Droplets,
            className: "md:col-span-2 md:row-span-1", // Wide - 2x1
            accent: "from-emerald-500/20 to-teal-500/20",
            iconBg: "bg-emerald-500",
        },
    ];

    return (
        <section id="services" className="py-20 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden scroll-mt-20">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
                        Perth <span className="text-[#000080]">Window Cleaning Services</span> &amp; Exterior Care
                    </h2>
                    <p className="text-brand-slate text-lg max-w-2xl mx-auto leading-relaxed">
                        Looking for trusted <strong>window cleaners in Perth</strong>? Aspect provides premier <Link href="/services/residential-window-cleaning" className="text-action-gold hover:underline font-semibold">residential window cleaning</Link>, <Link href="/services/commercial-window-cleaning" className="text-action-gold hover:underline font-semibold">commercial window cleaning</Link>, and office janitorial care tailored to homes and businesses across <Link href="/locations" className="text-action-gold hover:underline font-semibold">Perth, WA</Link>. Read our <Link href="/blog" className="text-action-gold hover:underline font-semibold">cleaning guides</Link> or explore our services below.
                    </p>
                </motion.div>

                {/* Mobile: Horizontal Scroll Carousel */}
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-6 md:hidden scrollbar-hide -mx-4 px-4">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={`mobile-${service.id}`}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Link
                                    href={service.link}
                                    className="group relative rounded-3xl overflow-hidden shadow-xl snap-center min-w-[85vw] h-[380px] block"
                                >
                                    {/* Background Image */}
                                    <div className="absolute inset-0 w-full h-full">
                                        {service.clip ? (
                                            <ServiceCardClip
                                                src={service.clip}
                                                poster={service.image}
                                                alt={service.title}
                                            />
                                        ) : (
                                            <Image
                                                src={service.image}
                                                alt={service.title}
                                                fill
                                                unoptimized={true}
                                                className="object-cover"
                                            />
                                        )}
                                    </div>

                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                    {/* Accent Glow */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                    {/* Content */}
                                    <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                        <div className={`w-12 h-12 rounded-2xl ${service.iconBg} flex items-center justify-center mb-4 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                                            <Icon className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-2">
                                            {service.title}
                                        </h3>
                                        <p className="text-white text-sm leading-relaxed line-clamp-2">
                                            {service.subtext}
                                        </p>

                                        {/* Arrow indicator */}
                                        <div className="mt-4 flex items-center gap-2 text-white/90 group-hover:text-white transition-colors">
                                            <span className="text-sm font-medium">Learn more</span>
                                            <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Mobile Carousel Swipe Indicator */}
                <div className="flex md:hidden items-center justify-center gap-2 pb-6 text-xs text-brand-slate font-medium">
                    <span>Swipe to explore all 6 services &rarr;</span>
                </div>

                {/* Desktop: Bento Grid Layout */}
                <div className="hidden md:grid grid-cols-3 gap-6 auto-rows-[270px] w-full">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <motion.div
                                key={`desktop-${service.id}`}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={service.className}
                            >
                                <Link
                                    href={service.link}
                                    className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 w-full h-full block"
                                >
                                    {/* Background Image with Zoom Effect */}
                                    <div className="absolute inset-0 w-full h-full overflow-hidden">
                                        {service.clip ? (
                                            <ServiceCardClip
                                                src={service.clip}
                                                poster={service.image}
                                                alt={service.title}
                                                className="transform group-hover:scale-110 transition-transform duration-700"
                                            />
                                        ) : (
                                            <Image
                                                src={service.image}
                                                alt={service.title}
                                                fill
                                                unoptimized={true}
                                                sizes="(max-width: 1200px) 50vw, 33vw"
                                                className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                                            />
                                        )}
                                    </div>

                                    {/* Multi-layer Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-500" />
                                    <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                    {/* Shine Effect on Hover */}
                                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                    </div>

                                    {/* Content Container */}
                                    <div className="absolute inset-0 p-8 flex flex-col justify-between">
                                        {/* Top: Icon Badge */}
                                        <div className="flex justify-between items-start">
                                            <div className={`w-14 h-14 rounded-2xl ${service.iconBg} flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 backdrop-blur-sm bg-opacity-90`}>
                                                <Icon className="w-7 h-7 text-white" />
                                            </div>
                                            <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                                <ArrowUpRight className="w-5 h-5 text-white" />
                                            </div>
                                        </div>

                                        {/* Bottom: Text Content */}
                                        <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3 leading-tight">
                                                {service.title}
                                            </h3>
                                            <p className="text-white/80 text-base leading-relaxed opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75 line-clamp-2">
                                                {service.subtext}
                                            </p>

                                            {/* Animated Line */}
                                            <div className="mt-4 h-0.5 bg-white/30 rounded-full overflow-hidden">
                                                <div className="h-full bg-white w-0 group-hover:w-full transition-all duration-700 ease-out" />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="mt-16 text-center"
                >
                    <Link
                        href="/services"
                        className="group inline-flex items-center gap-3 bg-slate-900 text-white font-semibold px-8 py-4 rounded-full hover:bg-slate-800 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                    >
                        <span>View all Services</span>
                        <ArrowUpRight className="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Link>
                </motion.div>
            </div>

            {/* Custom CSS for scrollbar hiding */}
            <style jsx>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section>
    );
}