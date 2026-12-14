"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Clock, Sparkles } from "lucide-react";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";

export const SacredCeremoniesSection: React.FC<{ section?: PageSectionConfig }> = ({
  section,
}) => {
  const cms = useCms();
  const sacredRitualsList = cms.collections.sacredRituals;
  const c = section?.content;
  const [activeIndex, setActiveIndex] = useState(0);

  if (sacredRitualsList.length === 0) return null;

  const safeIndex = activeIndex < sacredRitualsList.length ? activeIndex : 0;
  const activeRitual = sacredRitualsList[safeIndex];
  const totalCount = sacredRitualsList.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? totalCount - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === totalCount - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#B8C9B3]">
          {c?.eyebrow || "Indian Wedding Ceremonies"}
        </p>
        <h2 className="font-editorial font-bold text-2xl sm:text-4xl text-[#FFFFFF] leading-tight">
          {c?.title || "Sacred Ceremonies We Curate"}
        </h2>
        <p className="font-body-lato font-normal text-[13.5px] sm:text-sm text-[#DDE6DA] leading-relaxed">
          {c?.subtitle ||
            "Every ritual carries family memories and warm emotion. We stage each ceremony with natural floral beauty, respectful timing, and zero stress."}
        </p>
      </div>

      {/* Featured Interactive Ceremony Stage */}
      <div className="twf-gold-rim-light rounded-[20px] bg-[#DDE6DA] border border-[#BFCDBE] p-4 sm:p-6 lg:p-8 shadow-[0_12px_34px_rgba(0,0,0,0.18)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRitual.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center"
          >
            {/* Left Photo Frame */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-[16px] overflow-hidden bg-[#12302A] group">
                <Image
                  src={activeRitual.image}
                  alt={`${activeRitual.title} — Indian Wedding Ceremony Decor`}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="trailer-content-wrap absolute inset-0 pointer-events-none" />
                <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0B1E1A]/85 backdrop-blur-md text-[10px] font-engraved font-bold uppercase tracking-[0.18em] text-[#DDE6DA]">
                  Ceremony 0{safeIndex + 1} / 0{totalCount}
                </div>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-[#FFFFFF]">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1E1A]/80 backdrop-blur-sm font-engraved font-bold text-[9.5px] uppercase tracking-[0.14em] text-[#DDE6DA]">
                    <Clock size={11} className="text-[#FF2E8A]" />
                    <span>{activeRitual.duration}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Editorial Story & Details */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="inline-block font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#FF2E8A]">
                  Ceremony 0{safeIndex + 1}
                </span>

                <h3 className="font-editorial font-bold text-2xl sm:text-3xl lg:text-[34px] text-[#12302A] leading-[1.12]">
                  {activeRitual.title}
                </h3>

                <blockquote className="border-l-2 border-[#FF2E8A] pl-3.5 font-editorial font-semibold italic text-base sm:text-lg text-[#1B423A] leading-snug">
                  &ldquo;{activeRitual.significance}&rdquo;
                </blockquote>

                <p className="font-body-lato font-normal text-sm sm:text-[15px] text-[#183932] leading-relaxed">
                  {activeRitual.description}
                </p>

                <div className="rounded-[14px] bg-[#FFFFFF]/75 border border-[#BFCDBE] px-4 py-3 space-y-1">
                  <span className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.18em] text-[#1B423A] flex items-center gap-1.5">
                    <Sparkles size={11} className="text-[#FF2E8A]" />
                    <span>Decor &amp; Atmosphere</span>
                  </span>
                  <p className="font-body-lato font-normal text-xs sm:text-[13.5px] text-[#12302A] leading-snug">
                    {activeRitual.decorVibe}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#12302A]/15">
                <Link
                  href={`/contact?package=custom-bespoke&ritual=${activeRitual.id}`}
                  className="wf-roll-btn inline-flex items-center justify-center rounded-full bg-[#12302A] hover:bg-[#FF2E8A] text-[#DDE6DA] hover:text-[#FFFFFF] px-6 py-2.5 font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] transition-colors"
                >
                  <span className="wf-roll-inner">
                    <span>
                      Plan This Ceremony <ArrowRight size={13} />
                    </span>
                    <span>
                      Plan This Ceremony <ArrowRight size={13} />
                    </span>
                  </span>
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous ceremony"
                    className="w-9 h-9 rounded-full border border-[#12302A]/30 hover:border-[#12302A] hover:bg-[#12302A] hover:text-[#DDE6DA] text-[#12302A] flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next ceremony"
                    className="w-9 h-9 rounded-full border border-[#12302A]/30 hover:border-[#12302A] hover:bg-[#12302A] hover:text-[#DDE6DA] text-[#12302A] flex items-center justify-center transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 8-Ceremony Visual Index Grid */}
      <div
        role="tablist"
        aria-label="Select a wedding ceremony"
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
      >
        {sacredRitualsList.map((ritual, idx) => {
          const isActive = idx === safeIndex;
          return (
            <button
              key={ritual.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`group relative aspect-[4/3] w-full rounded-[16px] overflow-hidden text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2E8A] ${
                isActive
                  ? "ring-2 ring-[#FF2E8A] ring-offset-2 ring-offset-[#0E2621] -translate-y-0.5 shadow-lg"
                  : "opacity-85 hover:opacity-100 hover:-translate-y-0.5 shadow-sm"
              }`}
            >
              <Image
                src={ritual.image}
                alt={ritual.title}
                fill
                unoptimized
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.06]"
              />
              <div className="trailer-content-wrap absolute inset-0 pointer-events-none" />

              <span
                className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[9.5px] font-engraved font-bold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "bg-[#FF2E8A] text-[#FFFFFF]"
                    : "bg-[#0B1E1A]/80 text-[#DDE6DA]"
                }`}
              >
                0{idx + 1}
              </span>

              <div className="absolute bottom-2.5 left-3 right-3 space-y-0.5">
                <p className="font-editorial font-bold text-xs sm:text-sm text-[#FFFFFF] leading-snug line-clamp-2">
                  {ritual.title}
                </p>
                <p className="font-engraved font-bold text-[9px] uppercase tracking-[0.12em] text-[#F8E5C1] truncate">
                  {ritual.duration}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
