"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Divider } from "@/components/ui/Divider";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export const Hero: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const cms = useCms();
  const c = section?.content;
  const videoRef = useRef<HTMLVideoElement>(null);

  const heroTitleLine1 = c?.title || "Weddings Shaped With";
  const heroHighlight = c?.titleHighlight || "Quiet";
  const heroLine2 = c?.subtitle || "Soul & Poise";
  const heroDesc =
    c?.paragraphs?.[0] ||
    "From intimate heritage estates in Udaipur to starlit courtyard celebrations across India, we curate unhurried multi-day celebrations tailored to your family.";
  const videoUrl = c?.videoUrl || "/videos/hero-bg.mp4";
  const fallbackImage = c?.imageUrl;
  const primaryLabel = c?.primaryCtaLabel || "Begin Your Story";
  const primaryHref = c?.primaryCtaHref || "/contact";
  const secondaryLabel = c?.secondaryCtaLabel || "View Celebrations";
  const secondaryHref = c?.secondaryCtaHref || "/celebrations";
  const showCrest = c?.showCrest === true;
  const showDivider = c?.showDivider === true;
  const isLeftAligned = section?.layout === "left-aligned";
  const overlayOpacity = (c?.overlayOpacity ?? 28) / 100;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.play().catch(() => {});
  }, []);

  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 600], [0, -50]);
  const heroOpacity = useTransform(scrollY, [0, 480], [1, 0]);
  const videoY = useTransform(scrollY, [0, 600], [0, 75]);
  const videoScale = useTransform(scrollY, [0, 600], [1.02, 1.1]);

  return (
    <section className="relative w-full min-h-[92vh] sm:min-h-screen flex items-end justify-center overflow-hidden bg-[#1C1C1E]">
      {/* Full-bleed background video / image */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          style={cms.theme.effects.enableParallax ? { y: videoY, scale: videoScale } : undefined}
          className="relative w-full h-full will-change-transform"
        >
          {videoUrl ? (
            <video
              key={videoUrl}
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              poster={fallbackImage}
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover object-center"
            >
              <source src={videoUrl} type="video/mp4" />
            </video>
          ) : fallbackImage ? (
            <Image
              src={fallbackImage}
              alt={heroTitleLine1}
              fill
              className="object-cover object-center"
              priority
            />
          ) : null}
        </motion.div>

        {/* Clean neutral atmospheric scrims — lets real wedding footage shine */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#1C1C1E]/40 to-transparent" />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: `rgba(28, 28, 30, ${overlayOpacity})` }}
        />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#1C1C1E]/90 via-[#1C1C1E]/45 to-transparent" />
      </div>

      {/* Editorial typography foreground */}
      <motion.div
        className="relative z-10 w-full pb-12 pt-32 sm:pb-16 lg:pb-20"
        style={cms.theme.effects.enableParallax ? { y: textY, opacity: heroOpacity } : undefined}
      >
        <Container className={isLeftAligned ? "text-left" : "text-center"}>
          <div
            className={`max-w-4xl space-y-4 sm:space-y-5 ${
              isLeftAligned ? "" : "mx-auto"
            }`}
          >
            {showCrest && (
              <motion.div
                className={`flex ${isLeftAligned ? "justify-start" : "justify-center"}`}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0}
              >
                <div className="relative w-12 h-12 sm:w-14 sm:h-14">
                  <Image
                    src={cms.site.logoEmblemUrl || "/images/logo-emblem.png"}
                    alt={`${cms.site.name} Crest`}
                    fill
                    sizes="(max-width: 640px) 48px, 56px"
                    className="object-contain"
                    priority
                  />
                </div>
              </motion.div>
            )}

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="font-display font-light text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] text-[#F5F0E8] tracking-[0.015em] leading-[1.08]"
            >
              {heroTitleLine1.split(/\s+/).filter(Boolean).map((word, wIdx) => {
                const isHighlighted =
                  heroHighlight && word.toLowerCase() === heroHighlight.toLowerCase();
                return (
                  <span
                    key={`${word}-${wIdx}`}
                    className={
                      isHighlighted
                        ? "italic font-normal text-[#E8D5CC] mr-[0.26em]"
                        : "mr-[0.26em]"
                    }
                  >
                    {word}
                  </span>
                );
              })}
              {heroLine2 && (
                <span className="block font-serif italic font-light text-2xl sm:text-4xl lg:text-[2.75rem] text-[#F5F0E8]/90 mt-1.5 sm:mt-2">
                  {heroLine2}
                </span>
              )}
            </motion.h1>

            {showDivider && (
              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2}>
                <Divider variant="gold" className="w-16 mx-auto my-3 border-[#B5A48B]/50" />
              </motion.div>
            )}

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className={`font-sans text-xs sm:text-sm lg:text-[15px] text-[#F5F0E8]/80 font-light max-w-xl leading-[1.8] ${
                isLeftAligned ? "" : "mx-auto"
              }`}
            >
              {heroDesc}
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className={`pt-2 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 ${
                isLeftAligned ? "justify-start" : "justify-center"
              }`}
            >
              <Link
                href={primaryHref}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 font-sans text-[11px] uppercase tracking-[0.22em] font-medium border border-[#F5F0E8]/70 text-[#F5F0E8] hover:bg-[#F5F0E8] hover:text-[#1C1C1E] transition-all duration-300 rounded-[2px] text-center"
              >
                {primaryLabel}
              </Link>

              {secondaryLabel && (
                <Link
                  href={secondaryHref}
                  className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#F5F0E8]/80 hover:text-[#E8D5CC] underline underline-offset-8 decoration-[#B5A48B]/60 transition-colors"
                >
                  {secondaryLabel}
                </Link>
              )}
            </motion.div>

            {/* Minimal architectural scroll line */}
            <div className={`pt-4 hidden sm:flex ${isLeftAligned ? "justify-start" : "justify-center"}`}>
              <div className="w-px h-8 bg-[#F5F0E8]/40" />
            </div>
          </div>
        </Container>
      </motion.div>
    </section>
  );
};
