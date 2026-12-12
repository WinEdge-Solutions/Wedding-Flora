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
import type { PageSectionConfig } from "@/lib/cms/types";
import { Play, Pause, Volume2, VolumeX, ExternalLink, Heart } from "lucide-react";

const FEATURE_TABS = [
  {
    id: "udaipur",
    label: "Lake Pichola",
    eyebrow: "WATERFRONT HERITAGE • UDAIPUR",
    titleBlack: "CURATED BUYOUTS AT",
    titleRed: "LAKE PICHOLA SANCTUARIES",
    desc: "Multi-day royal boat arrivals, floating lotus mandaps, and intimate candlelit courtyard dinners orchestrated across Udaipur's lakeside palaces.",
    image: "/images/reel-2-poster.jpg",
    video: "/videos/reel-2.mp4",
    href: "/destinations/udaipur",
  },
  {
    id: "jaipur",
    label: "Jaipur Palaces",
    eyebrow: "ARCHITECTURAL DECOR • JAIPUR",
    titleBlack: "DESIGNED FOR",
    titleRed: "PINK CITY FORTRESSES",
    desc: "Concert-grade sangeet stages, dawn flower auctions of scented mogra, and bespoke spatial scenography honoring Rajputana proportions.",
    image: "/images/hero-bg.jpg",
    video: "/videos/hero-bg.mp4",
    href: "/destinations/jaipur",
  },
  {
    id: "jodhpur",
    label: "Umaid Bhawan",
    eyebrow: "ROYAL BARAAT & SUFI • JODHPUR",
    titleBlack: "CHOREOGRAPHED IN",
    titleRed: "SANDSTONE CITADELS",
    desc: "Heritage rampart processions, curated folk ensembles, and unforgettable night productions beneath Mehrangarh's skyline.",
    image: "/images/reel-1-poster.jpg",
    video: "/videos/reel-1.mp4",
    href: "/destinations/jodhpur",
  },
  {
    id: "services",
    label: "Turnkey Hospitality",
    eyebrow: "WHITE-GLOVE CARE • PAN-INDIA",
    titleBlack: "SINGLE-POINT",
    titleRed: "FAMILY CONCIERGE",
    desc: "Airport tarmac welcomes, curated luxury fleets, multi-cuisine menus, and dedicated shadow directors present at every hour.",
    image: "/images/reel-3-poster.jpg",
    video: "/videos/reel-3.mp4",
    href: "/services",
  },
] as const;

const EXTRA_STRIP_PLATES = [
  { imageUrl: "/images/hero/hero-slide-1.jpg", title: "Royal Courtyard Arrival", location: "Udaipur" },
  { imageUrl: "/images/hero/hero-slide-2.jpg", title: "Vedic Mandap Dawn", location: "Jaipur" },
  { imageUrl: "/images/hero/hero-slide-3.jpg", title: "Candlelit Dinner Table", location: "Jodhpur" },
  { imageUrl: "/images/hero/hero-slide-4.jpg", title: "Palace Sangeet Stage", location: "Bikaner" },
  { imageUrl: "/images/hero/hero-slide-5.jpg", title: "Botanical Jaimala", location: "Pushkar" },
  { imageUrl: "/images/rituals/process-1.webp", title: "Morning Ritual Preparation", location: "Jaipur" },
  { imageUrl: "/images/rituals/process-2.webp", title: "Handwoven Floral Garland", location: "Udaipur" },
  { imageUrl: "/images/rituals/process-4.webp", title: "Sandstone Lanterns at Dusk", location: "Jodhpur" },
  { imageUrl: "/images/rituals/process-5.webp", title: "Traditional Folk Ensemble", location: "Jaisalmer" },
  { imageUrl: "/images/services/service-destination-management.webp", title: "Palace Hospitality Suite", location: "Ranthambore" },
  { imageUrl: "/images/services/service-hotel-bookings.webp", title: "Full Heritage Estate Buyout", location: "Udaipur" },
  { imageUrl: "/images/destinations/hotels/umaid-bhawan-palace-jodhpur.webp", title: "Umaid Bhawan Palace", location: "Jodhpur" },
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
        if (item.url && !seen.has(item.url)) {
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
      if (item.imageUrl && !seen.has(item.imageUrl)) {
        seen.add(item.imageUrl);
        combined.push({
          id: item.id,
          imageUrl: item.imageUrl,
          title: item.title,
          location: item.location,
        });
      }
    }

    if (combined.length < 10) {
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

    return combined.slice(0, 24);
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

  const eyebrow = c?.eyebrow || "Real Wedding Productions Made By Real Curators";
  const title = c?.title || "We Curate Living Heirlooms";

  return (
    <Section variant="ivory" className="space-y-16 sm:space-y-24">
      {/* ── Band 6: Rotating Perforated Seal + Calligraphic Script Quote ── */}
      <Container size="narrow" className="text-center space-y-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="relative w-14 h-14 mx-auto flex items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full border border-dashed border-[#000000]/35 animate-[spin_18s_linear_infinite]" />
          <Heart className="w-5 h-5 text-[#FF3333] fill-[#FF3333]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="space-y-1"
        >
          <p className="font-script text-[26px] sm:text-[32px] leading-[36px] tracking-[0.5px] text-[#000000]">
            &ldquo;{c?.subtitle || "Nothing is ever lost to us as long as we remember it."}&rdquo;
          </p>
          <p className="font-script text-[22px] sm:text-[26px] leading-[28px] tracking-[0.5px] text-[#FF3333]">
            - {cms.site.name}
          </p>
        </motion.div>
      </Container>

      {/* ── Band 7: #F2F2F2 Rounded-20px Split Showcase with YouTube Player & Tabs ── */}
      <Container>
        <div className="twf-gold-rim-light rounded-[20px] bg-[#F2F2F2] p-5 sm:p-8 lg:p-12">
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
                        className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-black/70 hover:bg-[#FF3333] text-white flex items-center justify-center transition-colors shadow-xl"
                      >
                        <Play size={22} className="fill-current ml-0.5" />
                      </button>
                    )}

                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent pt-6 pb-3 px-3.5 space-y-2">
                      <div className="w-full h-[3px] rounded-full bg-white/25 overflow-hidden">
                        <div
                          className="h-full bg-[#FF3333] transition-all duration-150"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-white">
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={togglePlay}
                            aria-label={isPlaying ? "Pause video" : "Play video"}
                            className="p-1 hover:text-[#FF3333] transition-colors"
                          >
                            {isPlaying ? <Pause size={15} /> : <Play size={15} className="fill-current" />}
                          </button>
                          <button
                            type="button"
                            onClick={toggleMute}
                            aria-label={isMuted ? "Unmute video" : "Mute video"}
                            className="p-1 hover:text-[#FF3333] transition-colors"
                          >
                            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                          </button>
                        </div>

                        <a
                          href={youtubeChannel}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-black/70 hover:bg-[#FF3333] text-white text-[11px] font-medium transition-colors"
                        >
                          <svg className="w-3.5 h-3.5 fill-current text-[#FF3333] group-hover/player:text-white" viewBox="0 0 24 24" aria-hidden="true">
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
                <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#736755]">
                  {activeFeature.eyebrow}
                </p>
                <h2 className="font-editorial font-bold text-2xl sm:text-[34px] leading-tight text-[#000000]">
                  {activeFeature.titleBlack}{" "}
                  <span className="italic font-bold text-[#FF3333] block sm:inline">{activeFeature.titleRed}</span>
                </h2>
                <p className="font-body-lato font-normal text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#262626] max-w-lg">
                  {activeFeature.desc}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <Link
                    href={activeFeature.href}
                    className="inline-flex items-center gap-1.5 font-engraved font-bold text-[11px] uppercase tracking-[0.14em] text-[#000000] hover:text-[#FF3333] transition-colors"
                  >
                    <span>Explore {activeFeature.label}</span>
                    <ExternalLink size={12} />
                  </Link>
                  <a
                    href={youtubeChannel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-engraved font-bold text-[11px] uppercase tracking-[0.14em] text-[#6E6352] hover:text-[#FF3333] transition-colors"
                  >
                    <span>Watch on YouTube</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-y-2 pt-4 border-t border-black/10">
                {featureTabs.map((tab, i) => (
                  <React.Fragment key={tab.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectTab(i)}
                      className={`font-body-lato text-[13px] sm:text-[14px] font-bold tracking-[0.4px] transition-colors ${
                        i === activeFeatureIdx
                          ? "text-[#000000]"
                          : "text-black/35 hover:text-black/75"
                      }`}
                    >
                      {tab.label}
                    </button>
                    {i < featureTabs.length - 1 && (
                      <span className="mx-3 text-black/15 select-none">|</span>
                    )}
                  </React.Fragment>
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

          <div className="twf-gold-rim relative w-full rounded-[20px] bg-[#000000] py-4 sm:py-6 overflow-hidden shadow-xl">
            <motion.div style={{ x: stripX }} className="w-max will-change-transform px-4 sm:px-6">
              {/* Continuous Top 35mm White Film Perforations */}
              <div className="flex items-center gap-5 sm:gap-6 pb-3 sm:pb-4 px-2">
                {SPROCKETS.map((n) => (
                  <span
                    key={`top-${n}`}
                    className="w-4 h-3 sm:w-5 sm:h-3.5 rounded-[3px] bg-[#FAFAFA] shrink-0"
                  />
                ))}
              </div>

              {/* Long Panoramic Row of 18 Unique Cinema Frames */}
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
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-left">
                      <p className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.18em] text-[#F8E5C1]">
                        {item.location}
                      </p>
                      <h3 className="font-editorial font-bold text-[14px] sm:text-[15px] text-[#FFFFFF] line-clamp-1">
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
                    className="w-4 h-3 sm:w-5 sm:h-3.5 rounded-[3px] bg-[#FAFAFA] shrink-0"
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
