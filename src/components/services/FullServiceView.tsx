"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";
import {
  ArrowRight,
  Check,
  PhoneCall,
  MessageCircle,
  ChevronRight,
  ChevronLeft,
  Sparkles,
} from "lucide-react";

const defaultEditorialSlides = [
  {
    image: "/images/services/pinterest-slide-mandap.jpg",
    title: "Bespoke Mandaps Under Open Skies",
    subtitle: "Fresh botanical domes, jasmine strings, and sunlit sacred fire staging",
    venue: "Floral Scenography · Pinterest Curated",
  },
  {
    image: "/images/services/pinterest-slide-sangeet.jpg",
    title: "Courtyard Sangeet Nights Under Fairy Lights",
    subtitle: "Starlit canopies, glowing crystal chandeliers, and warm dance floors",
    venue: "Palace Courtyards · Rajasthan",
  },
  {
    image: "/images/services/pinterest-slide-couple.jpg",
    title: "Timeless Candid Wedding Portraits",
    subtitle: "Intimate unscripted storytelling paired with 4K cinema films",
    venue: "Photography & BTS Reels",
  },
  {
    image: "/images/services/pinterest-slide-welcome.jpg",
    title: "Warm Traditional Guest Welcomes",
    subtitle: "Refreshing arrival drinks, jasmine garlands, and 24/7 concierge desks",
    venue: "Atithi Devo Bhava Hospitality",
  },
];

export function FullServiceView({ section }: { section?: PageSectionConfig }) {
  const cms = useCms();
  const servicesData = cms.collections.services;
  const operationalPillars = cms.collections.operationalPillars;
  const processSteps = cms.collections.processSteps;
  const editorialSlides = defaultEditorialSlides;
  const c = section?.content;

  const [activeServiceId, setActiveServiceId] = useState<string>(
    servicesData[0]?.id || "planning-reccee-process"
  );
  const [currentSlide, setCurrentSlide] = useState(0);
  const swiperRef = useRef<SwiperInstance | null>(null);

  useEffect(() => {
    let rafId: number | null = null;
    const syncActiveOnScroll = () => {
      rafId = null;
      const anchorY = 180;
      let currentId = servicesData[0]?.id || "";
      for (const s of servicesData) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          currentId = s.id;
        } else {
          break;
        }
      }
      if (currentId) setActiveServiceId(currentId);
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(syncActiveOnScroll);
    };

    syncActiveOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [servicesData]);

  const scrollToService = (id: string) => {
    setActiveServiceId(id);
    const element = document.getElementById(id);
    if (element) {
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - 136;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full bg-[#12302A] text-[#DDE6DA]">
      {/* ── Compact Editorial Hero Banner with Bold Hierarchy ── */}
      <section className="relative py-8 sm:py-11 overflow-hidden bg-[#12302A] border-b border-[#DDE6DA]/15">
        <Container className="relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-3">
            <p className="font-engraved font-bold text-[10.5px] sm:text-xs uppercase tracking-[0.24em] text-[#B8C9B3]">
              {c?.eyebrow || "End-to-End Indian Wedding Planning · Est. Jaipur & Udaipur"}
            </p>

            <h1 className="font-editorial font-bold text-3xl sm:text-5xl lg:text-[52px] text-[#FFFFFF] leading-[1.08] tracking-tight">
              Thoughtful Weddings,{" "}
              <span className="italic font-bold text-[#FF2E8A]">Effortlessly Managed.</span>
            </h1>

            <p className="font-script text-2xl sm:text-[28px] text-[#DDE6DA] max-w-2xl mx-auto leading-snug">
              &ldquo;{c?.quoteText || "Be a relaxed guest at your own celebration while we handle every detail."}&rdquo;
            </p>

            <p className="font-body-lato font-normal text-sm sm:text-[15px] text-[#DDE6DA]/90 leading-relaxed max-w-2xl mx-auto">
              {c?.subtitle ||
                "From booking royal palaces in Udaipur and designing floral decor to welcoming every guest at the airport, Wedding Flora manages all seven pillars of your wedding under one calm roof."}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-[10px] font-engraved font-bold uppercase tracking-[0.16em] text-[#DDE6DA]">
              <span className="px-3.5 py-1 rounded-full bg-[#0E2621] border border-[#DDE6DA]/20">
                {servicesData.length} Complete Services
              </span>
              <span className="px-3.5 py-1 rounded-full bg-[#0E2621] border border-[#DDE6DA]/20">
                Jaipur · Udaipur · Jodhpur · Goa
              </span>
              <span className="px-3.5 py-1 rounded-full bg-[#DDE6DA] text-[#12302A]">
                Single Point of Contact
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Mobile Sticky Service Tabs ── */}
      <nav
        aria-label="Wedding Services Quick Navigation"
        className="lg:hidden sticky top-[81px] z-30 bg-[#12302A]/95 backdrop-blur-md border-b border-[#DDE6DA]/15 py-2.5 overflow-x-auto no-scrollbar"
      >
        <div className="flex items-center gap-2 px-4 min-w-max">
          {servicesData.map((s, idx) => {
            const isActive = activeServiceId === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToService(s.id)}
                className={`px-3.5 py-1 rounded-full text-[10.5px] font-engraved font-bold whitespace-nowrap transition-colors uppercase tracking-[0.12em] ${
                  isActive
                    ? "bg-[#FF2E8A] text-[#FFFFFF]"
                    : "bg-[#0E2621] text-[#DDE6DA] border border-[#DDE6DA]/20"
                }`}
              >
                0{idx + 1} · {s.title}
              </button>
            );
          })}
        </div>
      </nav>

      {/* ── Main Two-Column Atelier Content ── */}
      <div className="py-7 sm:py-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-9 items-start">
            {/* Sticky Left Index Sidebar */}
            <aside className="twf-gold-rim hidden lg:flex lg:flex-col lg:col-span-4 sticky top-[128px] self-start max-h-[calc(100vh-9rem)] overflow-y-auto no-scrollbar gap-4 rounded-[18px] bg-[#0B1E1A] text-[#DDE6DA] p-4 xl:p-5 border border-[#DDE6DA]/15">
              <div className="space-y-2.5">
                <h2 className="font-engraved text-[11px] xl:text-xs font-bold tracking-[0.14em] xl:tracking-[0.18em] uppercase text-[#DDE6DA] pb-2.5 border-b border-[#DDE6DA]/15 flex items-center gap-2 whitespace-nowrap">
                  <Sparkles size={13} className="text-[#FF2E8A] shrink-0" />
                  <span>Wedding Services Menu</span>
                </h2>

                <ul className="space-y-1 font-body-lato text-[14px] xl:text-[15.5px]">
                  {servicesData.map((s, idx) => {
                    const isActive = activeServiceId === s.id;
                    return (
                      <li key={s.id}>
                        <button
                          type="button"
                          onClick={() => scrollToService(s.id)}
                          className={`w-full text-left py-2 px-3 rounded-xl transition-colors flex items-baseline gap-2.5 leading-snug ${
                            isActive
                              ? "bg-[#DDE6DA] text-[#12302A] font-bold"
                              : "text-[#DDE6DA]/85 font-normal hover:text-[#FFFFFF] hover:bg-[#DDE6DA]/10"
                          }`}
                        >
                          <span
                            className={`text-xs font-engraved font-bold shrink-0 ${
                              isActive ? "text-[#FF2E8A]" : "text-[#B8C9B3]"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span>{s.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-3.5 border-t border-[#DDE6DA]/15 space-y-2">
                <p className="font-engraved font-bold text-[10.5px] xl:text-[11px] uppercase tracking-[0.15em] xl:tracking-[0.18em] text-[#DDE6DA] whitespace-nowrap">
                  Speak With Our Planners
                </p>
                <p className="font-body-lato text-xs text-[#B8C9B3] leading-snug">
                  Share your dates and guest count for a tailored planning proposal.
                </p>
                <div className="space-y-1.5 pt-0.5">
                  <a
                    href={cms.site.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-4 rounded-full bg-[#FF2E8A] text-[#FFFFFF] hover:bg-[#DDE6DA] hover:text-[#12302A] transition-colors flex items-center justify-center gap-2 text-[11px] font-engraved font-bold uppercase tracking-[0.14em]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Concierge</span>
                  </a>
                  <a
                    href={`tel:${cms.site.contact.phone.replace(/[^0-9+]/g, "")}`}
                    className="w-full py-1.5 px-4 rounded-full border border-[#DDE6DA]/30 text-[#DDE6DA] hover:bg-[#DDE6DA] hover:text-[#12302A] transition-colors flex items-center justify-center gap-2 text-xs font-body-lato font-bold"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#FF2E8A]" />
                    <span>{cms.site.contact.phone}</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Editorial Showcase & Services */}
            <main className="lg:col-span-8 space-y-9 sm:space-y-11">
              {/* Compact Visual Moodboard Carousel */}
              <section aria-label="Curated Wedding Inspiration Highlights" className="space-y-3">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.22em] text-[#B8C9B3] block">
                      Real Atmosphere &amp; Details
                    </span>
                    <h2 className="font-editorial font-bold text-xl sm:text-2xl text-[#FFFFFF]">
                      What Every Celebration Feels Like
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-engraved font-bold tracking-[0.2em] text-[10.5px] text-[#DDE6DA]">
                      0{currentSlide + 1} / 0{editorialSlides.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => swiperRef.current?.slidePrev()}
                      className="w-8 h-8 rounded-full border border-[#DDE6DA]/30 hover:border-[#FF2E8A] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] text-[#DDE6DA] flex items-center justify-center transition-colors"
                      aria-label="Previous wedding inspiration slide"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => swiperRef.current?.slideNext()}
                      className="w-8 h-8 rounded-full border border-[#DDE6DA]/30 hover:border-[#FF2E8A] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] text-[#DDE6DA] flex items-center justify-center transition-colors"
                      aria-label="Next wedding inspiration slide"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="twf-gold-rim-light relative rounded-[18px] overflow-hidden bg-[#0B1E1A]">
                  <Swiper
                    modules={[Autoplay, Pagination]}
                    onSwiper={(sw) => {
                      swiperRef.current = sw;
                    }}
                    onSlideChange={(sw) => setCurrentSlide(sw.activeIndex)}
                    autoplay={{ delay: 5000, disableOnInteraction: true }}
                    pagination={{ clickable: true }}
                    className="wf-swiper wf-swiper-dark"
                  >
                    {editorialSlides.map((slide, i) => (
                      <SwiperSlide key={i}>
                        <div className="relative aspect-[16/9] sm:aspect-[21/9] max-h-[340px] w-full">
                          <Image
                            src={slide.image}
                            alt={slide.title}
                            fill
                            unoptimized
                            className="object-cover object-center"
                            priority={i === 0}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1E1A]/90 via-[#12302A]/30 to-transparent" />
                          <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 text-[#FFFFFF] max-w-xl space-y-1">
                            <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.22em] text-[#DDE6DA] block">
                              {slide.venue}
                            </span>
                            <h3 className="font-editorial font-bold text-xl sm:text-3xl leading-tight">
                              {slide.title}
                            </h3>
                            <p className="font-body-lato font-normal text-xs sm:text-sm text-[#DDE6DA]/90 hidden sm:block">
                              {slide.subtitle}
                            </p>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </section>

              {/* 8 Compact High-Contrast Service Modules */}
              <section aria-label="Full Service Breakdown" className="space-y-4 sm:space-y-5">
                {servicesData.map((service, index) => {
                  const isEven = index % 2 === 1;
                  return (
                    <article
                      key={service.id}
                      id={service.id}
                      className="twf-gold-rim-light rounded-[18px] bg-[#DDE6DA] border border-[#BACAB6] p-4 sm:p-5 lg:p-6 scroll-mt-36 shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
                        {/* Compact Framed Pinterest Photo */}
                        <div className={`lg:col-span-4 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                          <div className="relative aspect-[4/3] sm:aspect-square w-full rounded-[14px] overflow-hidden bg-[#12302A] group/img">
                            <Image
                              src={service.imageUrl}
                              alt={`${service.title} — ${service.tagline}`}
                              fill
                              unoptimized
                              sizes="(max-width: 1024px) 100vw, 320px"
                              className="object-cover object-center transition-transform duration-700 group-hover/img:scale-[1.03]"
                            />
                            <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#12302A]/90 backdrop-blur-md text-[10px] font-engraved font-bold uppercase tracking-[0.16em] text-[#DDE6DA]">
                              0{index + 1} / 0{servicesData.length}
                            </div>
                          </div>
                        </div>

                        {/* Bold Plain-English Story & 2-Col Checklist */}
                        <div className={`lg:col-span-8 space-y-3 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                          <div className="space-y-0.5">
                            <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#FF2E8A] block">
                              Service 0{index + 1}
                            </span>
                            <h3 className="font-editorial font-bold text-xl sm:text-[26px] text-[#12302A] leading-tight">
                              {service.title}
                            </h3>
                            <p className="font-editorial font-semibold italic text-[13.5px] sm:text-sm text-[#4A655D]">
                              {service.tagline}
                            </p>
                          </div>

                          <p className="font-body-lato font-normal text-[13px] sm:text-[14px] text-[#183932] leading-relaxed">
                            {service.description}
                          </p>

                          <div className="pt-2.5 border-t border-[#12302A]/15 space-y-1.5">
                            <p className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.18em] text-[#4A655D]">
                              What&apos;s Included
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                              {service.features.map((feat, fIdx) => (
                                <li
                                  key={fIdx}
                                  className="font-body-lato font-bold flex items-start gap-2 text-[12px] text-[#12302A] leading-snug"
                                >
                                  <Check className="w-3.5 h-3.5 text-[#FF2E8A] stroke-[2.5] shrink-0 mt-0.5" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-1">
                            <Button
                              href={`/contact?service=${service.id}`}
                              variant="outline"
                              size="sm"
                              className="!border-[#12302A] !text-[#12302A] hover:!bg-[#12302A] hover:!text-[#DDE6DA]"
                            >
                              <span className="font-engraved font-bold tracking-[0.1em] text-[10.5px]">
                                Book {service.title}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </section>

              {/* Compact Core Promises */}
              <section aria-label="Our Planning Guarantees" className="border-t border-[#DDE6DA]/15 pt-8 space-y-5">
                <div className="space-y-1 max-w-2xl">
                  <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#B8C9B3] block">
                    Peace of Mind Guarantee
                  </span>
                  <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#FFFFFF] leading-tight">
                    Why Families Trust Wedding Flora
                  </h2>
                  <p className="font-body-lato font-normal text-xs sm:text-sm text-[#DDE6DA]/90 leading-relaxed">
                    Hosting hundreds of loved ones across multiple events takes calm coordination. Here is how we protect your time, budget, and peace of mind.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {operationalPillars.map((pillar, pIdx) => (
                    <div
                      key={pIdx}
                      className="rounded-[16px] bg-[#DDE6DA] p-4 sm:p-5 space-y-1.5 border border-[#BACAB6]"
                    >
                      <span className="font-engraved font-bold text-[11px] text-[#FF2E8A] block">
                        0{pIdx + 1}
                      </span>
                      <h3 className="font-editorial font-bold text-lg text-[#12302A] leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="font-body-lato font-normal text-[12.5px] text-[#183932] leading-snug">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Compact 6-Step Journey */}
              <section aria-label="Wedding Planning Journey" className="border-t border-[#DDE6DA]/15 pt-8 space-y-5">
                <div className="space-y-1 max-w-xl">
                  <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#B8C9B3] block">
                    Simple 6-Step Process
                  </span>
                  <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#FFFFFF]">
                    From First Conversation to Celebration
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {processSteps.map((s) => (
                    <div
                      key={s.stepNumber}
                      className="rounded-[16px] bg-[#DDE6DA] border border-[#BACAB6] p-4 space-y-1.5"
                    >
                      <span className="font-editorial font-bold italic text-xl text-[#FF2E8A] block">
                        {s.stepNumber}
                      </span>
                      <h3 className="font-editorial font-bold text-[15px] text-[#12302A] leading-snug">
                        {s.title}
                      </h3>
                      <p className="font-body-lato font-normal text-[12px] text-[#183932] leading-snug">
                        {s.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Compact Deep Consultation Callout */}
              <section className="twf-gold-rim bg-[#0B1E1A] text-[#DDE6DA] rounded-[18px] p-6 sm:p-9 text-center space-y-3.5 border border-[#DDE6DA]/15">
                <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#B8C9B3] block">
                  Start Your Wedding Conversation
                </span>
                <h2 className="font-editorial font-bold text-2xl sm:text-4xl text-[#FFFFFF] leading-tight">
                  Let&apos;s Plan Your <span className="italic font-bold text-[#FF2E8A]">Dream Celebration</span>
                </h2>
                <p className="font-body-lato font-normal text-xs sm:text-[14px] text-[#DDE6DA] max-w-xl mx-auto leading-relaxed">
                  Tell us your tentative wedding dates, favorite cities, and guest count—and receive a clear, friendly planning roadmap from our directors.
                </p>
                <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="md"
                    className="!bg-[#FF2E8A] !text-[#FFFFFF] !border-[#FF2E8A] hover:!bg-[#DDE6DA] hover:!text-[#12302A] hover:!border-[#DDE6DA] !font-bold"
                  >
                    Book Free Consultation
                  </Button>
                  <a
                    href={cms.site.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[11px] font-engraved font-bold uppercase tracking-[0.15em] text-[#DDE6DA] hover:text-[#12302A] hover:bg-[#DDE6DA] transition-colors py-2.5 px-6 rounded-full border border-[#DDE6DA]/30"
                  >
                    <MessageCircle className="w-4 h-4 text-[#FF2E8A]" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </section>
            </main>
          </div>
        </Container>
      </div>
    </div>
  );
}
