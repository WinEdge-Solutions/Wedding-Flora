"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

export const TestimonialsSection: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const cms = useCms();
  const testimonialsList = cms.collections.testimonials;
  const c = section?.content;
  const [activeIndex, setActiveIndex] = useState(0);

  const bgVariant = section?.bgVariant ?? "charcoal";
  const isCharcoal = bgVariant === "charcoal";
  const isReversed = section?.layout === "split-right";
  const isGrid = section?.layout === "grid-2" || section?.layout === "grid-3";

  useEffect(() => {
    if (isGrid || testimonialsList.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialsList.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [isGrid, testimonialsList.length]);

  if (testimonialsList.length === 0) return null;
  const safeIdx = activeIndex < testimonialsList.length ? activeIndex : 0;
  const current = testimonialsList[safeIdx];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonialsList.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonialsList.length - 1 ? 0 : prev + 1));
  };

  return (
    <Section variant={bgVariant} className="overflow-hidden">
      <Container>
        <div className="space-y-10 sm:space-y-14">
          {/* Header Bar */}
          <div
            className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b pb-6 ${
              isCharcoal ? "border-[#F5F0E8]/15" : "border-[#9B8B6E]/20"
            }`}
          >
            <div>
              <p
                className={`font-sans text-[10.5px] uppercase tracking-[0.28em] font-medium ${
                  isCharcoal ? "text-[#B5A48B]" : "text-[#6E5F46]"
                }`}
              >
                {c?.eyebrow || "Words From Our Families"}
              </p>
              <h2
                className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-[0.015em] mt-2 ${
                  isCharcoal ? "text-[#F5F0E8]" : "text-[#1C1C1E]"
                }`}
              >
                {c?.title || "Quiet Gratitude, Lasting Bonds"}
              </h2>
            </div>

            {!isGrid && (
              <div className="flex items-center gap-4 shrink-0">
                <span
                  className={`text-[11px] uppercase tracking-[0.22em] font-sans ${
                    isCharcoal ? "text-[#B5A48B]" : "text-[#686157]"
                  }`}
                >
                  0{safeIdx + 1} / 0{testimonialsList.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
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
                    onClick={handleNext}
                    aria-label="Next testimonial"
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
            )}
          </div>

          {isGrid ? (
            <div
              className={`grid grid-cols-1 ${
                section?.layout === "grid-2" ? "md:grid-cols-2" : "md:grid-cols-3"
              } gap-8`}
            >
              {testimonialsList.map((item) => (
                <div
                  key={item.id}
                  className={`border-t pt-6 flex flex-col justify-between space-y-5 ${
                    isCharcoal ? "border-[#F5F0E8]/15" : "border-[#9B8B6E]/25"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="relative aspect-[16/10] rounded-[2px] overflow-hidden">
                      <Image
                        src={item.imageUrl}
                        alt={item.couple}
                        fill
                        sizes="400px"
                        className="object-cover"
                      />
                    </div>
                    <blockquote
                      className={`font-serif text-lg italic leading-relaxed ${
                        isCharcoal ? "text-[#F5F0E8]/90" : "text-[#1C1C1E]"
                      }`}
                    >
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>
                  <div className="space-y-0.5">
                    <h3
                      className={`font-serif text-lg font-medium ${
                        isCharcoal ? "text-[#F5F0E8]" : "text-[#1C1C1E]"
                      }`}
                    >
                      — {item.couple}
                    </h3>
                    <p
                      className={`text-[10.5px] uppercase tracking-[0.2em] ${
                        isCharcoal ? "text-[#B5A48B]" : "text-[#6E5F46]"
                      }`}
                    >
                      {item.venue} · {item.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Quote Column */}
              <div
                className={`lg:col-span-6 flex flex-col justify-between space-y-8 order-2 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="space-y-7"
                  >
                    <blockquote
                      className={`font-serif text-2xl sm:text-3xl lg:text-[2.1rem] font-light italic leading-[1.45] ${
                        isCharcoal ? "text-[#F5F0E8]" : "text-[#1C1C1E]"
                      }`}
                    >
                      &ldquo;{current.quote}&rdquo;
                    </blockquote>

                    <div
                      className={`pt-4 border-t space-y-1 ${
                        isCharcoal ? "border-[#F5F0E8]/15" : "border-[#9B8B6E]/25"
                      }`}
                    >
                      <p
                        className={`font-serif text-xl font-normal ${
                          isCharcoal ? "text-[#F5F0E8]" : "text-[#1C1C1E]"
                        }`}
                      >
                        — {current.couple}
                      </p>
                      <p
                        className={`text-[10.5px] font-sans uppercase tracking-[0.22em] ${
                          isCharcoal ? "text-[#B5A48B]" : "text-[#6E5F46]"
                        }`}
                      >
                        {current.venue} · {current.location} · {current.date}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Minimal Hairline Tabs */}
                <div className="flex flex-wrap items-center gap-6 pt-2">
                  {testimonialsList.map((item, idx) => {
                    const active = idx === safeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`pb-1.5 text-[11px] font-sans uppercase tracking-[0.2em] border-b transition-colors ${
                          active
                            ? isCharcoal
                              ? "border-[#B5A48B] text-[#F5F0E8] font-medium"
                              : "border-[#1C1C1E] text-[#1C1C1E] font-medium"
                            : isCharcoal
                              ? "border-transparent text-[#F5F0E8]/50 hover:text-[#F5F0E8]/85"
                              : "border-transparent text-[#686157] hover:text-[#1C1C1E]"
                        }`}
                      >
                        {item.couple}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <Link
                    href="/celebrations"
                    className={`inline-flex items-center gap-2 text-[11px] font-sans uppercase tracking-[0.2em] font-medium transition-colors group ${
                      isCharcoal
                        ? "text-[#B5A48B] hover:text-[#F5F0E8]"
                        : "text-[#6E5F46] hover:text-[#1C1C1E]"
                    }`}
                  >
                    <span>Explore Real Wedding Stories</span>
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Staggered Asymmetric Editorial Diptych */}
              <div
                className={`lg:col-span-6 order-1 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="grid grid-cols-12 gap-3 sm:gap-5 items-end"
                  >
                    <div className="col-span-12 sm:col-span-8 relative aspect-[4/5] rounded-[2px] overflow-hidden">
                      <Image
                        src={current.imageUrl}
                        alt={`${current.couple} at ${current.venue}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 45vw"
                        className="object-cover"
                        priority
                      />
                    </div>
                    <div className="hidden sm:block sm:col-span-4 pb-8">
                      <div className="relative aspect-[3/4] rounded-[2px] overflow-hidden">
                        <Image
                          src={current.secondaryImageUrl}
                          alt={`${current.couple} celebration`}
                          fill
                          sizes="20vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
};
