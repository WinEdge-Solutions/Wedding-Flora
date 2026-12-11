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
      {/* ── Compact Editorial Hero Banner with Bold Hierarchy ── */}
      <section className="relative py-8 sm:py-11 overflow-hidden bg-[#FAFAFA] border-b border-[#E5E5E5]">
        <Container className="relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-3">
            <p className="font-engraved font-bold text-[10.5px] sm:text-xs uppercase tracking-[0.24em] text-[#736755]">
              {c?.eyebrow || "End-to-End Indian Wedding Planning · Est. Jaipur & Udaipur"}
            </p>

            <h1 className="font-editorial font-bold text-3xl sm:text-5xl lg:text-[52px] text-[#000000] leading-[1.08] tracking-tight">
              Thoughtful Weddings,{" "}
              <span className="italic font-bold text-[#FF3333]">Effortlessly Managed.</span>
            </h1>

            <p className="font-script text-2xl sm:text-[28px] text-[#6E6352] max-w-2xl mx-auto leading-snug">
              &ldquo;{c?.quoteText || "Be a relaxed guest at your own celebration while we handle every detail."}&rdquo;
            </p>

            <p className="font-body-lato font-normal text-sm sm:text-[15px] text-[#262626] leading-relaxed max-w-2xl mx-auto">
              {c?.subtitle ||
                "From booking royal palaces in Udaipur and designing floral mandaps to welcoming every guest at the airport, Wedding Flora manages all eight pillars of your wedding under one calm roof."}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-[10px] font-engraved font-bold uppercase tracking-[0.16em] text-[#000000]">
              <span className="px-3.5 py-1 rounded-full bg-[#EFEFEF] border border-[#DFDFDF]">
                8 Complete Services
              </span>
              <span className="px-3.5 py-1 rounded-full bg-[#EFEFEF] border border-[#DFDFDF]">
                Jaipur · Udaipur · Jodhpur · Goa
              </span>
              <span className="px-3.5 py-1 rounded-full bg-[#000000] text-[#F8E5C1]">
                Single Point of Contact
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Mobile Sticky Service Tabs ── */}
      <nav
        aria-label="Wedding Services Quick Navigation"
        className="lg:hidden sticky top-[81px] z-30 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-[#E5E5E5] py-2.5 overflow-x-auto no-scrollbar"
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
                    ? "bg-[#000000] text-[#F8E5C1]"
                    : "bg-[#EFEFEF] text-[#333333]"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-10 items-start">
            {/* Sticky Left Index Sidebar */}
            <aside className="twf-gold-rim hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-28 self-start space-y-4 rounded-[18px] bg-[#000000] text-[#FFFFFF] p-5">
              <div className="space-y-2.5">
                <h2 className="font-engraved text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#F8E5C1] pb-2.5 border-b border-[#FFFFFF]/15 flex items-center gap-2">
                  <Sparkles size={12} className="text-[#FF3333]" />
                  <span>Wedding Services Menu</span>
                </h2>

                <ul className="space-y-0.5 font-body-lato text-xs">
                  {servicesData.map((s, idx) => {
                    const isActive = activeServiceId === s.id;
                    return (
                      <li key={s.id}>
                        <button
                          type="button"
                          onClick={() => scrollToService(s.id)}
                          className={`w-full text-left py-2 px-2.5 rounded-lg transition-colors flex items-baseline gap-2 ${
                            isActive
                              ? "bg-[#FAFAFA] text-[#000000] font-bold"
                              : "text-[#FFFFFF]/80 font-normal hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/10"
                          }`}
                        >
                          <span
                            className={`text-[10px] font-engraved font-bold ${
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

              <div className="pt-3 border-t border-[#FFFFFF]/15 space-y-2.5">
                <p className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#F8E5C1]">
                  Speak With Our Planners
                </p>
                <p className="font-body-lato text-xs text-[#E5E5E5] leading-snug">
                  Share your dates and guest count for a tailored planning proposal.
                </p>
                <div className="space-y-1.5 pt-0.5">
                  <a
                    href={cms.site.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-4 rounded-full bg-[#FF3333] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] transition-colors flex items-center justify-center gap-2 text-[10.5px] font-engraved font-bold uppercase tracking-[0.14em]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Concierge</span>
                  </a>
                  <a
                    href={`tel:${cms.site.contact.phone.replace(/[^0-9+]/g, "")}`}
                    className="w-full py-1.5 px-4 rounded-full border border-[#FFFFFF]/30 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] transition-colors flex items-center justify-center gap-2 text-[11px] font-body-lato font-bold"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#FF3333]" />
                    <span>{cms.site.contact.phone}</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Editorial Showcase & Services */}
            <main className="lg:col-span-8 xl:col-span-9 space-y-9 sm:space-y-11">
              {/* Compact Visual Moodboard Carousel */}
              <section aria-label="Curated Wedding Inspiration Highlights" className="space-y-3">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.22em] text-[#736755] block">
                      Real Atmosphere &amp; Details
                    </span>
                    <h2 className="font-editorial font-bold text-xl sm:text-2xl text-[#000000]">
                      What Every Celebration Feels Like
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-engraved font-bold tracking-[0.2em] text-[10.5px] text-[#000000]">
                      0{currentSlide + 1} / 0{editorialSlides.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => swiperRef.current?.slidePrev()}
                      className="w-8 h-8 rounded-full border border-[#D4D4D4] hover:border-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] text-[#000000] flex items-center justify-center transition-colors"
                      aria-label="Previous wedding inspiration slide"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => swiperRef.current?.slideNext()}
                      className="w-8 h-8 rounded-full border border-[#D4D4D4] hover:border-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] text-[#000000] flex items-center justify-center transition-colors"
                      aria-label="Next wedding inspiration slide"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="twf-gold-rim-light relative rounded-[18px] overflow-hidden bg-[#000000]">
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
                        <div className="relative aspect-[16/9] sm:aspect-[21/9] max-h-[340px] w-full">
                          <Image
                            src={slide.image}
                            alt={slide.title}
                            fill
                            unoptimized
                            className="object-cover object-center"
                            priority={i === 0}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/85 via-[#000000]/25 to-transparent" />
                          <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 text-[#FFFFFF] max-w-xl space-y-1">
                            <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.22em] text-[#F8E5C1] block">
                              {slide.venue}
                            </span>
                            <h3 className="font-editorial font-bold text-xl sm:text-3xl leading-tight">
                              {slide.title}
                            </h3>
                            <p className="font-body-lato font-normal text-xs sm:text-sm text-[#FFFFFF]/90 hidden sm:block">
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
                      className="twf-gold-rim-light rounded-[18px] bg-[#FFFFFF] border border-[#E5E5E5] p-4 sm:p-5 lg:p-6 scroll-mt-28 shadow-[0_6px_20px_rgba(0,0,0,0.03)]"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
                        {/* Compact Framed Pinterest Photo */}
                        <div className={`lg:col-span-4 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                          <div className="relative aspect-[4/3] sm:aspect-square w-full rounded-[14px] overflow-hidden bg-[#F2F2F2] group/img">
                            <Image
                              src={service.imageUrl}
                              alt={`${service.title} — ${service.tagline}`}
                              fill
                              unoptimized
                              sizes="(max-width: 1024px) 100vw, 320px"
                              className="object-cover object-center transition-transform duration-700 group-hover/img:scale-[1.03]"
                            />
                            <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-engraved font-bold uppercase tracking-[0.16em] text-[#F8E5C1]">
                              0{index + 1} / 0{servicesData.length}
                            </div>
                          </div>
                        </div>

                        {/* Bold Plain-English Story & 2-Col Checklist */}
                        <div className={`lg:col-span-8 space-y-3 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                          <div className="space-y-0.5">
                            <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#FF3333] block">
                              Service 0{index + 1}
                            </span>
                            <h3 className="font-editorial font-bold text-xl sm:text-[26px] text-[#000000] leading-tight">
                              {service.title}
                            </h3>
                            <p className="font-editorial font-semibold italic text-[13.5px] sm:text-sm text-[#6E6352]">
                              {service.tagline}
                            </p>
                          </div>

                          <p className="font-body-lato font-normal text-[13px] sm:text-[14px] text-[#262626] leading-relaxed">
                            {service.description}
                          </p>

                          <div className="pt-2.5 border-t border-[#EAEAEA] space-y-1.5">
                            <p className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.18em] text-[#555555]">
                              What&apos;s Included
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                              {service.features.map((feat, fIdx) => (
                                <li
                                  key={fIdx}
                                  className="font-body-lato font-bold flex items-start gap-2 text-[12px] text-[#171717] leading-snug"
                                >
                                  <Check className="w-3.5 h-3.5 text-[#FF3333] stroke-[2.5] shrink-0 mt-0.5" />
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
              <section aria-label="Our Planning Guarantees" className="border-t border-[#E5E5E5] pt-8 space-y-5">
                <div className="space-y-1 max-w-2xl">
                  <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#736755] block">
                    Peace of Mind Guarantee
                  </span>
                  <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#000000] leading-tight">
                    Why Families Trust Wedding Flora
                  </h2>
                  <p className="font-body-lato font-normal text-xs sm:text-sm text-[#333333] leading-relaxed">
                    Hosting hundreds of loved ones across multiple events takes calm coordination. Here is how we protect your time, budget, and peace of mind.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {operationalPillars.map((pillar, pIdx) => (
                    <div
                      key={pIdx}
                      className="rounded-[16px] bg-[#F2F2F2] p-4 sm:p-5 space-y-1.5 border border-[#E4E4E4]"
                    >
                      <span className="font-engraved font-bold text-[11px] text-[#FF3333] block">
                        0{pIdx + 1}
                      </span>
                      <h3 className="font-editorial font-bold text-lg text-[#000000] leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="font-body-lato font-normal text-[12.5px] text-[#2B2B2B] leading-snug">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Compact 5-Step Journey */}
              <section aria-label="Wedding Planning Journey" className="border-t border-[#E5E5E5] pt-8 space-y-5">
                <div className="space-y-1 max-w-xl">
                  <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#736755] block">
                    Simple 5-Step Process
                  </span>
                  <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#000000]">
                    From First Call to Vidaai
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {processSteps.map((s, idx) => (
                    <div
                      key={idx}
                      className="rounded-[16px] bg-[#FFFFFF] border border-[#E5E5E5] p-4 space-y-1.5"
                    >
                      <span className="font-editorial font-bold italic text-xl text-[#FF3333] block">
                        {s.step}
                      </span>
                      <h3 className="font-editorial font-bold text-[15px] text-[#000000] leading-snug">
                        {s.title}
                      </h3>
                      <p className="font-body-lato font-normal text-[12px] text-[#2B2B2B] leading-snug">
                        {s.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Compact Black Consultation Callout */}
              <section className="twf-gold-rim bg-[#000000] text-[#FFFFFF] rounded-[18px] p-6 sm:p-9 text-center space-y-3.5">
                <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#F8E5C1] block">
                  Start Your Wedding Conversation
                </span>
                <h2 className="font-editorial font-bold text-2xl sm:text-4xl text-[#FFFFFF] leading-tight">
                  Let&apos;s Plan Your <span className="italic font-bold text-[#F8E5C1]">Dream Celebration</span>
                </h2>
                <p className="font-body-lato font-normal text-xs sm:text-[14px] text-[#E8E8E8] max-w-xl mx-auto leading-relaxed">
                  Tell us your tentative wedding dates, favorite cities, and guest count—and receive a clear, friendly planning roadmap from our directors.
                </p>
                <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="md"
                    className="!bg-[#FF3333] !text-[#FFFFFF] !border-[#FF3333] hover:!bg-[#FFFFFF] hover:!text-[#000000] !font-bold"
                  >
                    Book Free Consultation
                  </Button>
                  <a
                    href={cms.site.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[11px] font-engraved font-bold uppercase tracking-[0.15em] text-[#FFFFFF] hover:text-[#000000] hover:bg-[#FFFFFF] transition-colors py-2.5 px-6 rounded-full border border-[#FFFFFF]/30"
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
