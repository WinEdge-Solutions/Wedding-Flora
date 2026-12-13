"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
  const sectionRef = useRef<HTMLElement | null>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: "250px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
    <section ref={sectionRef} className="px-4 sm:px-6 lg:px-8 pt-4 sm:pt-5 pb-6 bg-[#FAFAFA]">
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
              {isInView && idx === activeSlide ? (
                <video
                  key={slide.videoUrl}
                  src={slide.videoUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controlsList="nodownload noplaybackrate"
                  disablePictureInPicture
                  onContextMenu={(e) => e.preventDefault()}
                  poster={slide.imageUrl}
                  preload="metadata"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              ) : (
                <Image
                  src={slide.imageUrl || "/images/hero-bg.jpg"}
                  alt={slide.title}
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                />
              )}

              {/* Soft Top-Left & Bottom Gradients for Typography Clarity */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/25 to-black/60 pointer-events-none" />

              {/* Top-Left Editorial Story Overlay */}
              <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-xl space-y-2">
                <p className="font-engraved font-bold text-[10.5px] sm:text-xs uppercase tracking-[0.2em] text-[#F8E5C1]">
                  {slide.location}
                </p>
                <h1 className="font-editorial font-bold text-2xl sm:text-4xl leading-tight tracking-tight text-[#FFFFFF]">
                  <Link href={slide.href} className="hover:text-[#F8E5C1] transition-colors">
                    {slide.title}
                  </Link>
                </h1>
                <p className="font-body-lato font-normal text-xs sm:text-[14px] leading-relaxed text-[#FAFAFA]/90 line-clamp-2 max-w-md">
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
