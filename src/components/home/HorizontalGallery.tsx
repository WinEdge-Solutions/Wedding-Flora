"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";

const FEATURE_TABS = [
  {
    id: "udaipur",
    label: "Taj Lake Palace",
    eyebrow: "WATERFRONT HERITAGE • UDAIPUR",
    titleBlack: "CURATED BUYOUTS AT",
    titleRed: "LAKE PICHOLA SANCTUARIES",
    desc: "Multi-day royal boat arrivals, floating lotus mandaps, and intimate candlelit courtyard dinners orchestrated across Udaipur's lakeside palaces.",
    image: "/images/reel-2-poster.jpg",
    href: "/destinations/udaipur",
  },
  {
    id: "jaipur",
    label: "Rambagh & Forts",
    eyebrow: "ARCHITECTURAL DECOR • JAIPUR",
    titleBlack: "DESIGNED FOR",
    titleRed: "PINK CITY FORTRESSES",
    desc: "Concert-grade sangeet stages, dawn flower auctions of scented mogra, and bespoke spatial scenography honoring Rajputana proportions.",
    image: "/images/service-varmala-mandap.jpg",
    href: "/destinations/jaipur",
  },
  {
    id: "jodhpur",
    label: "Umaid Bhawan",
    eyebrow: "ROYAL BARAAT & SUFI • JODHPUR",
    titleBlack: "CHOREOGRAPHED IN",
    titleRed: "THE GOLDEN SANDSTONE CITADEL",
    desc: "Heritage rampart processions, curated folk ensembles, and unforgettable night productions beneath Mehrangarh's skyline.",
    image: "/images/hero-royal-stage.jpg",
    href: "/destinations/jodhpur",
  },
  {
    id: "services",
    label: "Turnkey Hospitality",
    eyebrow: "WHITE-GLOVE CARE • PAN-INDIA",
    titleBlack: "SINGLE-POINT",
    titleRed: "FAMILY & GUEST CONCIERGE",
    desc: "Airport tarmac welcomes, curated luxury fleets, multi-cuisine menus, and dedicated shadow directors present at every hour.",
    image: "/images/service-crystal-reception.jpg",
    href: "/services",
  },
] as const;

export function HorizontalGallery({ section }: { section?: PageSectionConfig }) {
  const cms = useCms();
  const c = section?.content;
  const limit = section?.itemLimit ?? 6;
  const panels = cms.collections.gallery.slice(0, limit);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const activeFeature = FEATURE_TABS[activeFeatureIdx] || FEATURE_TABS[0];

  const eyebrow = c?.eyebrow || "Real Wedding Productions Made By Real Curators";
  const title = c?.title || "We Curate Living Heirlooms";

  return (
    <Section variant="ivory" className="space-y-16 sm:space-y-24">
      {/* ── Band 5: Calligraphic Script Quote Interlude (TWF Parisienne Style) ── */}
      <Container size="narrow" className="text-center space-y-4">
        <div className="relative w-12 h-12 mx-auto opacity-85">
          <Image
            src={cms.site.logoEmblemUrl || "/images/logo-emblem.png"}
            alt={cms.site.name}
            fill
            className="object-contain"
          />
        </div>
        <div className="space-y-1">
          <p className="font-script text-[26px] sm:text-[30px] leading-[32px] tracking-[0.5px] text-[#000000]">
            &ldquo;{c?.subtitle || "Nothing is ever lost to us as long as we remember it"}&rdquo;
          </p>
          <p className="font-script text-[22px] sm:text-[25px] leading-[26px] tracking-[0.5px] text-[#FF3333]">
            - {cms.site.name}
          </p>
        </div>
      </Container>

      {/* ── Band 6: #F2F2F2 Rounded-20px Split Showcase Card (TWF Productions Layout) ── */}
      <Container>
        <div className="rounded-[20px] bg-[#F2F2F2] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left 50%: Clean 16:9 Showcase Frame */}
            <div className="lg:col-span-6">
              <Link
                href={activeFeature.href}
                className="block relative aspect-video w-full rounded-[16px] overflow-hidden bg-black group"
              >
                <Image
                  src={activeFeature.image}
                  alt={activeFeature.label}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
            </div>

            {/* Right 50%: Two-Tone Split Headline + Bottom Tab Switcher */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="font-serif text-[11px] uppercase tracking-[2px] text-[#838383]">
                  {activeFeature.eyebrow}
                </p>
                <h2 className="font-display text-2xl sm:text-[32px] font-light uppercase tracking-[3px] leading-[1.2] text-[#000000]">
                  {activeFeature.titleBlack}{" "}
                  <span className="text-[#FF3333] block sm:inline">{activeFeature.titleRed}</span>
                </h2>
                <p className="font-sans text-xs sm:text-[13.5px] leading-[1.7] text-[#000000]/75 max-w-lg">
                  {activeFeature.desc}
                </p>
              </div>

              {/* TWF Muted Tab Bar (0.2 inactive opacity -> black active) */}
              <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-black/10">
                {FEATURE_TABS.map((tab, i) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFeatureIdx(i)}
                    className={`text-[13px] sm:text-[14px] font-medium tracking-[0.5px] transition-colors ${
                      i === activeFeatureIdx
                        ? "text-[#000000]"
                        : "text-black/25 hover:text-black/65"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* ── Band 7: Rounded-20px Dark 3-Panel Visual Filmstrip (TWF BTS Frame) ── */}
      <Container>
        <div className="space-y-6">
          <SectionHeading eyebrow={eyebrow} title={title} className="mb-4 sm:mb-6" />

          <div className="rounded-[20px] bg-[#000000] p-4 sm:p-6">
            <Swiper
              modules={[FreeMode, Pagination]}
              freeMode={{ enabled: true, sticky: false }}
              grabCursor
              spaceBetween={16}
              slidesPerView={1.2}
              breakpoints={{
                640: { slidesPerView: 2.1, spaceBetween: 18 },
                1024: { slidesPerView: 3, spaceBetween: 20 },
              }}
              pagination={{ clickable: true }}
              className="wf-swiper-dark pb-10"
            >
              {panels.map((item) => (
                <SwiperSlide key={item.id}>
                  <Link
                    href="/gallery"
                    className="group block relative aspect-[16/10] w-full rounded-[12px] overflow-hidden bg-neutral-900"
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 85vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="trailer-content-wrap absolute inset-0" />
                    <div className="absolute bottom-3.5 left-4 right-4 text-left">
                      <p className="font-serif text-[10px] uppercase tracking-[2px] text-[#FAFAFA]/80">
                        {item.location}
                      </p>
                      <h3 className="font-serif text-[15px] uppercase tracking-[1px] text-[#FFFFFF] line-clamp-1">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </Container>
    </Section>
  );
}
