"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { GalleryItem } from "@/lib/content/gallery";
import { useCms } from "@/components/cms/CmsProvider";
import { Play, X, ArrowRight, ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface GalleryGridProps {
  mode?: "all" | "photos" | "videos";
  columns?: 2 | 3 | 4;
}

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

  const modeFilteredItems = useMemo(() => {
    if (currentMode === "photos") return galleryItems.filter((item) => !item.videoUrl);
    if (currentMode === "videos") return galleryItems.filter((item) => Boolean(item.videoUrl));
    return galleryItems;
  }, [currentMode, galleryItems]);

  const categories = useMemo(() => {
    if (currentMode === "videos") return [{ id: "ALL", label: "All Films" }];
    return [
      { id: "ALL", label: "All" },
      { id: "CINEMATIC REELS", label: "Featured Films" },
      { id: "MANDAP & DECOR", label: "Mandap & Decor" },
      { id: "SANGEET", label: "Sangeet" },
      { id: "MEHENDI & HALDI", label: "Mehendi & Haldi" },
      { id: "ROYAL BARAAT", label: "Royal Baraat" },
      { id: "RECEPTION", label: "Reception" },
    ];
  }, [currentMode]);

  const finalItems = useMemo(() => {
    if (activeCategory === "ALL") return modeFilteredItems;
    return modeFilteredItems.filter((item) => item.category === activeCategory);
  }, [modeFilteredItems, activeCategory]);

  // TWF Swimlane Categories when browsing "ALL" & no sub-filter active
  const swimlanes = useMemo(() => {
    if (activeCategory !== "ALL" || currentMode === "photos") return null;
    const laneDefs = [
      { key: "CINEMATIC REELS", title: "POPULAR WEDDING VIDEOS" },
      { key: "MANDAP & DECOR", title: "FLORAL MANDAPS & DECOR" },
      { key: "SANGEET", title: "SANGEET NIGHTS & PARTIES" },
    ];
    const groups = laneDefs
      .map((lane) => ({
        ...lane,
        items: modeFilteredItems.filter((i) => i.category === lane.key),
      }))
      .filter((g) => g.items.length > 0);
    return groups.length > 0 ? groups : null;
  }, [activeCategory, currentMode, modeFilteredItems]);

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

  const gridColsClass =
    columns === 4
      ? "lg:grid-cols-4"
      : columns === 2
        ? "lg:grid-cols-2"
        : "lg:grid-cols-3";

  const renderCard = (item: GalleryItem, idx: number) => {
    const isVideo = Boolean(item.videoUrl);
    return (
      <article
        key={item.id}
        onClick={() => setActiveItem(item)}
        className="group cursor-pointer space-y-3"
      >
        {/* TWF Landscape ~16:10 Rounded-14px Card */}
        <div className="twf-gold-rim relative aspect-[16/10] w-full rounded-[14px] overflow-hidden bg-[#0B1E1A]">
          <Image
            src={item.imageUrl}
            alt={item.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />

          {idx === 0 && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#DDE6DA] text-[#12302A] font-engraved font-bold text-[9.5px] uppercase tracking-[0.14em]">
              Featured
            </span>
          )}

          {item.category === "RECEPTION" && (
            <span
              className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#DDE6DA] text-[#12302A] flex items-center justify-center shadow"
              title="Private Celebration Archive"
            >
              <Lock size={12} />
            </span>
          )}

          {isVideo && (
            <div className="absolute inset-0 bg-[#0B1E1A]/25 group-hover:bg-[#0B1E1A]/45 transition-colors flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-[#0B1E1A]/75 text-[#FFFFFF] backdrop-blur-sm border border-[#DDE6DA]/30 flex items-center justify-center group-hover:bg-[#FF2E8A] group-hover:border-[#FF2E8A] transition-colors">
                <Play size={16} className="fill-current ml-0.5" />
              </div>
            </div>
          )}
        </div>

        <div className="space-y-0.5 text-left px-0.5">
          <p className="font-engraved font-bold text-[10px] uppercase tracking-[0.18em] text-[#B8C9B3]">
            {item.year} • {item.location}
          </p>
          <h3 className="font-editorial font-bold text-lg text-[#FFFFFF] group-hover:text-[#FF2E8A] transition-colors leading-snug line-clamp-1">
            {item.title}
          </h3>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-10">
      {/* Mode Switcher Bar & Pills */}
      <div className="space-y-4 text-center">
        {!mode && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {(["all", "photos", "videos"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setSelectedMode(m);
                  setActiveCategory("ALL");
                }}
                className={`px-4 py-1.5 rounded-full font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] border transition-colors ${
                  currentMode === m
                    ? "bg-[#DDE6DA] border-[#DDE6DA] text-[#12302A]"
                    : "border-[#DDE6DA]/30 text-[#DDE6DA] hover:border-[#DDE6DA]"
                }`}
              >
                {m === "all" ? "All Photos & Videos" : m === "photos" ? "Wedding Photos" : "Highlight Videos"}
              </button>
            ))}
          </div>
        )}

        {categories.length > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const count =
                cat.id === "ALL"
                  ? modeFilteredItems.length
                  : modeFilteredItems.filter((i) => i.category === cat.id).length;
              if (cat.id !== "ALL" && count === 0) return null;
              const active = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full font-engraved font-bold text-[10.5px] uppercase tracking-[0.12em] border transition-colors ${
                    active
                      ? "bg-[#FF2E8A] border-[#FF2E8A] text-[#FFFFFF]"
                      : "border-[#DDE6DA]/30 text-[#DDE6DA] hover:border-[#DDE6DA]"
                  }`}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Category Swimlanes OR Filtered Grid */}
      {swimlanes ? (
        <div className="space-y-10">
          {swimlanes.map((lane) => (
            <div key={lane.key} className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#FFFFFF]">
                  {lane.title}
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveCategory(lane.key)}
                  className="px-4 py-1.5 rounded-full bg-[#DDE6DA] text-[#12302A] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] font-engraved font-bold text-[10px] uppercase tracking-[0.14em] transition-colors shrink-0"
                >
                  view all
                </button>
              </div>
              <div className={`grid grid-cols-1 md:grid-cols-2 ${gridColsClass} gap-6`}>
                {lane.items.map((item, idx) => renderCard(item, idx))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={`grid grid-cols-1 md:grid-cols-2 ${gridColsClass} gap-6 sm:gap-8`}>
          {finalItems.map((item, idx) => renderCard(item, idx))}
        </div>
      )}

      {/* TWF Screening Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0B1E1A]/92 backdrop-blur-md"
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-5xl w-full bg-[#0B1E1A] border border-[#DDE6DA]/20 rounded-[20px] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-3.5 border-b border-[#DDE6DA]/15 flex items-center justify-between text-xs text-[#FFFFFF]">
                <span className="font-engraved font-bold uppercase tracking-[0.2em] text-[10.5px] text-[#DDE6DA]">
                  {activeItem.videoUrl ? "Film Screening" : "Archive Frame"} ·{" "}
                  {activeLightboxIdx + 1} / {finalItems.length}
                </span>
                <div className="flex items-center gap-2">
                  {finalItems.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => stepLightbox(-1)}
                        aria-label="Previous"
                        className="w-8 h-8 rounded-full border border-[#DDE6DA]/25 hover:border-[#FF2E8A] hover:text-[#FF2E8A] flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => stepLightbox(1)}
                        aria-label="Next"
                        className="w-8 h-8 rounded-full border border-[#DDE6DA]/25 hover:border-[#FF2E8A] hover:text-[#FF2E8A] flex items-center justify-center transition-colors"
                      >
                        <ChevronRight size={15} />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveItem(null)}
                    aria-label="Close modal"
                    className="w-8 h-8 rounded-full bg-[#DDE6DA] text-[#12302A] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] flex items-center justify-center ml-2 transition-colors"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              <div className="relative w-full aspect-[16/9] max-h-[65vh] bg-[#091A16]">
                {activeItem.videoUrl ? (
                  <video
                    key={activeItem.videoUrl}
                    src={activeItem.videoUrl}
                    poster={activeItem.imageUrl}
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
                    src={activeItem.imageUrl}
                    alt={activeItem.alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    priority
                  />
                )}
              </div>

              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#DDE6DA]/15">
                <div className="space-y-1 max-w-xl">
                  <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#B8C9B3] block">
                    {activeItem.location} · {activeItem.year}
                  </span>
                  <h3 className="font-editorial font-bold text-2xl text-[#FFFFFF]">
                    {activeItem.title}
                  </h3>
                  {activeItem.caption && (
                    <p className="font-body-lato font-normal text-xs text-[#DDE6DA]/90 leading-relaxed">{activeItem.caption}</p>
                  )}
                </div>

                <Link
                  href={`/contact?inspiration=${encodeURIComponent(activeItem.title)}`}
                  className="px-6 py-2.5 rounded-full bg-[#FF2E8A] text-[#FFFFFF] hover:bg-[#DDE6DA] hover:text-[#12302A] font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] inline-flex items-center gap-1.5 shrink-0 transition-colors"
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
