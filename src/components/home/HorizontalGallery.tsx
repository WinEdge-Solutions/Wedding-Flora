"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCms } from "@/components/cms/CmsProvider";
import { toYoutubeEmbedUrl } from "@/lib/youtube";
import { VIDEO_URLS } from "@/lib/content/videos";
import type { PageSectionConfig } from "@/lib/cms/types";
import { Play, Pause, Volume2, VolumeX, ExternalLink, Heart } from "lucide-react";

const FEATURE_TABS = [
  {
    id: "udaipur",
    label: "Udaipur Palaces",
    eyebrow: "UDAIPUR WEDDING PLANNERS • LAKE PICHOLA",
    titleBlack: "WATERFRONT WEDDINGS AT",
    titleRed: "UDAIPUR LAKE PALACES",
    desc: "Enjoy romantic boat processions, lakeside floral mandaps, and peaceful courtyard dinners at top Udaipur hotels—with full room blocks and guest travel managed smoothly.",
    image: "/images/destinations/hotels/the-leela-palace-udaipur.webp",
    video: VIDEO_URLS.reel2,
    href: "/destinations/udaipur",
  },
  {
    id: "jaipur",
    label: "Jaipur Venues",
    eyebrow: "JAIPUR WEDDING PLANNERS • PINK CITY",
    titleBlack: "GRAND CELEBRATIONS AT",
    titleRed: "JAIPUR FORTS & PALACES",
    desc: "We organize lively Sangeet dance nights, fresh mogra mandaps, and seamless 500+ guest hospitality at Jaipur's finest heritage palaces and 5-star wedding resorts.",
    image: "/images/hero-bg.jpg",
    video: VIDEO_URLS.heroBg,
    href: "/destinations/jaipur",
  },
  {
    id: "jodhpur",
    label: "Jodhpur Forts",
    eyebrow: "JODHPUR WEDDING PLANNERS • BLUE CITY",
    titleBlack: "ROYAL PALACE WEDDINGS AT",
    titleRed: "UMAID BHAWAN & JODHPUR",
    desc: "Plan unforgettable sunset dinners, live Rajasthani folk music, and grand Baraat processions with sweeping courtyard views of Mehrangarh Fort.",
    image: "/images/destinations/hotels/umaid-bhawan-palace-jodhpur.webp",
    video: VIDEO_URLS.reel1,
    href: "/destinations/jodhpur",
  },
  {
    id: "services",
    label: "Guest Care",
    eyebrow: "24/7 HOSPITALITY & LOGISTICS • PAN-INDIA",
    titleBlack: "WARM GUEST CARE",
    titleRed: "FROM AIRPORT TO VIDAAI",
    desc: "Every traveling relative gets airport tarmac pickups, fast hotel check-ins, room welcome baskets, and personal coordinators helping parents at every hour.",
    image: "/images/services/pinterest-hospitality.jpg",
    video: VIDEO_URLS.reel3,
    href: "/services",
  },
] as const;

const WATERMARKED_STRIP_IMAGES = new Set([
  "/images/reel-1-poster.jpg",
  "/images/reel-2-poster.jpg",
  "/images/reel-3-poster.jpg",
  "/images/service-varmala-mandap.jpg",
  "/images/hero/hero-slide-1.jpg",
  "/images/hero/hero-slide-2.jpg",
  "/images/hero/hero-slide-3.jpg",
  "/images/hero/hero-slide-4.jpg",
  "/images/hero/hero-slide-5.jpg",
]);

const EXTRA_STRIP_PLATES = [
  { imageUrl: "/images/hero/varmala-exchange.jpg", title: "Royal Courtyard Varmala", location: "Udaipur" },
  { imageUrl: "/images/destinations/hotels/the-leela-palace-udaipur.webp", title: "Lake Pichola Waterfront", location: "Udaipur" },
  { imageUrl: "/images/destinations/hotels/rambagh-palace.webp", title: "Rambagh Palace Facade", location: "Jaipur" },
  { imageUrl: "/images/destinations/hotels/umaid-bhawan-palace-jodhpur.webp", title: "Umaid Bhawan Palace", location: "Jodhpur" },
  { imageUrl: "/images/rituals/pinterest-ritual-varmala.jpg", title: "Palace Courtyard Jaimala", location: "Jaipur" },
  { imageUrl: "/images/services/pinterest-styling.jpg", title: "Vedic Floral Mandap", location: "Udaipur" },
  { imageUrl: "/images/services/pinterest-destination.jpg", title: "Candlelit Palace Evening", location: "Jodhpur" },
  { imageUrl: "/images/services/pinterest-slide-couple.jpg", title: "Sacred Bridal Portrait", location: "Jaipur" },
  { imageUrl: "/images/rituals/process-1.webp", title: "Morning Ritual Preparation", location: "Jaipur" },
  { imageUrl: "/images/rituals/process-2.webp", title: "Handwoven Floral Garland", location: "Udaipur" },
  { imageUrl: "/images/rituals/process-4.webp", title: "Sandstone Lanterns at Dusk", location: "Jodhpur" },
  { imageUrl: "/images/rituals/process-5.webp", title: "Traditional Folk Ensemble", location: "Jaisalmer" },
  { imageUrl: "/images/destinations/hotels/fairmont-jaipur.webp", title: "Fairmont Grand Courtyard", location: "Jaipur" },
  { imageUrl: "/images/destinations/hotels/alila-fort-bishangarh.webp", title: "Alila Fort Bishangarh", location: "Jaipur" },
];

const SPROCKETS = Array.from({ length: 128 }, (_, i) => i);

export function HorizontalGallery({ section }: { section?: PageSectionConfig }) {
  const cms = useCms();
  const c = section?.content;
  const youtubeChannel = cms.site.contact.youtube || "https://www.youtube.com/@weddingflora";

  // Assemble a dense, long 24-photo reel strip with unique imagery
  const stripFrames = useMemo(() => {
    const seen = new Set<string>();
    const combined: { id: string; imageUrl: string; title: string; location: string }[] = [];

    if (c?.mediaGallery && c.mediaGallery.length > 0) {
      c.mediaGallery.forEach((item, idx) => {
        if (item.url && !seen.has(item.url) && !WATERMARKED_STRIP_IMAGES.has(item.url)) {
          seen.add(item.url);
          combined.push({
            id: `cms-reel-${idx}`,
            imageUrl: item.url,
            title: item.caption || "Royal Celebration",
            location: item.location || "Rajasthan",
          });
        }
      });
    }

    for (const item of cms.collections.gallery) {
      if (item.imageUrl && !seen.has(item.imageUrl) && !WATERMARKED_STRIP_IMAGES.has(item.imageUrl)) {
        seen.add(item.imageUrl);
        combined.push({
          id: item.id,
          imageUrl: item.imageUrl,
          title: item.title,
          location: item.location,
        });
      }
    }

    if (combined.length < 12) {
      EXTRA_STRIP_PLATES.forEach((plate, idx) => {
        if (!seen.has(plate.imageUrl)) {
          seen.add(plate.imageUrl);
          combined.push({
            id: `plate-${idx}`,
            imageUrl: plate.imageUrl,
            title: plate.title,
            location: plate.location,
          });
        }
      });
    }

    return combined.slice(0, 20);
  }, [c, cms.collections.gallery]);

  const featureTabs =
    c?.showcaseTabs && c.showcaseTabs.length > 0 ? c.showcaseTabs : FEATURE_TABS;
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const activeFeature = featureTabs[activeFeatureIdx] || featureTabs[0];

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progressPct, setProgressPct] = useState(0);

  // Scroll-scrubbed long horizontal 35mm filmstrip track (Band 8)
  const filmSectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: filmSectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });
  const stripX = useTransform(smoothProgress, [0, 1], ["3%", "-78%"]);

  const cmsEmbedUrl = activeFeatureIdx === 0 ? toYoutubeEmbedUrl(c?.videoUrl) : null;

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    const next = !isMuted;
    el.muted = next;
    setIsMuted(next);
  };

  const handleSelectTab = (idx: number) => {
    setActiveFeatureIdx(idx);
    setIsPlaying(false);
    setProgressPct(0);
  };

  const eyebrow = c?.eyebrow || "Real Weddings Planned Across Rajasthan & India";
  const title = c?.title || "Inside a Wedding Flora Celebration";
  const rawSubtitle = c?.subtitle || "";
  const quoteText =
    !rawSubtitle ||
    rawSubtitle.toLowerCase().includes("swipe sideways") ||
    rawSubtitle.toLowerCase().includes("nothing is ever lost")
      ? "When every detail is cared for, families simply celebrate together."
      : rawSubtitle;

  return (
    <Section variant="ivory" className="!py-8 sm:!py-10 space-y-10 sm:space-y-12">
      {/* ── Band 6: Rotating Perforated Seal + Calligraphic Script Quote ── */}
      <Container size="narrow" className="text-center space-y-3.5">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="relative w-12 h-12 mx-auto flex items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full border border-dashed border-[#DDE6DA]/40 animate-[spin_18s_linear_infinite]" />
          <Heart className="w-4 h-4 text-[#FF2E8A] fill-[#FF2E8A]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="space-y-1"
        >
          <p className="font-script text-[24px] sm:text-[30px] leading-[34px] tracking-[0.5px] text-[#FFFFFF]">
            &ldquo;{quoteText}&rdquo;
          </p>
          <p className="font-script text-[20px] sm:text-[24px] leading-[26px] tracking-[0.5px] text-[#FF2E8A]">
            - {cms.site.name}
          </p>
        </motion.div>
      </Container>

      {/* ── Band 7: Soft Sage Rounded-20px Split Showcase with YouTube Player & Tabs ── */}
      <Container>
        <div className="twf-gold-rim-light rounded-[20px] bg-[#DDE6DA] border border-[#BFCDBE] p-5 sm:p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-video w-full rounded-[16px] overflow-hidden bg-[#000000] shadow-lg group/player">
                {cmsEmbedUrl ? (
                  <iframe
                    src={cmsEmbedUrl}
                    title={`${cms.site.name} Showcase Film`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <>
                    <video
                      key={activeFeature.video}
                      ref={videoRef}
                      src={activeFeature.video}
                      poster={activeFeature.image}
                      muted={isMuted}
                      loop
                      playsInline
                      controlsList="nodownload noplaybackrate"
                      disablePictureInPicture
                      onContextMenu={(e) => e.preventDefault()}
                      preload="metadata"
                      onTimeUpdate={(e) => {
                        const v = e.currentTarget;
                        if (v.duration > 0) {
                          setProgressPct((v.currentTime / v.duration) * 100);
                        }
                      }}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onClick={togglePlay}
                      className="w-full h-full object-cover cursor-pointer"
                    />

                    <div className="absolute top-0 inset-x-0 p-3.5 bg-gradient-to-b from-black/75 to-transparent flex items-center justify-between text-white pointer-events-none">
                      <span className="text-xs sm:text-sm font-sans font-medium truncate">
                        {cms.site.name} · {activeFeature.label}
                      </span>
                    </div>

                    {!isPlaying && (
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label="Play showcase video"
                        className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-black/70 hover:bg-[#FF2E8A] text-white flex items-center justify-center transition-colors shadow-xl"
                      >
                        <Play size={22} className="fill-current ml-0.5" />
                      </button>
                    )}

                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent pt-6 pb-3 px-3.5 space-y-2">
                      <div className="w-full h-[3px] rounded-full bg-white/25 overflow-hidden">
                        <div
                          className="h-full bg-[#FF2E8A] transition-all duration-150"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-white">
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={togglePlay}
                            aria-label={isPlaying ? "Pause video" : "Play video"}
                            className="p-1 hover:text-[#FF2E8A] transition-colors"
                          >
                            {isPlaying ? <Pause size={15} /> : <Play size={15} className="fill-current" />}
                          </button>
                          <button
                            type="button"
                            onClick={toggleMute}
                            aria-label={isMuted ? "Unmute video" : "Mute video"}
                            className="p-1 hover:text-[#FF2E8A] transition-colors"
                          >
                            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                          </button>
                        </div>

                        <a
                          href={youtubeChannel}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/70 hover:bg-[#FF2E8A] text-white text-[11px] font-medium transition-colors"
                        >
                          <svg className="w-3.5 h-3.5 fill-current text-[#FF2E8A] group-hover/player:text-white" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                          </svg>
                          <span>YouTube</span>
                          <ExternalLink size={10} />
                        </a>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#1B423A]">
                  {activeFeature.eyebrow}
                </p>
                <h2 className="font-editorial font-bold text-2xl sm:text-[34px] leading-tight text-[#12302A]">
                  {activeFeature.titleBlack}{" "}
                  <span className="italic font-bold text-[#FF2E8A] block sm:inline">{activeFeature.titleRed}</span>
                </h2>
                <p className="font-body-lato font-normal text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#183932] max-w-lg">
                  {activeFeature.desc}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <Link
                    href={activeFeature.href}
                    className="inline-flex items-center gap-1.5 font-engraved font-bold text-[11px] uppercase tracking-[0.14em] text-[#12302A] hover:text-[#FF2E8A] transition-colors"
                  >
                    <span>Explore {activeFeature.label}</span>
                    <ExternalLink size={12} />
                  </Link>
                  <a
                    href={youtubeChannel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-engraved font-bold text-[11px] uppercase tracking-[0.14em] text-[#1B423A] hover:text-[#FF2E8A] transition-colors"
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[#12302A]/15">
                {featureTabs.map((tab, i) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectTab(i)}
                    className={`px-3.5 py-1.5 rounded-full font-body-lato text-[12px] sm:text-[13px] font-bold tracking-[0.3px] transition-colors border ${
                      i === activeFeatureIdx
                        ? "bg-[#12302A] border-[#12302A] text-[#DDE6DA]"
                        : "bg-white/75 border-[#12302A]/20 text-[#12302A] hover:border-[#FF2E8A] hover:text-[#FF2E8A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* ── Band 8: LONG SCROLL-DRIVEN 35MM FILMSTRIP REEL PARALLAX (18 Unique Photos) ── */}
      <Container>
        <div ref={filmSectionRef} className="space-y-6">
          <SectionHeading eyebrow={eyebrow} title={title} className="mb-4 sm:mb-6" />

          <div className="twf-gold-rim relative w-full rounded-[20px] bg-[#0B1E1A] border border-[#DDE6DA]/15 py-4 sm:py-6 overflow-hidden shadow-xl">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-14 bg-gradient-to-r from-[#0B1E1A]/95 to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-14 bg-gradient-to-l from-[#0B1E1A]/95 to-transparent z-10" />
            <motion.div style={{ x: stripX }} className="w-max will-change-transform px-4 sm:px-6">
              {/* Continuous Top 35mm Soft Sage Film Perforations */}
              <div className="flex items-center gap-5 sm:gap-6 pb-3 sm:pb-4 px-2">
                {SPROCKETS.map((n) => (
                  <span
                    key={`top-${n}`}
                    className="w-4 h-3 sm:w-5 sm:h-3.5 rounded-[3px] bg-[#DDE6DA] shrink-0"
                  />
                ))}
              </div>

              {/* Long Panoramic Row of Cinema Frames */}
              <div className="flex items-center gap-4 sm:gap-5">
                {stripFrames.map((item, idx) => (
                  <Link
                    key={`${item.id}-${idx}`}
                    href="/gallery"
                    className="group relative w-[220px] sm:w-[300px] lg:w-[350px] aspect-[16/10] rounded-[12px] overflow-hidden bg-neutral-900 shrink-0"
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 220px, 350px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="trailer-content-wrap absolute inset-0" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-left space-y-0.5">
                      <p className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.18em] text-[#F8E5C1] line-clamp-1">
                        {item.location}
                      </p>
                      <h3 className="font-editorial font-bold text-[13.5px] sm:text-[15px] leading-snug text-[#FFFFFF] line-clamp-2">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Continuous Bottom 35mm White Film Perforations */}
              <div className="flex items-center gap-5 sm:gap-6 pt-3 sm:pt-4 px-2">
                {SPROCKETS.map((n) => (
                  <span
                    key={`bot-${n}`}
                    className="w-4 h-3 sm:w-5 sm:h-3.5 rounded-[3px] bg-[#DDE6DA] shrink-0"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
