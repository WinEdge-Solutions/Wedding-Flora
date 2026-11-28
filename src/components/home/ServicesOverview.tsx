"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";
import { ArrowRight } from "lucide-react";

export const ServicesOverview: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const cms = useCms();
  const servicesList = cms.collections.services.slice(0, section?.itemLimit ?? 8);
  const c = section?.content;

  const isGridMode =
    section?.layout === "grid-2" ||
    section?.layout === "grid-3" ||
    section?.layout === "grid-4";
  const isReversedSplit = section?.layout === "split-right";
  const cols =
    section?.columns ??
    (section?.layout === "grid-4" ? 4 : section?.layout === "grid-2" ? 2 : 3);
  const gridColsClass =
    cols === 4 ? "lg:grid-cols-4" : cols === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";

  const [activeIdx, setActiveIdx] = useState(0);
  const safeActiveIdx = activeIdx < servicesList.length ? activeIdx : 0;
  const activeService = servicesList[safeActiveIdx] || servicesList[0];

  if (!activeService) return null;

  return (
    <Section variant={section?.bgVariant ?? "ivory"} className="overflow-hidden">
      <Container>
        <div className="space-y-8 sm:space-y-12">
          <SectionHeading
            align={isGridMode ? "center" : "left"}
            eyebrow={c?.eyebrow || "Turnkey Craft & Scenography"}
            title={c?.title || "Considered Detail in Every Gathering"}
            subtitle={
              c?.subtitle ||
              "From historic estate procurement to botanical floral architecture and seamless guest care, we choreograph multi-day celebrations with restraint and warmth."
            }
            className={isGridMode ? "" : "mb-6 sm:mb-8 lg:mb-10 max-w-2xl"}
          />

          {isGridMode ? (
            <div className={`hidden lg:grid ${gridColsClass} gap-x-8 gap-y-12`}>
              {servicesList.map((service, idx) => (
                <div
                  key={service.id}
                  className="group flex flex-col justify-between space-y-4 border-t border-[#9B8B6E]/25 pt-5"
                >
                  <div className="space-y-4">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#EDE8DF]">
                      <Image
                        src={service.imageUrl}
                        alt={service.title}
                        fill
                        sizes="400px"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E5F46] font-medium block">
                        0{idx + 1}
                      </span>
                      <h3 className="font-serif text-xl font-normal text-[#1C1C1E] group-hover:text-[#6E5F46] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#686157] leading-relaxed line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="pt-2 flex items-center justify-between">
                    <Link
                      href={`/services#${service.id}`}
                      className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#1C1C1E] hover:text-[#6E5F46] inline-flex items-center gap-1.5"
                    >
                      <span>Explore</span>
                      <ArrowRight size={12} />
                    </Link>
                    <Link
                      href={`/contact?service=${service.id}`}
                      className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#6E5F46] hover:text-[#1C1C1E] underline underline-offset-4"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Asymmetric Editorial Index (Left) + Borderless Large Photo (Right) */
            <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-16 items-start">
              {/* Architectural Index */}
              <div
                className={`lg:col-span-5 flex flex-col ${
                  isReversedSplit ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="divide-y divide-[#9B8B6E]/20 border-y border-[#9B8B6E]/20">
                  {servicesList.map((service, idx) => {
                    const isActive = idx === safeActiveIdx;
                    return (
                      <div key={service.id} className="py-3.5 transition-colors">
                        <button
                          type="button"
                          onClick={() => setActiveIdx(idx)}
                          onMouseEnter={() => setActiveIdx(idx)}
                          className="w-full text-left flex items-baseline justify-between gap-4 group"
                        >
                          <div className="flex items-baseline gap-3.5 min-w-0">
                            <span
                              className={`font-serif text-sm italic transition-colors shrink-0 ${
                                isActive ? "text-[#6E5F46]" : "text-[#686157]/70"
                              }`}
                            >
                              {idx < 9 ? `0${idx + 1}` : idx + 1}
                            </span>
                            <span
                              className={`font-serif text-xl xl:text-[1.35rem] tracking-tight transition-colors ${
                                isActive
                                  ? "text-[#1C1C1E] font-medium"
                                  : "text-[#686157] group-hover:text-[#1C1C1E] font-normal"
                              }`}
                            >
                              {service.title}
                            </span>
                          </div>
                          <ArrowRight
                            size={14}
                            className={`shrink-0 transition-all duration-300 ${
                              isActive
                                ? "text-[#6E5F46] translate-x-0 opacity-100"
                                : "text-[#9B8B6E] -translate-x-1 opacity-0 group-hover:opacity-60 group-hover:translate-x-0"
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-3 pl-7 space-y-3">
                                <p className="text-xs sm:text-sm text-[#686157] leading-relaxed">
                                  {service.description}
                                </p>
                                <ul className="space-y-1">
                                  {service.features.slice(0, 2).map((feat, fIdx) => (
                                    <li
                                      key={fIdx}
                                      className="text-xs text-[#2C2C2C] flex items-start gap-2"
                                    >
                                      <span className="text-[#9B8B6E] shrink-0">—</span>
                                      <span className="line-clamp-1">{feat}</span>
                                    </li>
                                  ))}
                                </ul>
                                <div className="pt-1 flex items-center gap-5">
                                  <Link
                                    href={`/services#${service.id}`}
                                    className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#1C1C1E] hover:text-[#6E5F46] inline-flex items-center gap-1.5"
                                  >
                                    <span>View Suite</span>
                                    <ArrowRight size={12} />
                                  </Link>
                                  <Link
                                    href={`/contact?service=${service.id}`}
                                    className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#6E5F46] hover:text-[#1C1C1E] underline underline-offset-4"
                                  >
                                    Enquire
                                  </Link>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Large Clean Photography Presentation */}
              <div
                className={`lg:col-span-7 space-y-4 lg:sticky lg:top-28 ${
                  isReversedSplit ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="space-y-3"
                  >
                    <div className="relative aspect-[16/10] w-full rounded-[2px] overflow-hidden bg-[#EDE8DF] group">
                      <Image
                        src={activeService.imageUrl}
                        alt={`${activeService.title} by Wedding Flora`}
                        fill
                        sizes="(max-width: 1200px) 60vw, 800px"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        priority
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-4 px-0.5">
                      <p className="font-serif italic text-base sm:text-lg text-[#1C1C1E]">
                        {activeService.tagline}
                      </p>
                      <span className="text-[10.5px] font-sans uppercase tracking-[0.22em] text-[#686157] shrink-0">
                        0{safeActiveIdx + 1} / 0{servicesList.length}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Minimal Thumbnail Selector */}
                <div className="grid grid-cols-8 gap-2 pt-1">
                  {servicesList.map((service, idx) => {
                    const isActive = idx === safeActiveIdx;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        aria-label={`Preview ${service.title}`}
                        className={`relative aspect-[4/3] rounded-[2px] overflow-hidden transition-all duration-300 ${
                          isActive
                            ? "opacity-100 ring-1 ring-[#1C1C1E] ring-offset-2 ring-offset-[#F5F0E8]"
                            : "opacity-55 hover:opacity-90"
                        }`}
                      >
                        <Image
                          src={service.imageUrl}
                          alt={service.title}
                          fill
                          sizes="100px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Mobile & Tablet Swiper Carousel */}
          <div className="lg:hidden">
            <Swiper
              modules={[Pagination]}
              spaceBetween={16}
              slidesPerView={1.12}
              pagination={{ clickable: true }}
              className="wf-swiper pb-10"
            >
              {servicesList.map((service, idx) => (
                <SwiperSlide key={service.id}>
                  <div className="flex flex-col space-y-3.5">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#EDE8DF]">
                      <Image
                        src={service.imageUrl}
                        alt={service.title}
                        fill
                        sizes="(max-width: 640px) 85vw, 420px"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[10px] uppercase tracking-[0.24em] text-[#6E5F46] font-medium block">
                        0{idx + 1} · {service.tagline}
                      </span>
                      <h3 className="font-serif text-xl font-normal text-[#1C1C1E]">
                        {service.title}
                      </h3>
                      <p className="text-xs text-[#686157] leading-relaxed line-clamp-2">
                        {service.description}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#9B8B6E]/20 flex items-center justify-between">
                      <Link
                        href={`/services#${service.id}`}
                        className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#1C1C1E] inline-flex items-center gap-1"
                      >
                        <span>Explore</span>
                        <ArrowRight size={11} />
                      </Link>
                      <Link
                        href={`/contact?service=${service.id}`}
                        className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#6E5F46] underline underline-offset-4"
                      >
                        Enquire
                      </Link>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className={isGridMode ? "text-center pt-2" : "pt-2"}>
            <Button href={c?.primaryCtaHref || "/services"} variant="outline" size="md">
              {c?.primaryCtaLabel || "Explore All Suites"}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
};
