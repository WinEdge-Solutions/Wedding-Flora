"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";

export const Hero: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const cms = useCms();
  const c = section?.content;
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [, setActiveSlide] = useState(0);

  const videoSlides = cms.collections.gallery.filter((g) => Boolean(g.videoUrl));
  const primaryHeroSlide = {
    id: "hero-primary",
    title: c?.title || "Crafting Royal Weddings",
    location: c?.subtitle || "Udaipur & Jaipur • Season 2025",
    caption:
      c?.paragraphs?.[0] ||
      "From candlelit palace Sangeets to sacred floral mandaps, we curate intimate, unforgettable Indian wedding stories.",
    videoUrl: c?.videoUrl || "/videos/hero-bg.mp4",
    imageUrl: c?.imageUrl || "/images/hero-bg.jpg",
    href: c?.primaryCtaHref || "/gallery/videos",
  };

  const slides =
    c?.heroSlides && c.heroSlides.length > 0
      ? c.heroSlides.map((s) => ({
          id: s.id,
          title: s.title,
          location: s.subtitle,
          caption: s.caption,
          videoUrl: s.videoUrl || "/videos/hero-bg.mp4",
          imageUrl: s.imageUrl || "/images/hero-bg.jpg",
          href: s.href || "/celebrations",
        }))
      : [
          primaryHeroSlide,
          ...videoSlides
            .filter((s) => s.videoUrl && s.videoUrl !== primaryHeroSlide.videoUrl)
            .slice(0, 3)
            .map((s) => ({
              id: s.id,
              title: s.title,
              location: `${s.location} • ${s.year}`,
              caption: s.caption || "Curated destination celebration by Wedding Flora.",
              videoUrl: s.videoUrl || "/videos/hero-bg.mp4",
              imageUrl: s.imageUrl,
              href: "/celebrations",
            })),
        ];

  return (
    <section className="px-4 sm:px-6 lg:px-8 pt-2 pb-6 bg-[#FAFAFA]">
      <div className="twf-gold-rim max-w-[1340px] mx-auto relative rounded-[20px] overflow-hidden h-[70vh] min-h-[440px] sm:h-[580px] lg:h-[600px] bg-[#000000]">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          onSwiper={(sw) => {
            swiperRef.current = sw;
          }}
          onSlideChange={(sw) => setActiveSlide(sw.activeIndex)}
          autoplay={{ delay: 6500, disableOnInteraction: true }}
          loop={slides.length > 1}
          pagination={{ clickable: true }}
          className="wf-swiper-dark w-full h-full"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide key={slide.id} className="relative w-full h-full">
              <video
                key={slide.videoUrl}
                src={slide.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                poster={slide.imageUrl}
                preload={idx === 0 ? "auto" : "metadata"}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />

              {/* Soft Top-Left & Bottom Gradients for Typography Clarity */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/25 to-black/60 pointer-events-none" />

              {/* Top-Left Editorial Story Overlay (TWF Style) */}
              <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-xl space-y-2.5">
                <p className="font-serif text-[11px] sm:text-[12px] uppercase tracking-[2px] text-[#FAFAFA]/90">
                  {slide.location}
                </p>
                <h1 className="font-display text-2xl sm:text-[34px] font-light uppercase tracking-[3px] sm:tracking-[4px] leading-[1.2] text-[#FFFFFF]">
                  <Link href={slide.href} className="hover:text-[#F8E5C1] transition-colors">
                    {slide.title}
                  </Link>
                </h1>
                <p className="font-sans text-xs sm:text-[13px] leading-[1.6] text-[#FAFAFA]/85 line-clamp-2 max-w-md">
                  {slide.caption}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Left & Right Slider Controls (Vertical TWF Hit Zones) */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous highlight"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-24 flex items-center justify-center text-white/75 hover:text-white transition-colors"
            >
              <ChevronLeft size={26} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next highlight"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-24 flex items-center justify-center text-white/75 hover:text-white transition-colors"
            >
              <ChevronRight size={26} strokeWidth={1.5} />
            </button>
          </>
        )}
      </div>
    </section>
  );
};
