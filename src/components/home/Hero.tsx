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
import { Container } from "@/components/layout/Container";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";

const PORTRAIT_REEL_PATHS = new Set([
  "/videos/reel-1.mp4",
  "/videos/reel-2.mp4",
  "/videos/reel-3.mp4",
]);

const CLEAN_LANDSCAPE_FALLBACKS = [
  {
    id: "hero-fallback-varmala",
    title: "Royal Udaipur Palace & Lake Weddings",
    location: "Lake Pichola, Udaipur • 2026 Season",
    caption:
      "Waterfront floral mandaps, boat arrivals, and smooth multi-day celebrations at Udaipur's finest lakeside resorts.",
    videoUrl: "",
    imageUrl: "/images/hero/varmala-exchange.jpg",
    href: "/celebrations",
  },
  {
    id: "hero-fallback-leela",
    title: "Complete Wedding Venue Booking & Decor",
    location: "The Leela Palace, Udaipur • Verified Partner",
    caption:
      "Direct hotel partnerships in Udaipur and Jaipur help your family secure better room rates and full-property privacy.",
    videoUrl: "",
    imageUrl: "/images/destinations/hotels/the-leela-palace-udaipur.webp",
    href: "/destinations/udaipur",
  },
  {
    id: "hero-fallback-rambagh",
    title: "All-Inclusive Jaipur Heritage Weddings",
    location: "Rambagh Palace & Jaipur Palaces • Full Service",
    caption:
      "From airport pickups and colorful Haldi mornings to Sangeet nights and Pheras, our team manages every single detail.",
    videoUrl: "",
    imageUrl: "/images/destinations/hotels/rambagh-palace.webp",
    href: "/destinations/jaipur",
  },
];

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

  const landscapeVideoSlides = cms.collections.gallery.filter(
    (g) => Boolean(g.videoUrl) && g.aspect !== "portrait" && !PORTRAIT_REEL_PATHS.has(g.videoUrl || "")
  );

  const primaryHeroSlide = {
    id: "hero-primary",
    title: c?.title || "Destination Wedding Planners in India",
    location: c?.subtitle || "Udaipur · Jaipur · Jodhpur · Goa",
    caption:
      c?.paragraphs?.[0] ||
      "We plan stress-free palace weddings—handling hotel bookings, floral mandap decor, guest care, and every ceremony under one roof.",
    videoUrl: c?.videoUrl || "/videos/hero-bg.mp4",
    imageUrl: c?.imageUrl || "/images/hero-bg.jpg",
    href: c?.primaryCtaHref || "/services",
  };

  const slides =
    c?.heroSlides && c.heroSlides.length > 0
      ? c.heroSlides.map((s) => ({
          id: s.id,
          title: s.title,
          location: s.subtitle,
          caption: s.caption,
          videoUrl: s.videoUrl || "",
          imageUrl: s.imageUrl || "/images/hero-bg.jpg",
          href: s.href || "/celebrations",
        }))
      : [
          primaryHeroSlide,
          ...landscapeVideoSlides
            .filter((s) => s.videoUrl && s.videoUrl !== primaryHeroSlide.videoUrl)
            .slice(0, 2)
            .map((s) => ({
              id: s.id,
              title: s.title,
              location: `${s.location} • ${s.year}`,
              caption: s.caption || "Curated destination celebration by Wedding Flora.",
              videoUrl: s.videoUrl || "",
              imageUrl: s.imageUrl,
              href: "/celebrations",
            })),
          ...CLEAN_LANDSCAPE_FALLBACKS,
        ].slice(0, 4);

  return (
    <section ref={sectionRef} className="pt-2 sm:pt-3 pb-3 bg-[#FAFAFA]">
      <Container>
        <div className="twf-gold-rim relative rounded-[20px] overflow-hidden h-[430px] sm:h-[520px] lg:h-[560px] bg-[#000000]">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            onSwiper={(sw) => {
              swiperRef.current = sw;
            }}
            onSlideChange={(sw) => setActiveSlide(sw.realIndex)}
            autoplay={{ delay: 6500, disableOnInteraction: true }}
            loop={slides.length > 1}
            pagination={{ clickable: true }}
            className="wf-swiper-dark w-full h-full"
          >
            {slides.map((slide, idx) => {
              const HeadingTag = idx === 0 ? "h1" : "h2";
              return (
              <SwiperSlide key={slide.id} className="relative w-full h-full">
                {isInView && idx === activeSlide && Boolean(slide.videoUrl) ? (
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
                    priority={idx === 0}
                    sizes="(max-width: 1340px) 100vw, 1276px"
                    className="object-cover object-center"
                  />
                )}

                {/* Soft Top-Left & Bottom Gradients for Typography Clarity */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/75 via-black/30 to-black/60 pointer-events-none" />

                {/* Top-Left Editorial Story Overlay */}
                <div className="relative z-10 p-6 sm:p-10 lg:p-14 max-w-xl space-y-2">
                  <p className="font-engraved font-bold text-[10.5px] sm:text-xs uppercase tracking-[0.2em] text-[#F8E5C1]">
                    {slide.location}
                  </p>
                  <HeadingTag className="font-editorial font-bold text-2xl sm:text-4xl leading-tight tracking-tight text-[#FFFFFF]">
                    <Link href={slide.href} className="hover:text-[#F8E5C1] transition-colors">
                      {slide.title}
                    </Link>
                  </HeadingTag>
                  <p className="font-body-lato font-normal text-xs sm:text-[14px] leading-relaxed text-[#FAFAFA]/90 line-clamp-2 max-w-md">
                    {slide.caption}
                  </p>
                </div>
              </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Left & Right Slider Controls (Vertical TWF Hit Zones) */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous highlight"
                className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 sm:w-12 h-20 sm:h-24 flex items-center justify-center text-white/75 hover:text-white transition-colors"
              >
                <ChevronLeft size={26} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next highlight"
                className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 sm:w-12 h-20 sm:h-24 flex items-center justify-center text-white/75 hover:text-white transition-colors"
              >
                <ChevronRight size={26} strokeWidth={1.5} />
              </button>
            </>
          )}
        </div>
      </Container>
    </section>
  );
};
