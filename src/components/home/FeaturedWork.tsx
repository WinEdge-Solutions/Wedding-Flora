"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Volume2, VolumeX } from "lucide-react";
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
}: {
  item: GalleryItem;
  index: number;
  inView: boolean;
  isMobileActive?: boolean;
  isDesktop?: boolean;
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

        {/* Quiet audio control button */}
        {item.videoUrl && (
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? "Unmute reel" : "Mute reel"}
            title={isMuted ? "Unmute reel" : "Mute reel"}
            className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-[#1C1C1E]/55 hover:bg-[#1C1C1E]/85 text-[#F5F0E8] backdrop-blur-sm transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F5F0E8]"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        )}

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

      {/* Editorial Caption Below Media */}
      <div className="space-y-1">
        <p className="text-[10px] font-sans text-[#6E5F46] uppercase tracking-[0.24em] font-medium">
          {item.category} · {item.year}
        </p>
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

  return (
    <Section variant={section?.bgVariant ?? "cream"}>
      <Container>
        <div ref={containerRef}>
          <SectionHeading
            eyebrow={c?.eyebrow || "Moving Archives"}
            title={c?.title || "Recent Celebrations in Motion"}
            subtitle={
              c?.subtitle ||
              "Uncut moments from candlelit Sangeets, architectural mandaps, and intimate family processions. Hover to preview on desktop or swipe on mobile."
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
    </Section>
  );
};
