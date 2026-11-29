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
  PhoneCall,
  MessageCircle,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

const defaultEditorialSlides = [
  {
    image: "/images/service-varmala-mandap.jpg",
    title: "Vedic Mandap Under Starlit Aravali Skies",
    subtitle: "Seasonal floral geometry composed at dawn around sacred fire staging",
    venue: "Udaipur Waterfront Palace",
  },
  {
    image: "/images/service-sangeet-dance.jpg",
    title: "Concert-Grade Sangeet Productions",
    subtitle: "Architectural acoustics, warm stage wash lighting, and seamless transitions",
    venue: "Jaipur Heritage Fortress",
  },
  {
    image: "/images/destinations/hotels/rambagh-palace.webp",
    title: "Full Palace Buyouts & Estates",
    subtitle: "Turnkey venue acquisition, private room blocks, and airport transfers",
    venue: "Rambagh Palace, Jaipur",
  },
  {
    image: "/images/service-crystal-reception.jpg",
    title: "Candlelit Reception Scenography",
    subtitle: "Handcrafted glassware, linen tablescapes, and synchronized white-glove dining",
    venue: "Jodhpur Sandstone Haveli",
  },
  {
    image: "/images/destinations/hotels/fairmont-jaipur.webp",
    title: "Grand Courtyard Celebrations",
    subtitle: "Traditional Baraat processions, folk ensembles, and intimate evening galas",
    venue: "Fairmont, Jaipur",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Vision Alignment",
    desc: "We listen closely to your family traditions, preferred season, and aesthetic sensibilities.",
  },
  {
    step: "02",
    title: "Venue Procurement",
    desc: "Direct commercial sourcing of heritage palaces and exclusive buyout sanctuaries.",
  },
  {
    step: "03",
    title: "Spatial & Floral Design",
    desc: "Bespoke 3D architectural moodboards, candlelit acoustics, and fresh seasonal botanicals.",
  },
  {
    step: "04",
    title: "Curation & Production",
    desc: "Coordinating sound engineering, culinary menus, hospitality desks, and artist bookings.",
  },
  {
    step: "05",
    title: "Unhurried Day-Of Execution",
    desc: "Dedicated directors quietly managing every cue so your family stays fully present.",
  },
];

export function FullServiceView({ section }: { section?: PageSectionConfig }) {
  const cms = useCms();
  const servicesData = cms.collections.services;
  const operationalPillars = cms.collections.operationalPillars;
  const editorialSlides =
    cms.collections.editorialSlides.length > 0
      ? cms.collections.editorialSlides
      : defaultEditorialSlides;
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
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - 92;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full bg-[#FAFAFA] text-[#000000]">
      {/* Top Hero */}
      <section className="relative py-16 sm:py-24 overflow-hidden bg-[#FAFAFA] border-b border-[#E0E0E0]">
        <Container className="relative z-10 text-center">
          <div className="max-w-3xl mx-auto space-y-5">
            <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#8B8171] font-medium">
              {c?.eyebrow || "Turnkey Wedding Architecture & Management"}
            </p>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-light uppercase tracking-[3px] text-[#000000] leading-[1.12]">
              {c?.title || "Full-Service Wedding Atelier"}
            </h1>

            <p className="font-script text-2xl sm:text-4xl text-[#FF3333] max-w-2xl mx-auto leading-relaxed">
              &ldquo;{c?.quoteText || "While you soak in every fleeting moment, we quietly hold everything else together."}&rdquo;
            </p>

            <p className="font-sans text-sm sm:text-base text-[#838383] leading-[1.75] max-w-2xl mx-auto">
              {c?.subtitle ||
                "We operate on a singular turnkey mandate — serving as your dedicated architectural, hospitality, and logistical team from first site inspection to final farewell."}
            </p>

            <div className="pt-3 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-[11px] font-sans uppercase tracking-[0.18em] text-[#838383]">
              <span>Single Point Mandate</span>
              <span className="text-[#FF3333]">·</span>
              <span>Dedicated Shadow Brigade</span>
              <span className="text-[#FF3333]">·</span>
              <span>Rajasthan &amp; Destination Estates</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Mobile Sticky Services Quick-Scroller */}
      <nav
        aria-label="Services Navigation"
        className="lg:hidden sticky top-[58px] z-30 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-[#E0E0E0] py-3 overflow-x-auto no-scrollbar"
      >
        <div className="flex items-center gap-3 px-4 min-w-max">
          {servicesData.map((s, idx) => {
            const isActive = activeServiceId === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => scrollToService(s.id)}
                className={`px-4 py-1.5 rounded-full text-[11px] whitespace-nowrap transition-colors uppercase tracking-[0.12em] ${
                  isActive
                    ? "bg-[#000000] text-[#FFFFFF] font-medium"
                    : "bg-[#F2F2F2] text-[#838383]"
                }`}
              >
                0{idx + 1}. {s.title}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Two-Column Editorial Layout */}
      <div className="py-12 sm:py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
            {/* Sticky Left Index */}
            <aside className="twf-gold-rim hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24 self-start space-y-6 rounded-[20px] bg-[#000000] text-[#FFFFFF] p-6">
              <div className="space-y-3">
                <h2 className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-[#F8E5C1] pb-3 border-b border-[#FFFFFF]/15">
                  Eight Atelier Suites
                </h2>

                <ul className="space-y-1 font-sans text-xs">
                  {servicesData.map((s, idx) => {
                    const isActive = activeServiceId === s.id;
                    return (
                      <li key={s.id}>
                        <button
                          type="button"
                          onClick={() => scrollToService(s.id)}
                          className={`w-full text-left py-2 px-3 rounded-lg transition-colors flex items-baseline gap-2.5 ${
                            isActive
                              ? "bg-[#FAFAFA] text-[#000000] font-medium"
                              : "text-[#FFFFFF]/70 hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/10"
                          }`}
                        >
                          <span className={`text-[10px] font-serif italic ${isActive ? "text-[#FF3333]" : "text-[#F8E5C1]"}`}>
                            {idx < 9 ? `0${idx + 1}` : idx + 1}
                          </span>
                          <span className="truncate">{s.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#FFFFFF]/15 space-y-3">
                <p className="text-[10px] uppercase font-medium tracking-[0.22em] text-[#F8E5C1]">
                  Direct Concierge
                </p>
                <p className="text-xs text-[#FFFFFF]/65 leading-relaxed">
                  Consult privately with our principal wedding architects.
                </p>
                <div className="space-y-2 pt-1">
                  <a
                    href={cms.site.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-full bg-[#FF3333] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] transition-colors flex items-center justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Concierge</span>
                  </a>
                  <a
                    href={`tel:${cms.site.contact.phone.replace(/[^0-9+]/g, "")}`}
                    className="w-full py-2 px-4 rounded-full border border-[#FFFFFF]/25 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#000000] transition-colors flex items-center justify-center gap-2 text-[11px]"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#FF3333]" />
                    <span>{cms.site.contact.phone}</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Main Editorial Content */}
            <main className="lg:col-span-8 xl:col-span-9 space-y-16 sm:space-y-20">
              {/* Operational Pillars */}
              <div className="space-y-8 border-b border-[#E0E0E0] pb-12">
                <div className="space-y-3 max-w-2xl">
                  <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#8B8171] font-medium block">
                    Turnkey Ethos
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-light uppercase tracking-[2px] text-[#000000] leading-tight">
                    Be an Honored Guest at Your Own Celebration
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-[#838383] leading-relaxed">
                    Multi-day celebrations span dozens of specialists, heritage permissions, and hundreds of arriving guests. We hold every logistical thread quietly behind the scenes.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 pt-2">
                  {operationalPillars.map((pillar, pIdx) => (
                    <div key={pIdx} className="rounded-[20px] bg-[#F2F2F2] p-6 space-y-2">
                      <span className="text-[11px] font-serif italic text-[#FF3333] block">
                        0{pIdx + 1}
                      </span>
                      <h4 className="font-serif text-lg font-light uppercase tracking-[1px] text-[#000000]">
                        {pillar.title}
                      </h4>
                      <p className="font-sans text-xs text-[#838383] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Swiper Visual Showcase */}
              <div className="space-y-4">
                <div className="relative rounded-[20px] overflow-hidden bg-[#000000]">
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
                        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full">
                          <Image
                            src={slide.image}
                            alt={slide.title}
                            fill
                            className="object-cover"
                            priority={i === 0}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/85 via-[#000000]/25 to-transparent" />
                          <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 text-[#FFFFFF] max-w-xl space-y-1">
                            <span className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#F8E5C1] block">
                              {slide.venue}
                            </span>
                            <h3 className="font-serif text-xl sm:text-3xl font-light uppercase tracking-[1.5px]">
                              {slide.title}
                            </h3>
                            <p className="font-sans text-xs sm:text-sm text-[#FFFFFF]/75 hidden sm:block">
                              {slide.subtitle}
                            </p>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>

                <div className="flex items-center justify-between text-xs text-[#838383]">
                  <span className="uppercase tracking-[0.22em] text-[10.5px]">
                    0{currentSlide + 1} / 0{editorialSlides.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => swiperRef.current?.slidePrev()}
                      className="w-9 h-9 rounded-full border border-[#E0E0E0] hover:border-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] text-[#000000] flex items-center justify-center transition-colors"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => swiperRef.current?.slideNext()}
                      className="w-9 h-9 rounded-full border border-[#E0E0E0] hover:border-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] text-[#000000] flex items-center justify-center transition-colors"
                      aria-label="Next slide"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Comprehensive Service Modules */}
              <div className="space-y-12 sm:space-y-16">
                {servicesData.map((service, index) => {
                  const isEven = index % 2 === 1;
                  return (
                    <article
                      key={service.id}
                      id={service.id}
                      className="rounded-[20px] bg-[#F2F2F2] p-6 sm:p-10 scroll-mt-28"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                        <div className={`lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                          <div className="relative aspect-[16/10] rounded-[20px] overflow-hidden bg-[#000000] group/img">
                            <Image
                              src={service.imageUrl}
                              alt={service.title}
                              fill
                              className="object-cover object-center transition-transform duration-700 group-hover/img:scale-[1.03]"
                            />
                          </div>
                        </div>

                        <div className={`lg:col-span-5 space-y-4 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                          <div>
                            <span className="text-[11px] font-sans uppercase tracking-[0.22em] text-[#FF3333] font-medium block mb-1">
                              Suite 0{index + 1} · {service.tagline}
                            </span>
                            <h3 className="font-serif text-2xl sm:text-3xl font-light uppercase tracking-[1.5px] text-[#000000] leading-snug">
                              {service.title}
                            </h3>
                          </div>

                          <p className="font-sans text-xs sm:text-sm text-[#838383] leading-relaxed">
                            {service.description}
                          </p>

                          <ul className="space-y-2 pt-2 border-t border-[#E0E0E0]">
                            {service.features.map((feat, fIdx) => (
                              <li
                                key={fIdx}
                                className="flex items-start gap-2.5 text-xs text-[#000000]/80 leading-relaxed"
                              >
                                <span className="text-[#FF3333] font-bold shrink-0">—</span>
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="pt-2">
                            <Button
                              href={`/contact?service=${service.id}`}
                              variant="outline"
                              size="sm"
                            >
                              <span>Enquire for {service.title}</span>
                              <ArrowRight className="w-3.5 h-3.5 ml-2" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* 5-Step Process Roadmap */}
              <div className="border-t border-[#E0E0E0] pt-12 space-y-8">
                <div className="space-y-2 max-w-xl">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#8B8171] font-medium block">
                    The Process
                  </span>
                  <h3 className="font-serif text-3xl font-light uppercase tracking-[2px] text-[#000000]">
                    How Every Season Unfolds
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {processSteps.map((s, idx) => (
                    <div key={idx} className="rounded-[20px] bg-[#F2F2F2] p-5 space-y-2">
                      <span className="font-serif italic text-xl text-[#FF3333] block">
                        {s.step}
                      </span>
                      <h4 className="font-serif text-base font-medium text-[#000000]">
                        {s.title}
                      </h4>
                      <p className="font-sans text-xs text-[#838383] leading-relaxed">{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Black Consultation Callout */}
              <div className="twf-gold-rim bg-[#000000] text-[#FFFFFF] rounded-[20px] p-8 sm:p-14 text-center space-y-5">
                <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#FF3333] block">
                  Private Consultation
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-light uppercase tracking-[3px] text-[#F8E5C1] leading-tight">
                  Let&apos;s Talk About Your Wedding
                </h3>
                <p className="font-sans text-sm text-[#FFFFFF]/75 max-w-xl mx-auto leading-relaxed">
                  Share your envisioned season, venue preferences, and guest scale for a personal consultation with our directors.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button
                    href="/contact"
                    variant="primary"
                    size="lg"
                    className="!bg-[#FF3333] !text-[#FFFFFF] !border-[#FF3333] hover:!bg-[#FFFFFF] hover:!text-[#000000]"
                  >
                    Schedule Consultation
                  </Button>
                  <a
                    href={cms.site.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-medium text-[#FFFFFF] hover:text-[#000000] hover:bg-[#FFFFFF] transition-colors py-3 px-7 rounded-full border border-[#FFFFFF]/25"
                  >
                    <MessageCircle className="w-4 h-4 text-[#FF3333]" />
                    <span>WhatsApp Concierge</span>
                  </a>
                </div>
              </div>
            </main>
          </div>
        </Container>
      </div>
    </div>
  );
}
