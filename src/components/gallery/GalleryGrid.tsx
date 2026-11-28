"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { GalleryItem } from "@/lib/content/gallery";
import { useCms } from "@/components/cms/CmsProvider";
import { Play, X, ArrowRight, Camera, Video, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface GalleryGridProps {
  mode?: "all" | "photos" | "videos";
  columns?: 2 | 3 | 4;
}

const MASONRY_ASPECTS = [
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[16/10]",
] as const;

export const GalleryGrid: React.FC<GalleryGridProps> = ({ mode, columns = 3 }) => {
  const cms = useCms();
  const galleryItems = cms.collections.gallery;
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");

  const [selectedMode, setSelectedMode] = useState<"all" | "photos" | "videos" | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const currentMode: "all" | "photos" | "videos" =
    mode ||
    selectedMode ||
    (typeParam === "photos" ? "photos" : typeParam === "videos" ? "videos" : "all");

  const photoCount = useMemo(() => galleryItems.filter((i) => !i.videoUrl).length, [galleryItems]);
  const videoCount = useMemo(() => galleryItems.filter((i) => Boolean(i.videoUrl)).length, [galleryItems]);

  const modeFilteredItems = useMemo(() => {
    if (currentMode === "photos") return galleryItems.filter((item) => !item.videoUrl);
    if (currentMode === "videos") return galleryItems.filter((item) => Boolean(item.videoUrl));
    return galleryItems;
  }, [currentMode, galleryItems]);

  const categories = useMemo(() => {
    if (currentMode === "videos") return [{ id: "ALL", label: "All Films" }];
    if (currentMode === "photos") {
      return [
        { id: "ALL", label: "All Photographs" },
        { id: "MANDAP & DECOR", label: "Mandap & Decor" },
        { id: "SANGEET", label: "Sangeet" },
        { id: "MEHENDI & HALDI", label: "Mehendi & Haldi" },
        { id: "ROYAL BARAAT", label: "Baraat" },
        { id: "RECEPTION", label: "Reception" },
      ];
    }
    return [
      { id: "ALL", label: "All Works" },
      { id: "MANDAP & DECOR", label: "Mandap & Decor" },
      { id: "SANGEET", label: "Sangeet" },
      { id: "MEHENDI & HALDI", label: "Mehendi & Haldi" },
      { id: "ROYAL BARAAT", label: "Baraat" },
      { id: "RECEPTION", label: "Reception" },
      { id: "CINEMATIC REELS", label: "Films" },
    ];
  }, [currentMode]);

  const finalItems = useMemo(() => {
    if (activeCategory === "ALL") return modeFilteredItems;
    return modeFilteredItems.filter((item) => item.category === activeCategory);
  }, [modeFilteredItems, activeCategory]);

  const activeLightboxIdx = activeItem
    ? finalItems.findIndex((i) => i.id === activeItem.id)
    : -1;

  const stepLightbox = useCallback(
    (delta: -1 | 1) => {
      if (finalItems.length === 0 || activeLightboxIdx === -1) return;
      const nextIdx = (activeLightboxIdx + delta + finalItems.length) % finalItems.length;
      setActiveItem(finalItems[nextIdx]);
    },
    [finalItems, activeLightboxIdx]
  );

  useEffect(() => {
    if (!activeItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveItem(null);
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeItem, stepLightbox]);

  const masonryColsClass =
    columns === 4
      ? "columns-1 sm:columns-2 lg:columns-4"
      : columns === 2
        ? "columns-1 sm:columns-2"
        : "columns-1 sm:columns-2 lg:columns-3";

  return (
    <div className="space-y-10 sm:space-y-14">
      {/* Mode Switcher Bar */}
      {!mode && (
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-b border-[#9B8B6E]/20 pb-4">
          <button
            type="button"
            onClick={() => {
              setSelectedMode("all");
              setActiveCategory("ALL");
            }}
            className={`pb-2 text-xs uppercase tracking-[0.22em] font-medium border-b transition-colors ${
              currentMode === "all"
                ? "border-[#1C1C1E] text-[#1C1C1E]"
                : "border-transparent text-[#686157] hover:text-[#1C1C1E]"
            }`}
          >
            All Works ({galleryItems.length})
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedMode("photos");
              setActiveCategory("ALL");
            }}
            className={`pb-2 text-xs uppercase tracking-[0.22em] font-medium border-b transition-colors inline-flex items-center gap-2 ${
              currentMode === "photos"
                ? "border-[#1C1C1E] text-[#1C1C1E]"
                : "border-transparent text-[#686157] hover:text-[#1C1C1E]"
            }`}
          >
            <Camera size={13} className="text-[#9B8B6E]" />
            <span>Photographs ({photoCount})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedMode("videos");
              setActiveCategory("ALL");
            }}
            className={`pb-2 text-xs uppercase tracking-[0.22em] font-medium border-b transition-colors inline-flex items-center gap-2 ${
              currentMode === "videos"
                ? "border-[#1C1C1E] text-[#1C1C1E]"
                : "border-transparent text-[#686157] hover:text-[#1C1C1E]"
            }`}
          >
            <Video size={13} className="text-[#9B8B6E]" />
            <span>Motion Films ({videoCount})</span>
          </button>
        </div>
      )}

      {/* Subcategory Filter Strip */}
      {categories.length > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          {categories.map((cat) => {
            const count =
              cat.id === "ALL"
                ? modeFilteredItems.length
                : modeFilteredItems.filter((i) => i.category === cat.id).length;
            const active = activeCategory === cat.id;

            if (cat.id !== "ALL" && count === 0) return null;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 text-[11px] tracking-[0.18em] uppercase transition-colors border-b ${
                  active
                    ? "border-[#6E5F46] text-[#1C1C1E] font-medium"
                    : "border-transparent text-[#686157] hover:text-[#1C1C1E]"
                }`}
              >
                {cat.label} <span className="text-[#9B8B6E] ml-0.5">({count})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Cinematic Stacked Widescreen for Videos OR Clean Editorial Masonry for Photos/All */}
      {currentMode === "videos" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12">
          {finalItems.map((item) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setActiveItem(item)}
              className="group cursor-pointer space-y-4"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2px] bg-[#1C1C1E]">
                <Image
                  src={item.imageUrl}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-[#1C1C1E]/25 group-hover:bg-[#1C1C1E]/40 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full border border-[#F5F0E8]/80 backdrop-blur-sm flex items-center justify-center text-[#F5F0E8] group-hover:scale-110 transition-transform duration-300">
                    <Play size={18} className="fill-current ml-0.5" />
                  </div>
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#6E5F46] font-medium">
                    {item.category} · {item.year}
                  </p>
                  <h3 className="font-serif text-2xl font-normal text-[#1C1C1E] group-hover:text-[#6E5F46] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <span className="text-xs text-[#686157] shrink-0">{item.location}</span>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <div className={`${masonryColsClass} gap-5 sm:gap-7 space-y-6 sm:space-y-8`}>
          {finalItems.map((item, idx) => {
            const isVideo = Boolean(item.videoUrl);
            const aspectClass = MASONRY_ASPECTS[idx % MASONRY_ASPECTS.length];

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                onClick={() => setActiveItem(item)}
                className="break-inside-avoid group cursor-pointer space-y-3"
              >
                <div
                  className={`relative ${aspectClass} w-full overflow-hidden rounded-[2px] bg-[#EDE8DF]`}
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    loading="lazy"
                  />

                  {isVideo && (
                    <div className="absolute inset-0 bg-[#1C1C1E]/20 group-hover:bg-[#1C1C1E]/35 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full border border-[#F5F0E8]/80 backdrop-blur-sm flex items-center justify-center text-[#F5F0E8] group-hover:scale-110 transition-transform">
                        <Play size={16} className="fill-current ml-0.5" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Understated Print-Style Metadata Below Image */}
                <div className="space-y-0.5">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#6E5F46] font-medium">
                    <span>{item.category}</span>
                    <span className="text-[#686157]">{item.year}</span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-normal text-[#1C1C1E] group-hover:text-[#6E5F46] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#686157]">{item.location}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Quiet Charcoal Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#1C1C1E]/92 backdrop-blur-md"
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-5xl w-full bg-[#1C1C1E] border border-[#9B8B6E]/30 rounded-[2px] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-5 py-3 border-b border-[#F5F0E8]/10 flex items-center justify-between text-xs">
                <span className="text-[10.5px] uppercase tracking-[0.24em] text-[#B5A48B]">
                  {activeItem.videoUrl ? "Film Screening" : "Archive Plate"} ·{" "}
                  {activeLightboxIdx + 1} / {finalItems.length}
                </span>
                <div className="flex items-center gap-2">
                  {finalItems.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => stepLightbox(-1)}
                        aria-label="Previous item"
                        className="w-8 h-8 rounded-[2px] border border-[#F5F0E8]/20 text-[#F5F0E8] hover:border-[#B5A48B] flex items-center justify-center"
                      >
                        <ChevronLeft size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepLightbox(1)}
                        aria-label="Next item"
                        className="w-8 h-8 rounded-[2px] border border-[#F5F0E8]/20 text-[#F5F0E8] hover:border-[#B5A48B] flex items-center justify-center"
                      >
                        <ChevronRight size={15} />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    className="w-8 h-8 rounded-[2px] border border-[#F5F0E8]/20 text-[#F5F0E8] hover:bg-[#F5F0E8] hover:text-[#1C1C1E] flex items-center justify-center transition-colors ml-2"
                    aria-label="Close modal"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[65vh] bg-black">
                {activeItem.videoUrl ? (
                  <video
                    key={activeItem.videoUrl}
                    src={activeItem.videoUrl}
                    poster={activeItem.imageUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <Image
                    src={activeItem.imageUrl}
                    alt={activeItem.alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    priority
                  />
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#F5F0E8]/10">
                <div className="space-y-1.5 max-w-xl">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#B5A48B] font-medium block">
                    {activeItem.category} · {activeItem.location} · {activeItem.year}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#F5F0E8]">
                    {activeItem.title}
                  </h3>
                  {activeItem.caption && (
                    <p className="text-sm text-[#F5F0E8]/75 font-light leading-relaxed">
                      {activeItem.caption}
                    </p>
                  )}
                </div>

                <Link
                  href={`/contact?inspiration=${encodeURIComponent(activeItem.title)}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] border border-[#F5F0E8]/40 hover:bg-[#F5F0E8] text-[#F5F0E8] hover:text-[#1C1C1E] font-sans text-[11px] uppercase tracking-[0.2em] font-medium transition-colors shrink-0"
                >
                  <span>Enquire About This Vision</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
