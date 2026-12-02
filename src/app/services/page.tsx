"use client";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { servicesData } from "@/data/services";
import Link from "next/link";
import { ArrowUpRight, ArrowUpLeft, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ServicesPage() {
    const { language } = useLanguage();
    const isRTL = language === 'ar';
    const container = useRef(null);
    const services = servicesData[language];
    const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

    const content = {
        ar: {
            header: {
                subtitle: "خدماتي",
                title: "خدمات التسويق الإلكتروني وإدارة الإعلانات الممولة",
                desc: "بقدم خدمات تسويق إلكتروني مخصصة حسب طبيعة البيزنس والهدف، سواء زيادة مبيعات، عملاء محتملين، أو توسّع."
            },
            labels: {
                fix: "الحل",
                outcomes: "النتائج",
                start: "ابدأ مشروعك"
            },
            cta: "احجز مكالمة استراتيجية"
        },
        en: {
            header: {
                subtitle: "My Services",
                title: "Digital Marketing & Paid Ads Services",
                desc: "I provide customized digital marketing services tailored to your business and goals — whether it's increasing sales, generating leads, or scaling up."
            },
            labels: {
                fix: "The Fix",
                outcomes: "Outcomes",
                start: "Start Your Project"
            },
            cta: "Book a Strategy Call"
        }
    };
    const t = content[language];

    useEffect(() => {
        // Fallback for animations if needed later, but CSS sticky is currently handling the UI layout
        // perfectly without causing React hydration or inner DOM mismatches.
    }, [language]); // Re-run when language changes due to layout shift

    return (
        <main className="min-h-screen bg-primary pb-40" dir={isRTL ? "rtl" : "ltr"}>
            <div className="container mx-auto px-6 pt-40 md:pt-48 flex flex-col lg:flex-row gap-12 relative">
                {/* Sticky Title Section */}
                <div className="lg:w-[35%] relative z-20">
                    <div className="sticky top-32 pe-0 lg:pe-8">
                        <span className="inline-block px-4 py-2 border border-secondary text-secondary rounded-full text-sm font-bold uppercase tracking-wider mb-8">
                            {t.header.subtitle}
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-tight mb-8">
                            {t.header.title}
                        </h1>
                        <p className="text-xl text-slate-300 font-light leading-relaxed mb-12">
                            {t.header.desc}
                        </p>
                    </div>
                </div>

                {/* Cards Section */}
                <div className="lg:w-[65%] relative z-10" ref={container}>
                    {services.map((service, i) => (
                        <div
                            key={service.id}
                            className="service-card sticky top-24 min-h-[500px] bg-card border border-border-subtle rounded-3xl p-8 md:p-10 mb-16 shadow-2xl flex flex-col gap-8 overflow-hidden"
                            style={{ zIndex: i + 1 }}
                        >
                            {/* Visual / Number Side */}
                            <div className="flex justify-between items-start relative z-10 border-b border-border-subtle pb-6">
                                <div>
                                    <div className="mb-4">
                                        <span className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary rounded-full text-sm font-bold uppercase tracking-wider">
                                            {service.type}
                                        </span>
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-bold text-white uppercase leading-tight">
                                        {service.title}
                                    </h2>
                                </div>
                                <span className="text-6xl md:text-8xl font-bold text-transparent text-outline-white opacity-20 leading-none shrink-0" dir="ltr">
                                    0{i + 1}
                                </span>
                            </div>

                            {/* Content Side */}
                            <div className="flex flex-col relative z-10 flex-grow">
                                <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed mb-10">
                                    {service.description} {service.content}
                                </p>

                                <div className="grid md:grid-cols-2 gap-8 mt-auto">
                                    <div className="bg-[#111] p-6 rounded-2xl border border-white/5">
                                        <h4 className="text-sm uppercase tracking-widest text-slate-500 mb-4">{t.labels.fix}</h4>
                                        <ul className="space-y-3">
                                            <li className="flex items-start gap-3 text-slate-300">
                                                <Check className="text-secondary shrink-0 mt-1" size={18} />
                                                <span className="text-sm">{service.details.solution}</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="bg-[#111] p-6 rounded-2xl border border-white/5">
                                        <h4 className="text-sm uppercase tracking-widest text-slate-500 mb-4">{t.labels.outcomes}</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {service.details.outcomes.map((o, idx) => (
                                                <span key={idx} className="bg-primary/50 px-3 py-1.5 rounded text-xs text-slate-300 border border-border-subtle">
                                                    {o}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8">
                                    <Link href="/contact" className="btn-primary w-full text-center block text-sm py-4">{t.labels.start}</Link>
                                </div>
                            </div>

                            {/* Background Gradient Blob */}
                            <div className={`absolute top-0 ${isRTL ? "left-0 -translate-x-1/2" : "right-0 translate-x-1/2"} w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none z-0 -translate-y-1/2`} />
                        </div>
                    ))}
                </div>
            </div>

            <section className="py-20 text-center bg-transparent mt-12">
                <Link href="/contact" className="text-4xl md:text-6xl font-bold text-white hover:text-secondary transition-colors inline-flex items-center gap-6 group">
                    {t.cta}
                    <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-secondary group-hover:text-black group-hover:border-secondary transition-all">
                        <ArrowIcon size={40} />
                    </div>
                </Link>
            </section>
        </main>
    );
}

