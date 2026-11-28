"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Volume2, VolumeX, Maximize2, X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import type { GalleryItem } from "@/lib/content/gallery";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";

function ReelCard({
  item,
  index,
  inView,
  isMobileActive = false,
  isDesktop = false,
  onExpand,
}: {
  item: GalleryItem;
  index: number;
  inView: boolean;
  isMobileActive?: boolean;
  isDesktop?: boolean;
  onExpand: (index: number) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      videoRef.current.defaultMuted = true;
    }
  }, [isMuted]);

  const handleMouseEnter = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) return;
    videoRef.current?.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) return;
    videoRef.current?.pause();
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const { currentTime, duration } = videoRef.current;
    if (duration > 0) setProgress((currentTime / duration) * 100);
  };

  const handleCardClick = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(() => {});
    }
  };

  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth >= 768) return;
    const video = videoRef.current;
    if (!video) return;
    if (isMobileActive) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isMobileActive]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: isDesktop && index % 3 === 1 ? 28 : 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col cursor-pointer w-full select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
    >
      {/* Borderless Video Reel Container */}
      <div className="relative aspect-[4/5] sm:aspect-[9/16] w-full overflow-hidden bg-[#1C1C1E] rounded-[2px] mb-4">
        {item.videoUrl && (
          <video
            ref={videoRef}
            src={item.videoUrl}
            poster={item.imageUrl}
            loop
            muted={isMuted}
            playsInline
            preload="metadata"
            onTimeUpdate={handleTimeUpdate}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        )}

        {/* Quiet Corner Controls: Expand Theater & Sound Toggle */}
        <div className="absolute top-3.5 inset-x-3.5 z-10 flex items-center justify-between pointer-events-auto">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExpand(index);
            }}
            aria-label={`Open ${item.title} in cinema viewer`}
            title="Watch in Cinema Mode"
            className="px-2.5 py-1 rounded-[2px] bg-[#1C1C1E]/60 hover:bg-[#1C1C1E]/90 text-[#F5F0E8] text-[9.5px] uppercase tracking-[0.2em] backdrop-blur-sm transition-colors inline-flex items-center gap-1.5"
          >
            <Maximize2 className="w-3 h-3" />
            <span>Cinema</span>
          </button>

          {item.videoUrl && (
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? "Unmute reel" : "Mute reel"}
              title={isMuted ? "Unmute reel" : "Mute reel"}
              className="w-8 h-8 rounded-full bg-[#1C1C1E]/55 hover:bg-[#1C1C1E]/85 text-[#F5F0E8] backdrop-blur-sm transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F0E8]"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>

        {/* Minimal hairline playback progress bar */}
        {isPlaying && (
          <div className="absolute bottom-0 inset-x-0 h-[2px] bg-white/20 z-20 pointer-events-none">
            <div
              className="h-full bg-[#E8D5CC] transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Editorial Caption & Chapter Index Below Media */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[10px] font-sans text-[#6E5F46] uppercase tracking-[0.24em] font-medium">
          <span>Film 0{index + 1} · {item.category}</span>
          <span className="text-[#686157]">{item.year}</span>
        </div>
        <h3 className="font-serif text-xl sm:text-2xl text-[#1C1C1E] font-normal group-hover:text-[#6E5F46] transition-colors leading-snug">
          {item.title}
        </h3>
        <p className="text-xs font-sans text-[#686157]">{item.location}</p>
      </div>
    </motion.div>
  );
}

export const FeaturedWork: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const cms = useCms();
  const limit = section?.itemLimit ?? 3;
  const featured = cms.collections.gallery.slice(0, limit);
  const c = section?.content;
  const cols =
    section?.columns ?? (section?.layout === "grid-2" ? 2 : section?.layout === "grid-4" ? 4 : 3);
  const desktopGridClass =
    cols === 4 ? "md:grid-cols-4" : cols === 2 ? "md:grid-cols-2" : "md:grid-cols-3";
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "-80px" });
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);
  const [theaterIdx, setTheaterIdx] = useState<number | null>(null);

  const activeTheaterItem = theaterIdx !== null ? featured[theaterIdx] ?? null : null;

  const stepTheater = useCallback(
    (delta: -1 | 1) => {
      if (featured.length === 0) return;
      setTheaterIdx((prev) =>
        prev === null ? 0 : (prev + delta + featured.length) % featured.length
      );
    },
    [featured.length]
  );

  useEffect(() => {
    if (theaterIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTheaterIdx(null);
      if (e.key === "ArrowLeft") stepTheater(-1);
      if (e.key === "ArrowRight") stepTheater(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [theaterIdx, stepTheater]);

  return (
    <Section variant={section?.bgVariant ?? "cream"}>
      <Container>
        <div ref={containerRef}>
          <SectionHeading
            eyebrow={c?.eyebrow || "Moving Archives"}
            title={c?.title || "Recent Celebrations in Motion"}
            subtitle={
              c?.subtitle ||
              "Uncut moments from candlelit Sangeets, architectural mandaps, and intimate family processions. Hover to preview on desktop or open Cinema Mode."
            }
          />

          {/* Mobile Swiper Carousel */}
          <div className="md:hidden">
            <Swiper
              modules={[Pagination]}
              spaceBetween={16}
              slidesPerView={1.15}
              centeredSlides
              pagination={{ clickable: true }}
              onSlideChange={(sw) => setMobileActiveIdx(sw.activeIndex)}
              className="wf-swiper pb-10"
            >
              {featured.map((item, index) => (
                <SwiperSlide key={item.id}>
                  <ReelCard
                    item={item}
                    index={index}
                    inView={inView}
                    isMobileActive={index === mobileActiveIdx}
                    isDesktop={false}
                    onExpand={setTheaterIdx}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Staggered Desktop Grid */}
          <div className={`hidden md:grid ${desktopGridClass} md:gap-8 lg:gap-10 pb-8`}>
            {featured.map((item, index) => (
              <ReelCard
                key={item.id}
                item={item}
                index={index}
                inView={inView}
                isMobileActive={false}
                isDesktop={true}
                onExpand={setTheaterIdx}
              />
            ))}
          </div>

          <div className="mt-10 md:mt-16 text-center">
            <Button href={c?.primaryCtaHref || "/celebrations"} variant="outline" size="md">
              {c?.primaryCtaLabel || "Explore Full Archive"}
            </Button>
          </div>
        </div>
      </Container>

      {/* Estate Charcoal Theater Screening Lightbox */}
      <AnimatePresence>
        {activeTheaterItem && theaterIdx !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#1C1C1E]/95 backdrop-blur-md"
            onClick={() => setTheaterIdx(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-5xl w-full bg-[#1C1C1E] border border-[#9B8B6E]/30 rounded-[2px] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Cinema Bar */}
              <div className="px-5 py-3 border-b border-[#F5F0E8]/10 flex items-center justify-between text-xs">
                <span className="text-[10.5px] uppercase tracking-[0.24em] text-[#B5A48B]">
                  Private Screening · Film 0{theaterIdx + 1} / 0{featured.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepTheater(-1)}
                    aria-label="Previous film"
                    className="w-8 h-8 rounded-[2px] border border-[#F5F0E8]/20 text-[#F5F0E8] hover:border-[#B5A48B] flex items-center justify-center"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepTheater(1)}
                    aria-label="Next film"
                    className="w-8 h-8 rounded-[2px] border border-[#F5F0E8]/20 text-[#F5F0E8] hover:border-[#B5A48B] flex items-center justify-center"
                  >
                    <ChevronRight size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheaterIdx(null)}
                    aria-label="Close cinema screening"
                    className="w-8 h-8 rounded-[2px] border border-[#F5F0E8]/20 text-[#F5F0E8] hover:bg-[#F5F0E8] hover:text-[#1C1C1E] flex items-center justify-center transition-colors ml-2"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="relative w-full aspect-[16/9] max-h-[68vh] bg-black">
                {activeTheaterItem.videoUrl ? (
                  <video
                    key={activeTheaterItem.videoUrl}
                    src={activeTheaterItem.videoUrl}
                    poster={activeTheaterItem.imageUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <Image
                    src={activeTheaterItem.imageUrl}
                    alt={activeTheaterItem.alt}
                    fill
                    className="object-contain"
                  />
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#F5F0E8]/10">
                <div className="space-y-1 max-w-xl">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#B5A48B]">
                    {activeTheaterItem.location} · {activeTheaterItem.year}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#F5F0E8]">
                    {activeTheaterItem.title}
                  </h3>
                  {activeTheaterItem.caption && (
                    <p className="text-sm text-[#F5F0E8]/75 font-light">
                      {activeTheaterItem.caption}
                    </p>
                  )}
                </div>

                <Link
                  href={`/contact?inspiration=${encodeURIComponent(activeTheaterItem.title)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[2px] border border-[#F5F0E8]/40 text-[#F5F0E8] hover:bg-[#F5F0E8] hover:text-[#1C1C1E] text-[11px] uppercase tracking-[0.2em] font-medium transition-colors shrink-0"
                >
                  <span>Enquire About This Vision</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
};
