"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";
import { ChevronLeft, ChevronRight } from "lucide-react";

const frameRatios = ["aspect-[4/5]", "aspect-[4/3]", "aspect-[3/4]"] as const;

export function HorizontalGallery({ section }: { section?: PageSectionConfig }) {
  const cms = useCms();
  const c = section?.content;
  const limit = section?.itemLimit ?? 6;
  const panels = cms.collections.gallery.slice(0, limit);
  const bgVariant = section?.bgVariant ?? "ivory";
  const isCharcoal = bgVariant === "charcoal";
  const isGridMode =
    section?.layout === "grid-2" ||
    section?.layout === "grid-3" ||
    section?.layout === "grid-4";

  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const eyebrow = c?.eyebrow || "Visual Monographs";
  const title = c?.title || "Frames From Our Seasons";
  const subtitle = c?.subtitle || "Drag or scroll sideways to browse curated frames →";

  if (isGridMode) {
    const cols =
      section?.columns ??
      (section?.layout === "grid-4" ? 4 : section?.layout === "grid-2" ? 2 : 3);
    const gridClass =
      cols === 4
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        : cols === 2
          ? "grid-cols-1 sm:grid-cols-2"
          : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

    return (
      <Section variant={bgVariant}>
        <Container>
          <SectionHeading eyebrow={eyebrow} title={title} light={isCharcoal} />
          <div className={`grid ${gridClass} gap-6 sm:gap-8`}>
            {panels.map((item) => (
              <div key={item.id} className="group space-y-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] bg-[#EDE8DF]">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-0.5">
                  <p
                    className={`font-sans text-[10px] uppercase tracking-[0.24em] font-medium ${
                      isCharcoal ? "text-[#B5A48B]" : "text-[#6E5F46]"
                    }`}
                  >
                    {item.category} · {item.year}
                  </p>
                  <h3
                    className={`font-serif text-lg font-normal ${
                      isCharcoal ? "text-[#F5F0E8]" : "text-[#1C1C1E]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className={`font-sans text-xs ${isCharcoal ? "text-[#F5F0E8]/65" : "text-[#686157]"}`}>
                    {item.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <Section variant={bgVariant} className="overflow-hidden">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-12">
          <SectionHeading
            align="left"
            eyebrow={eyebrow}
            title={title}
            subtitle={subtitle}
            light={isCharcoal}
            className="mb-0 sm:mb-0 lg:mb-0"
          />

          {/* Minimal Editorial Carousel Controls */}
          <div className="flex items-center gap-4 shrink-0">
            <span
              className={`text-[11px] uppercase tracking-[0.22em] font-sans font-medium ${
                isCharcoal ? "text-[#B5A48B]" : "text-[#686157]"
              }`}
            >
              0{activeIdx + 1} / 0{panels.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous gallery frame"
                className={`w-10 h-10 rounded-[2px] border flex items-center justify-center transition-colors ${
                  isCharcoal
                    ? "border-[#F5F0E8]/20 text-[#F5F0E8] hover:border-[#B5A48B] hover:text-[#B5A48B]"
                    : "border-[#9B8B6E]/35 text-[#1C1C1E] hover:border-[#1C1C1E]"
                }`}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next gallery frame"
                className={`w-10 h-10 rounded-[2px] border flex items-center justify-center transition-colors ${
                  isCharcoal
                    ? "border-[#F5F0E8]/20 text-[#F5F0E8] hover:border-[#B5A48B] hover:text-[#B5A48B]"
                    : "border-[#9B8B6E]/35 text-[#1C1C1E] hover:border-[#1C1C1E]"
                }`}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </Container>

      {/* Edge-bleeding Swiper Gallery Strip */}
      <div className="pl-4 sm:pl-8 lg:pl-[max(2rem,calc((100vw-1360px)/2+2.5rem))]">
        <Swiper
          modules={[FreeMode, Navigation, Pagination]}
          onSwiper={(sw) => {
            swiperRef.current = sw;
          }}
          onSlideChange={(sw) => setActiveIdx(sw.activeIndex)}
          freeMode={{ enabled: true, sticky: false }}
          grabCursor
          spaceBetween={24}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2.1, spaceBetween: 24 },
            1024: { slidesPerView: 3.15, spaceBetween: 32 },
            1280: { slidesPerView: 3.4, spaceBetween: 36 },
          }}
          pagination={{ clickable: true }}
          className="wf-swiper pb-12 pr-6"
        >
          {panels.map((item, i) => (
            <SwiperSlide key={item.id}>
              <div className="group flex flex-col space-y-3.5">
                <div
                  className={`relative w-full overflow-hidden rounded-[2px] bg-[#EDE8DF] ${
                    frameRatios[i % frameRatios.length]
                  }`}
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 85vw, 420px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-1">
                  <p
                    className={`font-sans text-[10px] uppercase tracking-[0.24em] font-medium ${
                      isCharcoal ? "text-[#B5A48B]" : "text-[#6E5F46]"
                    }`}
                  >
                    {item.category} · {item.year}
                  </p>
                  <h3
                    className={`font-serif text-lg sm:text-xl font-normal leading-snug ${
                      isCharcoal ? "text-[#F5F0E8]" : "text-[#1C1C1E]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className={`font-sans text-xs ${isCharcoal ? "text-[#F5F0E8]/65" : "text-[#686157]"}`}>
                    {item.location}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </Section>
  );
}
