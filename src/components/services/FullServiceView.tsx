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

const processSteps = [
  {
    step: "01",
    title: "Listen & Plan",
    desc: "We learn your family traditions, ideal season, guest count, and wedding vision.",
  },
  {
    step: "02",
    title: "Book the Venue",
    desc: "We inspect properties in person and secure honest buyout contracts for you.",
  },
  {
    step: "03",
    title: "Design Every Mood",
    desc: "You review 3D decor renders, flower palettes, and lighting before anything is built.",
  },
  {
    step: "04",
    title: "Coordinate Vendors",
    desc: "Artists, sound, hospitality, hampers, and photographers align under one master plan.",
  },
  {
    step: "05",
    title: "Enjoy Stress-Free",
    desc: "Our on-site directors run every cue quietly so your family lives in the moment.",
  },
];

export function FullServiceView({ section }: { section?: PageSectionConfig }) {
  const cms = useCms();
  const servicesData = cms.collections.services;
  const operationalPillars = cms.collections.operationalPillars;
  const editorialSlides = defaultEditorialSlides;
  const c = section?.content;

  const [activeServiceId, setActiveServiceId] = useState<string>(
    servicesData[0]?.id || "planning-reccee-process"
  );
  const [currentSlide, setCurrentSlide] = useState(0);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveServiceId(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0.1 }
    );

    servicesData.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el && observerRef.current) observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [servicesData]);

  const scrollToService = (id: string) => {
    setActiveServiceId(id);
    const element = document.getElementById(id);
    if (element) {
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - 124;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full bg-[#FAFAFA] text-[#000000]">
      {/* ── Editorial Hero Banner with Multi-Font Stationery Hierarchy ── */}
      <section className="relative py-16 sm:py-24 overflow-hidden bg-[#FAFAFA] border-b border-[#E5E5E5]">
        <Container className="relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-5">
            <p className="font-engraved text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#8B8171]">
              {c?.eyebrow || "End-to-End Indian Wedding Planning · Est. Jaipur & Udaipur"}
            </p>

            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[64px] font-normal text-[#000000] leading-[1.08] tracking-[-0.01em]">
              Thoughtful Weddings,{" "}
              <span className="italic font-normal text-[#FF3333]">Effortlessly Managed.</span>
            </h1>

            <p className="font-script text-2xl sm:text-[34px] text-[#8B8171] max-w-2xl mx-auto leading-relaxed pt-1">
              &ldquo;{c?.quoteText || "Be a relaxed guest at your own celebration while we handle every detail."}&rdquo;
            </p>

            <p className="font-body-lato text-sm sm:text-base text-[#525252] leading-[1.8] max-w-2xl mx-auto font-light">
              {c?.subtitle ||
                "From booking royal palaces in Udaipur and designing floral mandaps to welcoming every guest at the airport, Wedding Flora manages all eight pillars of your wedding under one calm roof."}
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3 text-[11px] font-engraved uppercase tracking-[0.16em] text-[#000000]">
              <span className="px-4 py-1.5 rounded-full bg-[#F2F2F2] border border-[#E5E5E5]">
                8 Complete Services
              </span>
              <span className="px-4 py-1.5 rounded-full bg-[#F2F2F2] border border-[#E5E5E5]">
                Jaipur · Udaipur · Jodhpur · Goa
              </span>
              <span className="px-4 py-1.5 rounded-full bg-[#000000] text-[#F8E5C1]">
                Single Point of Contact
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Mobile Sticky Service Tabs ── */}
      <nav
        aria-label="Wedding Services Quick Navigation"
        className="lg:hidden sticky top-[74px] z-30 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-[#E5E5E5] py-3 overflow-x-auto no-scrollbar"
      >
        <div className="flex items-center gap-2.5 px-4 min-w-max">
          {servicesData.map((s, idx) => {
            const isActive = activeServiceId === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToService(s.id)}
                className={`px-4 py-1.5 rounded-full text-[11px] font-engraved whitespace-nowrap transition-colors uppercase tracking-[0.12em] ${
                  isActive
                    ? "bg-[#000000] text-[#F8E5C1] font-medium"
                    : "bg-[#F2F2F2] text-[#666666]"
                }`}
              >
                0{idx + 1} · {s.title}
              </button>
            );
          })}
        </div>
      </nav>

      {/* ── Main Two-Column Atelier Content ── */}
      <div className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
            {/* Sticky Left Index Sidebar */}
            <aside className="twf-gold-rim hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-32 self-start space-y-6 rounded-[20px] bg-[#000000] text-[#FFFFFF] p-6">
              <div className="space-y-3">
                <h2 className="font-engraved text-[11px] font-medium tracking-[0.22em] uppercase text-[#F8E5C1] pb-3 border-b border-[#FFFFFF]/15 flex items-center gap-2">
                  <Sparkles size={12} className="text-[#FF3333]" />
                  <span>Wedding Services Menu</span>
                </h2>

                <ul className="space-y-1 font-body-lato text-xs">
                  {servicesData.map((s, idx) => {
                    const isActive = activeServiceId === s.id;
                    return (
                      <li key={s.id}>
                        <button
                          type="button"
                          onClick={() => scrollToService(s.id)}
                          className={`w-full text-left py-2.5 px-3 rounded-xl transition-colors flex items-baseline gap-2.5 ${
                            isActive
                              ? "bg-[#FAFAFA] text-[#000000] font-bold"
                              : "text-[#FFFFFF]/75 hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/10"
                          }`}
                        >
                          <span
                            className={`text-[10px] font-engraved ${
                              isActive ? "text-[#FF3333]" : "text-[#F8E5C1]"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span className="truncate">{s.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#FFFFFF]/15 space-y-3">
                <p className="font-engraved text-[10px] uppercase tracking-[0.22em] text-[#F8E5C1]">
                  Speak With Our Planners
                </p>
                <p className="font-body-lato text-xs text-[#FFFFFF]/70 leading-relaxed">
                  Share your dates and guest count for a tailored planning proposal.
                </p>
                <div className="space-y-2 pt-1">
                  <a
                    href={cms.site.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-full bg-[#FF3333] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] transition-colors flex items-center justify-center gap-2 text-[11px] font-engraved uppercase tracking-[0.14em]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Concierge</span>
                  </a>
                  <a
                    href={`tel:${cms.site.contact.phone.replace(/[^0-9+]/g, "")}`}
                    className="w-full py-2 px-4 rounded-full border border-[#FFFFFF]/25 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] transition-colors flex items-center justify-center gap-2 text-[11px] font-body-lato"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#FF3333]" />
                    <span>{cms.site.contact.phone}</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Editorial Showcase & Services */}
            <main className="lg:col-span-8 xl:col-span-9 space-y-16 sm:space-y-20">
              {/* Visual Moodboard Carousel */}
              <section aria-label="Curated Wedding Inspiration Highlights" className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-engraved text-[10.5px] uppercase tracking-[0.24em] text-[#8B8171] block">
                      Real Atmosphere &amp; Details
                    </span>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-[#000000]">
                      What Every Celebration Feels Like
                    </h2>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs text-[#838383]">
                    <span className="font-engraved tracking-[0.22em] text-[11px] text-[#000000]">
                      0{currentSlide + 1} / 0{editorialSlides.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => swiperRef.current?.slidePrev()}
                      className="w-9 h-9 rounded-full border border-[#E0E0E0] hover:border-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] text-[#000000] flex items-center justify-center transition-colors"
                      aria-label="Previous wedding inspiration slide"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => swiperRef.current?.slideNext()}
                      className="w-9 h-9 rounded-full border border-[#E0E0E0] hover:border-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] text-[#000000] flex items-center justify-center transition-colors"
                      aria-label="Next wedding inspiration slide"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="twf-gold-rim-light relative rounded-[20px] overflow-hidden bg-[#000000]">
                  <Swiper
                    modules={[Autoplay, Pagination]}
                    onSwiper={(sw) => {
                      swiperRef.current = sw;
                    }}
                    onSlideChange={(sw) => setCurrentSlide(sw.activeIndex)}
                    autoplay={{ delay: 5000, disableOnInteraction: true }}
                    pagination={{ clickable: true }}
                    className="wf-swiper"
                  >
                    {editorialSlides.map((slide, i) => (
                      <SwiperSlide key={i}>
                        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full">
                          <Image
                            src={slide.image}
                            alt={slide.title}
                            fill
                            unoptimized
                            className="object-cover object-center"
                            priority={i === 0}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/85 via-[#000000]/20 to-transparent" />
                          <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 text-[#FFFFFF] max-w-xl space-y-1.5">
                            <span className="font-engraved text-[10px] uppercase tracking-[0.24em] text-[#F8E5C1] block">
                              {slide.venue}
                            </span>
                            <h3 className="font-editorial text-2xl sm:text-4xl font-normal leading-tight">
                              {slide.title}
                            </h3>
                            <p className="font-body-lato text-xs sm:text-sm text-[#FFFFFF]/85 hidden sm:block font-light">
                              {slide.subtitle}
                            </p>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </section>

              {/* 8 Curated Service Modules with Natural Portrait Pinterest Photography */}
              <section aria-label="Full Service Breakdown" className="space-y-10 sm:space-y-14">
                {servicesData.map((service, index) => {
                  const isEven = index % 2 === 1;
                  return (
                    <article
                      key={service.id}
                      id={service.id}
                      className="twf-gold-rim-light rounded-[20px] bg-[#FFFFFF] border border-[#EAEAEA] p-5 sm:p-8 lg:p-10 scroll-mt-32 shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                        {/* Pinterest Portrait Photo Frame */}
                        <div className={`lg:col-span-5 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                          <div className="relative aspect-[4/5] w-full rounded-[16px] overflow-hidden bg-[#F2F2F2] group/img">
                            <Image
                              src={service.imageUrl}
                              alt={`${service.title} — ${service.tagline}`}
                              fill
                              unoptimized
                              sizes="(max-width: 1024px) 100vw, 420px"
                              className="object-cover object-center transition-transform duration-700 group-hover/img:scale-[1.03]"
                            />
                            <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-engraved uppercase tracking-[0.18em] text-[#F8E5C1]">
                              0{index + 1} / 0{servicesData.length}
                            </div>
                          </div>
                        </div>

                        {/* Clear SEO-Friendly Story & Deliverables */}
                        <div className={`lg:col-span-7 space-y-4 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                          <div className="space-y-1.5">
                            <span className="font-engraved text-[10.5px] uppercase tracking-[0.22em] text-[#FF3333] block">
                              Service 0{index + 1}
                            </span>
                            <h3 className="font-editorial text-2xl sm:text-4xl font-normal text-[#000000] leading-[1.15]">
                              {service.title}
                            </h3>
                            <p className="font-editorial italic text-sm sm:text-base text-[#8B8171]">
                              {service.tagline}
                            </p>
                          </div>

                          <p className="font-body-lato text-sm sm:text-[15px] text-[#404040] leading-[1.75] font-light">
                            {service.description}
                          </p>

                          <div className="pt-3 border-t border-[#EAEAEA] space-y-2.5">
                            <p className="font-engraved text-[10px] uppercase tracking-[0.2em] text-[#838383]">
                              What&apos;s Included
                            </p>
                            <ul className="space-y-2">
                              {service.features.map((feat, fIdx) => (
                                <li
                                  key={fIdx}
                                  className="font-body-lato flex items-start gap-2.5 text-xs sm:text-[13.5px] text-[#1A1A1A] leading-relaxed"
                                >
                                  <Check className="w-4 h-4 text-[#FF3333] shrink-0 mt-0.5" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-3">
                            <Button
                              href={`/contact?service=${service.id}`}
                              variant="outline"
                              size="sm"
                            >
                              <span className="font-engraved tracking-[0.1em] text-[11px]">
                                Book {service.title}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 ml-2" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </section>

              {/* Core Promises */}
              <section aria-label="Our Planning Guarantees" className="border-t border-[#E5E5E5] pt-12 space-y-7">
                <div className="space-y-2 max-w-2xl">
                  <span className="font-engraved text-[11px] uppercase tracking-[0.22em] text-[#8B8171] block">
                    Peace of Mind Guarantee
                  </span>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#000000] leading-tight">
                    Why Families Trust Wedding Flora
                  </h2>
                  <p className="font-body-lato text-sm sm:text-base text-[#525252] leading-relaxed font-light">
                    Hosting hundreds of loved ones across multiple events takes calm coordination. Here is how we protect your time, budget, and peace of mind.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {operationalPillars.map((pillar, pIdx) => (
                    <div
                      key={pIdx}
                      className="rounded-[20px] bg-[#F2F2F2] p-6 space-y-2.5 border border-[#E8E8E8]"
                    >
                      <span className="font-engraved text-xs text-[#FF3333] block">
                        0{pIdx + 1}
                      </span>
                      <h3 className="font-editorial text-xl font-medium text-[#000000]">
                        {pillar.title}
                      </h3>
                      <p className="font-body-lato text-xs sm:text-[13px] text-[#555555] leading-relaxed font-light">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5-Step Journey */}
              <section aria-label="Wedding Planning Journey" className="border-t border-[#E5E5E5] pt-12 space-y-7">
                <div className="space-y-2 max-w-xl">
                  <span className="font-engraved text-[11px] uppercase tracking-[0.22em] text-[#8B8171] block">
                    Simple 5-Step Process
                  </span>
                  <h2 className="font-editorial text-3xl font-normal text-[#000000]">
                    From First Call to Vidaai
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {processSteps.map((s, idx) => (
                    <div
                      key={idx}
                      className="rounded-[20px] bg-[#FFFFFF] border border-[#EAEAEA] p-5 space-y-2"
                    >
                      <span className="font-editorial italic text-2xl text-[#FF3333] block">
                        {s.step}
                      </span>
                      <h3 className="font-editorial text-base font-semibold text-[#000000]">
                        {s.title}
                      </h3>
                      <p className="font-body-lato text-xs text-[#555555] leading-relaxed font-light">
                        {s.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Black Consultation Callout */}
              <section className="twf-gold-rim bg-[#000000] text-[#FFFFFF] rounded-[20px] p-8 sm:p-14 text-center space-y-5">
                <span className="font-engraved text-[11px] uppercase tracking-[0.24em] text-[#F8E5C1] block">
                  Start Your Wedding Conversation
                </span>
                <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#FFFFFF] leading-tight">
                  Let&apos;s Plan Your <span className="italic text-[#F8E5C1]">Dream Celebration</span>
                </h2>
                <p className="font-body-lato text-sm sm:text-base text-[#FFFFFF]/75 max-w-xl mx-auto leading-relaxed font-light">
                  Tell us your tentative wedding dates, favorite cities, and guest count—and receive a clear, friendly planning roadmap from our directors.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    className="!bg-[#FF3333] !text-[#FFFFFF] !border-[#FF3333] hover:!bg-[#FFFFFF] hover:!text-[#000000]"
                  >
                    Book Free Consultation
                  </Button>
                  <a
                    href={cms.site.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-engraved uppercase tracking-[0.16em] text-[#FFFFFF] hover:text-[#000000] hover:bg-[#FFFFFF] transition-colors py-3 px-7 rounded-full border border-[#FFFFFF]/25"
                  >
                    <MessageCircle className="w-4 h-4 text-[#FF3333]" />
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
