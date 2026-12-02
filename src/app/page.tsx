"use client";
import React, { useRef, useEffect } from "react";
import Hero from "@/components/Hero";
import LogoTicker from "@/components/LogoTicker";
import AboutIntro from "@/components/AboutIntro";
import SplitColumns from "@/components/SplitColumns";
import ServicesGrid from "@/components/ServicesGrid";
import SnapPortfolio from "@/components/SnapPortfolio";
import IndustriesSection from "@/components/IndustriesSection";
import MarqueeText from "@/components/ui/MarqueeText";
import BlogSection from "@/components/BlogSection";
import CertificatesGallery from "@/components/CertificatesGallery";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { language } = useLanguage();
  const isRTL = language === 'ar';
  const container = useRef(null);

  const content = {
    ar: {
      agency: "خبير التسويق الإلكتروني",
      headline: {
        pre: "متخصص في",
        span: "التسويق الإلكتروني والنمو الرقمي",
        post: ". مساعدة العلامات التجارية في مصر والخليج على تحويل الإنفاق الإعلاني إلى نمو مربح."
      },
      marquee: "تسويق الأداء • إعلانات ممولة • نمو المبيعات • نتائج حقيقية • "
    },
    en: {
      agency: "Performance Marketing Specialist",
      headline: {
        pre: "Helping brands",
        span: "across Egypt & the GCC",
        post: " turn ad spend into profitable growth."
      },
      marquee: "Performance Marketing • Paid Ads • Sales Growth • Real Results • "
    }
  };
  const t = content[language];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Multiple refreshes to ensure all dynamic sections (that mount on client) are captured
    const timer1 = setTimeout(() => ScrollTrigger.refresh(), 100);
    const timer2 = setTimeout(() => ScrollTrigger.refresh(), 500);
    const timer3 = setTimeout(() => ScrollTrigger.refresh(), 1500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [language]);

  return (
    <main ref={container} className="min-h-screen bg-primary" dir={isRTL ? "rtl" : "ltr"}>
      <Hero />

      <section className="py-32 container mx-auto px-6 text-center">
        <span className="text-secondary font-mono uppercase tracking-widest mb-4 block">{t.agency}</span>
        <h2 className="text-4xl md:text-6xl font-bold text-white max-w-4xl mx-auto leading-tight">
          {t.headline.pre} <span className="text-transparent text-outline-white">{t.headline.span}</span>{t.headline.post}
        </h2>
      </section>

      <AboutIntro />

      <SplitColumns />

      <LogoTicker />

      {/* Snap Portfolio (High Impact) */}
      <SnapPortfolio />

      <CertificatesGallery limit={4} />

      <ServicesGrid />

      <IndustriesSection />

      <BlogSection />

      <MarqueeText text={t.marquee} />

    </main>
  );
}

