"use client";

import React, { useRef, useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Maximize2, X, ChevronLeft, ChevronRight, ArrowRight, Play } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { GalleryItem } from "@/lib/content/gallery";
import { useCms } from "@/components/cms/CmsProvider";
import { toYoutubeEmbedUrl } from "@/lib/youtube";
import type { PageSectionConfig } from "@/lib/cms/types";

const FILTER_TABS = [
  { id: "ALL", label: "All Highlights" },
  { id: "CINEMATIC REELS", label: "Top Favorites" },
  { id: "MANDAP & DECOR", label: "Mandap Decor" },
  { id: "SANGEET", label: "Sangeet Nights" },
  { id: "ROYAL BARAAT", label: "Baraat Entries" },
] as const;

function TrailerCard({
  item,
  index,
  onExpand,
}: {
  item: GalleryItem;
  index: number;
  onExpand: (index: number) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
      videoRef.current.defaultMuted = true;
    }
  }, [isMuted]);

  const handleMouseEnter = () => {
    if (item.videoUrl && !toYoutubeEmbedUrl(item.videoUrl)) {
      videoRef.current?.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (item.videoUrl && !toYoutubeEmbedUrl(item.videoUrl)) {
      videoRef.current?.pause();
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const isLocalVideo = Boolean(item.videoUrl && !toYoutubeEmbedUrl(item.videoUrl));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="twf-gold-rim group relative aspect-[52/53] w-full rounded-[20px] overflow-hidden bg-[#000000] cursor-pointer select-none"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onExpand(index)}
    >
      {isLocalVideo ? (
        <video
          ref={videoRef}
          src={item.videoUrl}
          poster={item.imageUrl}
          loop
          muted={isMuted}
          playsInline
          controlsList="nodownload noplaybackrate"
          disablePictureInPicture
          onContextMenu={(e) => e.preventDefault()}
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      ) : (
        <Image
          src={item.imageUrl}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      )}

      {/* TWF Exact Bottom Scrim Gradient */}
      <div className="trailer-content-wrap absolute inset-0 pointer-events-none" />

      {/* Center Play Cue */}
      {item.videoUrl && !isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-12 h-12 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-sm border border-white/25 opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all">
            <Play size={16} className="fill-current ml-0.5" />
          </div>
        </div>
      )}

      {/* Top Controls */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
        {isLocalVideo && (
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            className="w-8 h-8 rounded-full bg-black/55 hover:bg-[#FF2E8A] text-white backdrop-blur-sm flex items-center justify-center transition-colors"
          >
            {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
          </button>
        )}
        <span className="w-8 h-8 rounded-full bg-black/55 hover:bg-black text-white backdrop-blur-sm flex items-center justify-center">
          <Maximize2 size={13} />
        </span>
      </div>

      {/* Bottom-Left Uppercase Metadata */}
      <div className="absolute bottom-5 left-5 right-5 z-10 text-left space-y-1">
        <p className="font-engraved font-bold text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#F8E5C1] leading-tight">
          {item.location} · {item.year}
        </p>
        <h3 className="font-editorial font-bold text-xl sm:text-[22px] text-[#FFFFFF] leading-tight">
          {item.title}
        </h3>
      </div>
    </motion.div>
  );
}

export const FeaturedWork: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const cms = useCms();
  const limit = section?.itemLimit ?? 3;
  const allGallery = cms.collections.gallery;
  const c = section?.content;

  const [activeTab, setActiveTab] = useState<string>("ALL");
  const [theaterIdx, setTheaterIdx] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    const filtered =
      activeTab === "ALL"
        ? allGallery
        : allGallery.filter((item) => item.category === activeTab);
    return (filtered.length > 0 ? filtered : allGallery).slice(0, limit);
  }, [allGallery, activeTab, limit]);

  const activeTheaterItem = theaterIdx !== null ? visibleItems[theaterIdx] ?? null : null;
  const theaterYoutubeEmbed = toYoutubeEmbedUrl(activeTheaterItem?.videoUrl);

  const stepTheater = useCallback(
    (delta: -1 | 1) => {
      if (visibleItems.length === 0) return;
      setTheaterIdx((prev) =>
        prev === null ? 0 : (prev + delta + visibleItems.length) % visibleItems.length
      );
    },
    [visibleItems.length]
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
    <Section variant="ivory" className="!py-8 sm:!py-10">
      <Container>
        <div className="space-y-6 sm:space-y-7">
          <SectionHeading
            eyebrow={c?.eyebrow || "Real Indian weddings planned across Rajasthan"}
            title={c?.title || "Watch Real Wedding Moments"}
            className="mb-4 sm:mb-6"
          />

          {/* Centered TWF Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-1.5 rounded-full font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] transition-colors border ${
                    isActive
                      ? "bg-[#FF2E8A] border-[#FF2E8A] text-[#FFFFFF]"
                      : "bg-[#194038] border-[#DDE6DA]/25 text-[#DDE6DA] hover:border-[#FF2E8A] hover:text-[#FFFFFF]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 3-Card Large Square/Portrait Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {visibleItems.map((item, idx) => (
              <TrailerCard key={item.id} item={item} index={idx} onExpand={setTheaterIdx} />
            ))}
          </div>

          {/* Centered "See All Real Weddings ->" Pill */}
          <div className="text-center pt-2">
            <Link
              href={c?.primaryCtaHref || "/celebrations"}
              className="wf-roll-btn px-7 py-2.5 rounded-full bg-[#DDE6DA] text-[#12302A] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] font-engraved font-bold text-[11px] uppercase tracking-[0.15em] transition-colors"
            >
              <span className="wf-roll-inner">
                <span>
                  {c?.primaryCtaLabel || "See All Real Weddings"} <ArrowRight size={14} />
                </span>
                <span>
                  {c?.primaryCtaLabel || "See All Real Weddings"} <ArrowRight size={14} />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </Container>

      {/* Screening Theater Modal (Supports both YouTube Embeds & Local Reels) */}
      <AnimatePresence>
        {activeTheaterItem && theaterIdx !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/92 backdrop-blur-md"
            onClick={() => setTheaterIdx(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-5xl w-full bg-[#0B1E1A] border border-white/15 rounded-[20px] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-3.5 border-b border-white/10 flex items-center justify-between text-xs text-white">
                <span className="font-engraved font-bold uppercase tracking-[0.2em] text-[10.5px] text-[#F8E5C1]">
                  Screening · 0{theaterIdx + 1} / 0{visibleItems.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepTheater(-1)}
                    aria-label="Previous"
                    className="w-8 h-8 rounded-full border border-white/20 hover:border-[#FF2E8A] flex items-center justify-center"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepTheater(1)}
                    aria-label="Next"
                    className="w-8 h-8 rounded-full border border-white/20 hover:border-[#FF2E8A] flex items-center justify-center"
                  >
                    <ChevronRight size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTheaterIdx(null)}
                    aria-label="Close modal"
                    className="w-8 h-8 rounded-full bg-[#DDE6DA] text-[#12302A] hover:bg-[#FF2E8A] hover:text-white flex items-center justify-center ml-2 transition-colors"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              <div className="relative w-full aspect-[16/9] max-h-[65vh] bg-black">
                {theaterYoutubeEmbed ? (
                  <iframe
                    src={theaterYoutubeEmbed}
                    title={activeTheaterItem.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : activeTheaterItem.videoUrl ? (
                  <video
                    key={activeTheaterItem.videoUrl}
                    src={activeTheaterItem.videoUrl}
                    poster={activeTheaterItem.imageUrl}
                    controls
                    controlsList="nodownload"
                    disablePictureInPicture
                    onContextMenu={(e) => e.preventDefault()}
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

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div className="space-y-1">
                  <p className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#F8E5C1]">
                    {activeTheaterItem.location} · {activeTheaterItem.year}
                  </p>
                  <h3 className="font-editorial font-bold text-xl sm:text-2xl text-white">
                    {activeTheaterItem.title}
                  </h3>
                </div>

                <Link
                  href={`/contact?inspiration=${encodeURIComponent(activeTheaterItem.title)}`}
                  className="px-6 py-2.5 rounded-full bg-[#FF2E8A] text-[#FFFFFF] font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] hover:bg-[#DDE6DA] hover:text-[#12302A] inline-flex items-center gap-1.5 shrink-0 transition-colors"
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
