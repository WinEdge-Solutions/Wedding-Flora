"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Disc3, Sparkles } from "lucide-react";
import { useCms } from "@/components/cms/CmsProvider";

const SCENES = [
  { id: "scene-1", num: 1, title: "Where it all began" },
  { id: "scene-2", num: 2, title: "The Craft & Soul" },
  { id: "scene-3", num: 3, title: "Exploring New Horizons" },
  { id: "scene-4", num: 4, title: "Signature Palaces & Firsts" },
  { id: "scene-5", num: 5, title: "Empowering Craftsmanship" },
  { id: "scene-6", num: 6, title: "Becoming Timeless" },
] as const;

const HANGING_PHOTOS = [
  { src: "/images/rituals/process-1.webp", caption: "Dawn Floral Market", rotate: -3 },
  { src: "/images/hero/hero-slide-2.jpg", caption: "Palace Courtyard Study", rotate: 2 },
  { src: "/images/service-varmala-mandap.jpg", caption: "First Sacred Mandap", rotate: 3 },
  { src: "/images/rituals/process-3.webp", caption: "Marigold & Turmeric", rotate: -2 },
  { src: "/images/hero/hero-slide-3.jpg", caption: "Candlelit Tablescape", rotate: -2.5 },
  { src: "/images/services/service-social-gatherings.webp", caption: "Mughal Garden High Tea", rotate: 2.5 },
];

const TIMELINE_MILESTONES = [
  { year: "2014", title: "Jaipur Founding Atelier", image: "/images/hero/hero-slide-1.jpg" },
  { year: "2016", title: "First Lake Pichola Buyout", image: "/images/reel-2-poster.jpg" },
  { year: "2018", title: "In-House Botanical Workshop", image: "/images/service-varmala-mandap.jpg" },
  { year: "2020", title: "Pan-Rajasthan Palace Network", image: "/images/destinations/hotels/umaid-bhawan-palace-jodhpur.webp" },
];

const PARALLAX_ESTATES = [
  { year: "2022", title: "RAMBAGH PALACE", city: "Jaipur", src: "/images/destinations/hotels/fairmont-jaipur.webp" },
  { year: "2023", title: "OBEROI UDAIVILAS", city: "Udaipur", src: "/images/destinations/hotels/the-oberoi-udaivilas.webp" },
  { year: "2023", title: "UMAID BHAWAN", city: "Jodhpur", src: "/images/destinations/hotels/umaid-bhawan-palace-jodhpur.webp" },
  { year: "2024", title: "THE LEELA PALACE", city: "Lake Pichola", src: "/images/destinations/hotels/the-leela-palace-udaipur.webp" },
  { year: "2024", title: "SIX SENSES BARWARA", city: "Ranthambore", src: "/images/destinations/hotels/six-senses-fort-barwara.webp" },
  { year: "2024", title: "SURYAGARH CITADEL", city: "Jaisalmer", src: "/images/destinations/hotels/suryagarh-jaisalmer.webp" },
  { year: "2025", title: "ALILA FORT", city: "Bishangarh", src: "/images/destinations/hotels/alila-fort-bishangarh.webp" },
  { year: "2025", title: "TAJ ARAVALI", city: "Udaipur", src: "/images/destinations/hotels/taj-aravali-resort-spa.webp" },
  { year: "2025", title: "CHOMU HERITAGE", city: "Jaipur", src: "/images/destinations/hotels/chomu-palace-chomu.webp" },
];

const FIRST_POLAROIDS = [
  { label: "Botanical Mandaps", image: "/images/service-varmala-mandap.jpg", rotate: -6, xOffset: -30 },
  { label: "Lakefront Processions", image: "/images/reel-2-poster.jpg", rotate: 5, xOffset: 24 },
  { label: "Concert Sangeets", image: "/images/service-sangeet-dance.jpg", rotate: -3, xOffset: -14 },
  { label: "Royal Receptions", image: "/images/service-crystal-reception.jpg", rotate: 2, xOffset: 10 },
];

const FILM_SPROCKETS = Array.from({ length: 48 }, (_, i) => i);

function TornEdge({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1200 28"
      preserveAspectRatio="none"
      className={`w-full h-4 sm:h-6 block ${flip ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path
        d="M0 0 H1200 V14 L1172 22 L1145 10 L1116 24 L1082 11 L1046 25 L1012 13 L976 23 L942 9 L906 24 L868 12 L832 21 L798 8 L762 24 L726 11 L690 22 L654 10 L618 25 L580 12 L546 21 L508 9 L472 24 L436 13 L398 22 L362 9 L328 24 L290 12 L254 21 L218 10 L182 25 L146 11 L110 22 L74 10 L38 23 L14 14 L0 19 Z"
        fill="#FAFAFA"
      />
    </svg>
  );
}

function TornPaperBanner({
  sceneNum,
  title,
  withBalloons = false,
}: {
  sceneNum: number;
  title: string;
  withBalloons?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const balloonY1 = useTransform(scrollYProgress, [0, 1], [35, -55]);
  const balloonY2 = useTransform(scrollYProgress, [0, 1], [55, -35]);

  return (
    <div ref={ref} className="relative bg-[#FF3333] text-[#FFFFFF] overflow-visible">
      <TornEdge />
      {withBalloons && (
        <>
          <motion.div
            style={{ y: balloonY1 }}
            className="hidden sm:flex flex-col items-center absolute -bottom-10 left-[14%] z-20 pointer-events-none"
          >
            <div className="w-16 h-20 rounded-full bg-gradient-to-b from-[#FF3333] to-[#C61A1A] border border-white/40 shadow-xl flex items-center justify-center text-center px-1">
              <span className="font-script text-[10px] text-white leading-tight">
                Wedding
                <br />
                Flora
              </span>
            </div>
            <div className="w-0.5 h-4 border-x border-white/50" />
            <div className="w-4 h-3 bg-[#F8E5C1] rounded-b-sm border border-black/20" />
          </motion.div>

          <motion.div
            style={{ y: balloonY2 }}
            className="hidden sm:flex flex-col items-center absolute -top-6 right-[14%] z-20 pointer-events-none"
          >
            <div className="w-11 h-14 rounded-full bg-gradient-to-b from-[#FF3333] to-[#B91C1C] border border-white/40 shadow-lg flex items-center justify-center">
              <span className="w-2 h-2 rounded-full bg-white/80" />
            </div>
            <div className="w-0.5 h-3 border-x border-white/50" />
            <div className="w-3 h-2.5 bg-[#F8E5C1] rounded-b-sm" />
          </motion.div>
        </>
      )}

      <div className="py-12 sm:py-16 px-6 text-center space-y-2 relative z-10">
        <p className="font-engraved font-bold text-[11px] uppercase tracking-[0.22em] text-[#FFFFFF]/90">
          Scene {sceneNum}
        </p>
        <h2 className="font-script font-bold text-4xl sm:text-5xl lg:text-6xl text-[#FFFFFF] leading-tight">
          {title}
        </h2>
      </div>
      <TornEdge flip />
    </div>
  );
}

function CurvedCutArrow({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center py-8 sm:py-12 select-none">
      <svg viewBox="0 0 120 75" className="w-24 h-16 text-[#FF3333]" fill="none" aria-hidden="true">
        <path
          d="M20 5 C65 10, 74 36, 56 64"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        <path
          d="M50 56 L56 66 L64 58"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="px-5 py-1.5 rounded-full border border-dashed border-[#FF3333]/55 font-serif italic text-xs text-[#FF3333] tracking-wide">
        {label}
      </span>
    </div>
  );
}

function HangingPolaroidBranch() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const swayA = useTransform(scrollYProgress, [0, 1], [-2.5, 2.5]);
  const swayB = useTransform(scrollYProgress, [0, 1], [2.5, -2.5]);

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <div className="lg:col-span-7 relative pt-6">
        <svg viewBox="0 0 600 42" className="w-full h-9 text-[#8B6B4D]" fill="none" aria-hidden="true">
          <path
            d="M4 22 C130 14, 240 28, 355 18 C450 10, 520 20, 592 14"
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M150 20 C175 10, 195 6, 215 8"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>

        <div className="grid grid-cols-3 gap-3 sm:gap-5 px-2 sm:px-6 -mt-2">
          {HANGING_PHOTOS.map((photo, idx) => (
            <motion.div
              key={photo.caption}
              style={{ rotate: idx % 2 === 0 ? swayA : swayB }}
              className="flex flex-col items-center"
            >
              <div className={`w-px bg-[#8B8171]/60 ${idx < 3 ? "h-5 sm:h-7" : "h-6 sm:h-9"}`} />
              <div
                className="w-full bg-[#FFFFFF] p-1.5 sm:p-2 rounded-[6px] shadow-[0_10px_28px_rgba(0,0,0,0.12)] border border-[#E0E0E0] transition-transform duration-300 hover:scale-105 hover:z-10"
                style={{ transform: `rotate(${photo.rotate}deg)` }}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-[#F2F2F2]">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    sizes="(max-width: 768px) 30vw, 180px"
                    className="object-cover"
                  />
                </div>
                <p className="text-[9px] sm:text-[10px] font-serif italic text-[#838383] text-center pt-1.5 truncate">
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-3.5">
        <div className="flex items-center gap-2 text-[#FF3333] font-engraved font-bold text-[11px] uppercase tracking-[0.2em]">
          <Sparkles size={14} />
          <span>Rooted in Jaipur</span>
        </div>
        <h3 className="font-editorial font-bold text-3xl sm:text-4xl text-[#000000] leading-tight">
          How Wedding Flora Started
        </h3>
        <p className="font-body-lato font-normal text-sm sm:text-[15px] text-[#262626] leading-relaxed">
          Started in Jaipur out of a love for Rajasthani palaces and fresh Indian flowers, we help families enjoy multi-day weddings where rituals feel peaceful, natural, and warmly hosted.
        </p>
      </div>
    </div>
  );
}

function TimelineTrackBlock() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const trackX = useTransform(scrollYProgress, [0, 1], ["12%", "-32%"]);

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center py-6">
      <div className="lg:col-span-5 space-y-2.5">
        <span className="font-engraved font-bold text-xs tracking-[0.22em] text-[#FF3333] block">
          2014 – 2020
        </span>
        <h3 className="font-editorial font-bold text-2xl sm:text-3xl text-[#000000] leading-tight">
          With Care and Hard Work, Wedding Flora Grew From One Courtyard Wedding Into A{" "}
          <span className="italic font-bold text-[#FF3333]">Trusted Rajasthan Wedding Planner.</span>
        </h3>
      </div>

      <div className="lg:col-span-7 overflow-hidden">
        <motion.div style={{ x: trackX }} className="flex items-end gap-5 sm:gap-7 w-max pb-4">
          {TIMELINE_MILESTONES.map((m, i) => (
            <div key={m.year} className={`w-48 sm:w-56 shrink-0 space-y-2 ${i % 2 === 1 ? "pb-8" : ""}`}>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF3333]" />
                <span className="font-engraved font-bold text-sm text-[#000000]">{m.year}</span>
              </div>
              <div className="relative aspect-[16/10] w-full rounded-[14px] overflow-hidden bg-[#F2F2F2] border border-[#E0E0E0] shadow-sm">
                <Image src={m.image} alt={m.title} fill sizes="224px" className="object-cover" />
              </div>
              <p className="text-xs font-body-lato font-bold text-[#262626]">{m.title}</p>
            </div>
          ))}
        </motion.div>
        <div className="h-px w-full bg-[#E0E0E0]" />
      </div>
    </div>
  );
}

function CounterFilmStripsBlock() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const topX = useTransform(smooth, [0, 1], ["4%", "-46%"]);
  const botX = useTransform(smooth, [0, 1], ["-38%", "6%"]);

  const rowA = [
    "/images/hero/hero-slide-1.jpg",
    "/images/hero/hero-slide-2.jpg",
    "/images/service-varmala-mandap.jpg",
    "/images/service-sangeet-dance.jpg",
    "/images/rituals/process-2.webp",
    "/images/destinations/hotels/the-oberoi-udaivilas.webp",
    "/images/destinations/hotels/fairmont-jaipur.webp",
  ];

  const rowB = [
    "/images/service-crystal-reception.jpg",
    "/images/services/service-destination-management.webp",
    "/images/services/service-experiential-events.webp",
    "/images/rituals/process-5.webp",
    "/images/hero/hero-slide-4.jpg",
    "/images/destinations/hotels/suryagarh-jaisalmer.webp",
    "/images/destinations/hotels/alila-fort-bishangarh.webp",
  ];

  const renderStrip = (images: string[], motionX: typeof topX, keyPrefix: string) => (
    <div className="twf-gold-rim w-full bg-[#000000] rounded-[18px] py-3.5 sm:py-4 overflow-hidden">
      <motion.div style={{ x: motionX }} className="w-max px-4 will-change-transform">
        <div className="flex items-center gap-5 pb-2.5">
          {FILM_SPROCKETS.map((n) => (
            <span key={`${keyPrefix}-t-${n}`} className="w-3.5 h-2.5 rounded-[2px] bg-[#FAFAFA] shrink-0" />
          ))}
        </div>
        <div className="flex items-center gap-4">
          {images.map((src, i) => (
            <div
              key={`${keyPrefix}-img-${i}`}
              className="relative w-52 sm:w-72 aspect-[16/10] rounded-[10px] overflow-hidden shrink-0 bg-neutral-900"
            >
              <Image src={src} alt="Wedding Flora Production" fill sizes="288px" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="flex items-center gap-5 pt-2.5">
          {FILM_SPROCKETS.map((n) => (
            <span key={`${keyPrefix}-b-${n}`} className="w-3.5 h-2.5 rounded-[2px] bg-[#FAFAFA] shrink-0" />
          ))}
        </div>
      </motion.div>
    </div>
  );

  return (
    <div ref={ref} className="space-y-12">
      <div className="text-center space-y-1.5">
        <p className="font-engraved font-bold text-sm sm:text-base uppercase tracking-[0.18em] text-[#000000]">
          We Have Planned Over 350 Joyful Indian Weddings
        </p>
      </div>

      {renderStrip(rowA, topX, "s3a")}

      <div className="text-center space-y-1.5 py-2">
        <p className="font-engraved font-bold text-[11px] uppercase tracking-[0.22em] text-[#6E6352]">The Team Gets</p>
        <h3 className="font-editorial font-bold text-4xl sm:text-6xl text-[#FF3333]">
          Bigger
        </h3>
        <p className="font-editorial font-bold text-lg sm:text-xl text-[#000000] pt-2">
          Our Flagship Jaipur Studio Opens Its Doors
        </p>
      </div>

      {renderStrip(rowB, botX, "s3b")}
    </div>
  );
}

function ParallaxSanctuaryGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const colYMid = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <div ref={ref} className="space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2.5">
        <h3 className="font-editorial font-bold text-2xl sm:text-4xl text-[#000000] leading-tight">
          Trusted by Top <span className="italic font-bold text-[#FF3333]">Palaces &amp; 5-Star Resorts</span> Across Rajasthan
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 items-start">
        {[0, 1, 2].map((colIdx) => {
          const colItems = PARALLAX_ESTATES.filter((_, idx) => idx % 3 === colIdx);
          const content = colItems.map((item) => (
            <div key={item.title} className="group relative aspect-[4/3] rounded-[16px] overflow-hidden bg-black">
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="trailer-content-wrap absolute inset-0" />
              <div className="absolute bottom-3.5 left-4 right-4 text-left">
                <span className="text-[10px] font-engraved font-bold uppercase tracking-[0.18em] text-[#F8E5C1] block">
                  {item.year} · {item.city}
                </span>
                <h4 className="font-editorial font-bold text-base sm:text-lg text-[#FFFFFF]">
                  {item.title}
                </h4>
              </div>
            </div>
          ));

          if (colIdx === 1) {
            return (
              <motion.div key={colIdx} style={{ y: colYMid }} className="space-y-4 sm:space-y-5">
                {content}
              </motion.div>
            );
          }

          return (
            <div key={colIdx} className="space-y-4 sm:space-y-5">
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CameraEjectionStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  const y0 = useTransform(smooth, [0.05, 0.25], [140, -145]);
  const op0 = useTransform(smooth, [0.04, 0.14], [0, 1]);

  const y1 = useTransform(smooth, [0.24, 0.48], [160, -125]);
  const op1 = useTransform(smooth, [0.22, 0.34], [0, 1]);

  const y2 = useTransform(smooth, [0.46, 0.7], [170, -105]);
  const op2 = useTransform(smooth, [0.44, 0.56], [0, 1]);

  const y3 = useTransform(smooth, [0.68, 0.92], [180, -85]);
  const op3 = useTransform(smooth, [0.66, 0.8], [0, 1]);

  const bg = useTransform(smooth, [0, 0.5, 1], ["#D62020", "#C59867", "#7D95AB"]);

  const anims = [
    { y: y0, opacity: op0 },
    { y: y1, opacity: op1 },
    { y: y2, opacity: op2 },
    { y: y3, opacity: op3 },
  ];

  return (
    <div ref={stageRef} className="relative h-[220vh]">
      <motion.div
        style={{ backgroundColor: bg }}
        className="sticky top-0 h-[85vh] min-h-[540px] rounded-[20px] overflow-hidden flex flex-col items-center justify-between py-10 px-4 shadow-2xl"
      >
        <p className="relative z-10 font-serif text-xs sm:text-sm uppercase tracking-[2.5px] text-white/95 text-center max-w-xl">
          Custom Floral Mandaps, Live Sangeet Stages &amp; Calm Guest Care Across India
        </p>

        <div className="relative flex-1 w-full flex items-center justify-center">
          <span className="font-script text-6xl sm:text-8xl lg:text-9xl text-[#F8E5C1]/85 select-none pointer-events-none">
            Our Firsts
          </span>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {FIRST_POLAROIDS.map((card, i) => (
              <motion.div
                key={card.label}
                style={{
                  y: anims[i].y,
                  opacity: anims[i].opacity,
                  rotate: card.rotate,
                  x: card.xOffset,
                }}
                className="absolute w-44 sm:w-56 bg-white p-2 sm:p-2.5 pb-6 rounded-[6px] shadow-[0_22px_50px_rgba(0,0,0,0.4)]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-black">
                  <Image src={card.image} alt={card.label} fill sizes="224px" className="object-cover" />
                </div>
                <p className="font-serif text-xs sm:text-sm text-[#000000] text-center pt-2 font-medium">
                  {card.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative z-20 -mb-12 w-72 sm:w-96 select-none pointer-events-none">
          <svg viewBox="0 0 380 155" className="w-full h-auto drop-shadow-2xl" aria-hidden="true">
            <rect x="20" y="28" width="340" height="36" rx="8" fill="#E5E5E5" stroke="#222" strokeWidth="2" />
            <rect x="120" y="6" width="140" height="28" rx="6" fill="#D4D4D4" stroke="#222" strokeWidth="2" />
            <rect x="52" y="16" width="30" height="12" rx="3" fill="#222222" />
            <circle cx="315" cy="24" r="10" fill="#181818" stroke="#999" strokeWidth="2" />
            <circle cx="315" cy="24" r="4" fill="#FF3333" />
            <rect x="170" y="12" width="40" height="14" rx="2" fill="#181818" />
            <rect x="20" y="62" width="340" height="92" rx="8" fill="#141414" />
            <circle cx="190" cy="112" r="54" fill="#2C2C2C" stroke="#E5E5E5" strokeWidth="3" />
            <circle cx="190" cy="112" r="42" fill="#0B0B0B" stroke="#444" strokeWidth="2" />
            <circle cx="190" cy="112" r="24" fill="#181818" />
            <circle cx="182" cy="104" r="6" fill="rgba(255,255,255,0.22)" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}

function RotatingVinylSleeve() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const vinylY = useTransform(scrollYProgress, [0, 0.55], [40, -56]);

  return (
    <div ref={ref} className="py-10 sm:py-16 text-center space-y-8">
      <p className="font-serif text-xl sm:text-2xl uppercase tracking-[2px] text-[#000000] max-w-2xl mx-auto">
        Every Celebration Thoughtfully Planned — From First Ceremony to Final Song
      </p>

      <div className="relative w-56 sm:w-64 mx-auto pt-16">
        <motion.div
          style={{ y: vinylY }}
          className="mx-auto w-44 h-44 sm:w-48 sm:h-48 rounded-full animate-[spin_10s_linear_infinite] shadow-xl flex items-center justify-center"
        >
          <div
            className="w-full h-full rounded-full flex items-center justify-center"
            style={{
              background:
                "repeating-radial-gradient(circle at center, #0d0d0d 0px, #0d0d0d 3px, #1e1e1e 4px, #101010 5px)",
            }}
          >
            <Disc3 className="w-16 h-16 text-[#FF3333]/90" />
          </div>
        </motion.div>

        <div className="relative z-10 -mt-24 rounded-[14px] bg-[#D91F1F] text-white p-8 shadow-2xl border border-white/15">
          <span className="font-serif text-lg uppercase tracking-[3px] block">Originals</span>
          <span className="font-script text-2xl text-[#F8E5C1] block mt-1">Wedding Flora</span>
        </div>
      </div>
    </div>
  );
}

function ArtisanMonochromeStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", "-30%"]);

  const imgs = [
    "/images/rituals/process-1.webp",
    "/images/rituals/process-2.webp",
    "/images/rituals/process-4.webp",
    "/images/rituals/process-6.webp",
    "/images/services/service-space-management.webp",
    "/images/services/service-destination-wedding-planning.webp",
  ];

  return (
    <div ref={ref} className="bg-[#FF3333] text-white pb-16 sm:pb-24 px-4 sm:px-8 overflow-hidden space-y-10">
      <div className="max-w-3xl mx-auto text-center space-y-3">
        <h3 className="font-editorial font-bold text-2xl sm:text-4xl text-[#F8E5C1] leading-tight">
          We Accept Only Select Weddings Each Season So Every Family Gets Complete Attention.
        </h3>
        <p className="font-body-lato font-normal text-xs sm:text-sm text-white/95 max-w-xl mx-auto leading-relaxed">
          From fresh garland weavers to sound engineers and hotel hospitality managers across Rajasthan, our dedicated team works smoothly behind the scenes for your family.
        </p>
      </div>

      <motion.div style={{ x }} className="flex items-center gap-4 sm:gap-5 w-max">
        {imgs.map((src, i) => (
          <div
            key={i}
            className="relative w-56 sm:w-72 aspect-[4/3] rounded-[12px] overflow-hidden bg-black shrink-0 grayscale contrast-125 shadow-xl"
          >
            <Image src={src} alt="Wedding Flora Craft Team" fill sizes="288px" className="object-cover" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function OurStoryExperience() {
  const cms = useCms();
  const [activeScene, setActiveScene] = useState(1);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-scene]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const num = Number(entry.target.getAttribute("data-scene"));
            if (!Number.isNaN(num)) setActiveScene(num);
          }
        });
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const jumpToScene = (num: number) => {
    const el = document.getElementById(`scene-${num}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="bg-[#FAFAFA] text-[#000000] relative">
      {/* Mobile Compact Scene Jump Bar */}
      <div className="lg:hidden sticky top-[56px] z-30 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-[#E0E0E0] px-4 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <span className="text-[11px] font-medium text-[#838383] mr-1 shrink-0">WF&apos;s Story //</span>
        {SCENES.map((s) => (
          <button
            key={s.num}
            type="button"
            onClick={() => jumpToScene(s.num)}
            className={`px-3 py-1 rounded-full text-xs shrink-0 transition-colors ${
              activeScene === s.num
                ? "bg-[#FF3333] text-white font-medium"
                : "bg-[#F2F2F2] text-[#000000]"
            }`}
          >
            Scene {s.num}
          </button>
        ))}
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex gap-6 lg:gap-10">
        {/* Desktop Sticky Left Scene Index */}
        <aside className="hidden lg:block w-32 shrink-0 pt-6">
          <div className="sticky top-20 space-y-6">
            <p className="font-sans text-[12px] font-medium text-[#000000]">WF&apos;s Story //</p>
            <ul className="space-y-3 font-sans text-xs">
              {SCENES.map((s) => {
                const active = activeScene === s.num;
                return (
                  <li key={s.num}>
                    <button
                      type="button"
                      onClick={() => jumpToScene(s.num)}
                      className={`text-left transition-all flex items-center gap-1.5 ${
                        active
                          ? "text-[#FF3333] font-medium"
                          : "text-[#838383] hover:text-[#000000]"
                      }`}
                    >
                      {active ? <span>- Scene {s.num}</span> : <span>{s.num}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Main Continuous 6-Scene Story Flow */}
        <div className="flex-1 min-w-0 space-y-12 pb-12">
          {/* PROLOGUE HERO */}
          <section className="relative rounded-[20px] overflow-hidden bg-[#000000] min-h-[75vh] sm:min-h-[82vh] flex flex-col justify-end p-8 sm:p-14 text-center">
            <Image
              src="/images/hero/hero-slide-1.jpg"
              alt="Wedding Flora Palace Celebration Story"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/20" />
            <div className="relative z-10 max-w-xl mx-auto space-y-3 pb-4">
              <h1 className="font-editorial font-bold text-3xl sm:text-5xl text-[#FFFFFF] leading-tight">
                {cms.site.name}.
                <br />
                Based On A True Story.
              </h1>
              <button
                type="button"
                onClick={() => jumpToScene(1)}
                aria-label="Scroll to Scene 1"
                className="mx-auto mt-4 w-9 h-9 rounded-full border border-white/50 text-white hover:bg-white hover:text-black flex items-center justify-center animate-bounce transition-colors"
              >
                <ArrowDown size={15} />
              </button>
            </div>
          </section>

          {/* ══ SCENE 1: Where it all began ═════════════════════════════ */}
          <section id="scene-1" data-scene={1} className="scroll-mt-10">
            <TornPaperBanner sceneNum={1} title="Where it all began" />

            <div className="space-y-16 sm:space-y-24 py-10">
              <div className="text-center max-w-3xl mx-auto space-y-2">
                <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.24em] text-[#736755]">
                  A Spark of Inspiration
                </p>
                <h3 className="font-editorial font-bold text-3xl sm:text-5xl text-[#000000] leading-tight">
                  The best way to predict the future is to create it
                </h3>
              </div>

              <HangingPolaroidBranch />
              <CurvedCutArrow label="Cut to" />
              <TimelineTrackBlock />
              <CurvedCutArrow label="Jump to 2020" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/3] rounded-[18px] overflow-hidden bg-black">
                    <Image
                      src="/images/destinations/hotels/umaid-bhawan-palace-jodhpur.webp"
                      alt="Milestone Heritage Celebration"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="lg:col-span-7 relative py-4">
                  <span className="font-editorial font-bold text-[80px] sm:text-[130px] text-[#000000]/10 leading-none block select-none">
                    2020
                  </span>
                  <p className="font-editorial font-bold text-lg sm:text-xl text-[#000000] -mt-6 sm:-mt-10 relative z-10">
                    ...and continues crafting royal celebrations{" "}
                    <span className="text-[#FF3333] italic">day and night.</span>
                  </p>
                </div>
              </div>

              <div className="space-y-12 py-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="flex items-center gap-4">
                    <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-[16px] overflow-hidden shrink-0 grayscale bg-[#F2F2F2]">
                      <Image src="/images/rituals/process-6.webp" alt="Creative Lead" fill sizes="120px" className="object-cover" />
                    </div>
                    <div className="px-5 py-3 rounded-full border border-dashed border-[#000000]/30 bg-white text-xs sm:text-sm font-serif italic">
                      &ldquo;Ready to make every palace courtyard feel warm?&rdquo;
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-4">
                    <div className="px-5 py-3 rounded-full border border-dashed border-[#FF3333]/50 bg-white text-xs sm:text-sm font-serif italic text-[#FF3333]">
                      &ldquo;Every flower garland and candle checked with care.&rdquo;
                    </div>
                    <div className="relative w-24 h-28 sm:w-28 sm:h-32 rounded-[16px] overflow-hidden shrink-0 grayscale bg-[#F2F2F2]">
                      <Image src="/images/rituals/process-7.webp" alt="Design Director" fill sizes="120px" className="object-cover" />
                    </div>
                  </div>
                </div>

                <div className="max-w-2xl mx-auto text-center space-y-5">
                  <div className="relative aspect-[16/10] w-full rounded-[20px] overflow-hidden bg-black">
                    <Image
                      src="/images/services/service-destination-management.webp"
                      alt="Wedding Flora Curatorial Team"
                      fill
                      sizes="(max-width: 768px) 100vw, 672px"
                      className="object-cover"
                    />
                  </div>
                  <h4 className="font-editorial font-bold text-2xl sm:text-3xl text-[#000000]">
                    One Dedicated <span className="italic font-bold text-[#FF3333]">Team</span> Under One Roof
                  </h4>
                  <p className="font-body-lato font-normal text-xs sm:text-sm text-[#262626]">
                    Venue specialists, floral designers, sound engineers, and family hospitality coordinators working together so you only talk to one calm team.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ══ SCENE 2: The Craft & Soul ══════════════════════════════ */}
          <section id="scene-2" data-scene={2} className="scroll-mt-10">
            <TornPaperBanner sceneNum={2} title="The Craft & Soul" />

            <div className="space-y-12 py-10">
              <div className="text-center space-y-1.5">
                <span className="inline-block px-4 py-1 rounded-full border border-dashed border-[#000000]/30 font-engraved font-bold text-[10px] uppercase tracking-[0.16em]">
                  location
                </span>
                <p className="font-body-lato font-bold text-xs text-[#525252]">Adarsh Nagar Office, Jaipur</p>
                <h3 className="font-editorial font-bold text-xl sm:text-2xl text-[#FF3333]">
                  Personal Attention for Every Wedding We Plan
                </h3>
              </div>

              <CurvedCutArrow label="cut to" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-3">
                  <h3 className="font-editorial font-bold text-2xl sm:text-4xl text-[#000000] leading-tight">
                    Indian Tradition &amp; Modern Comfort{" "}
                    <span className="italic font-bold text-[#FF3333]">Across Rajasthan Palaces.</span>
                  </h3>
                  <p className="font-body-lato font-normal text-sm sm:text-[15px] text-[#262626] leading-relaxed">
                    From lakeside mandaps in Udaipur to sunset palace dinners in Jaipur and Jodhpur, every Wedding Flora team member makes sure guests feel warmly hosted.
                  </p>
                </div>
                <div className="lg:col-span-6 relative flex justify-center">
                  <div className="relative w-72 sm:w-80 aspect-[4/5] rounded-[20px] overflow-hidden grayscale bg-black">
                    <Image
                      src="/images/service-crystal-reception.jpg"
                      alt="Sacred Celebration"
                      fill
                      sizes="320px"
                      className="object-cover"
                    />
                  </div>
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#FF3333] border-4 border-white shadow-xl flex items-center justify-center absolute -bottom-4 left-4 sm:left-10 animate-[spin_22s_linear_infinite]">
                    <span className="font-script text-lg text-white">Flora</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ══ SCENE 3: Exploring New Horizons ════════════════════════ */}
          <section id="scene-3" data-scene={3} className="scroll-mt-10">
            <TornPaperBanner sceneNum={3} title="Exploring New Horizons" withBalloons />
            <div className="py-10">
              <CounterFilmStripsBlock />
            </div>
          </section>

          {/* ══ SCENE 4: Signature Palaces & Firsts ═════════════════════ */}
          <section id="scene-4" data-scene={4} className="scroll-mt-10">
            <TornPaperBanner sceneNum={4} title="Signature Palaces & Firsts" />

            <div className="space-y-16 sm:space-y-24 py-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 flex justify-center">
                  <div className="bg-white p-3 pb-8 rounded-[8px] shadow-2xl border border-[#E0E0E0] -rotate-3 w-64 sm:w-72">
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] bg-black">
                      <Image
                        src="/images/hero-royal-stage.jpg"
                        alt="Royal Baraat Production"
                        fill
                        sizes="288px"
                        className="object-cover"
                      />
                    </div>
                    <p className="font-script text-2xl text-[#000000] text-center pt-3">
                      Royal Chapters
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.2em] text-[#736755] block">
                    A Promise of Devotion
                  </span>
                  <blockquote className="font-editorial font-bold text-xl sm:text-3xl italic text-[#000000] leading-relaxed">
                    &ldquo;When the season arrives for our family&apos;s wedding, there is no one else we trust to hold every courtyard and ritual.&rdquo;
                  </blockquote>
                  <CurvedCutArrow label="And so, we did!" />
                </div>
              </div>

              <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full rounded-[20px] overflow-hidden bg-black">
                <Image
                  src="/images/hero/hero-slide-5.jpg"
                  alt="Botanical Jaimala Ceremony"
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>

              <ParallaxSanctuaryGrid />
              <CameraEjectionStage />
              <RotatingVinylSleeve />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                {[
                  { label: "Mandap", sub: "LAKE PICHOLA MANDAP", src: "/images/service-varmala-mandap.jpg" },
                  { label: "Sangeet", sub: "SUFI PALACE NIGHT", src: "/images/reel-1-poster.jpg" },
                  { label: "Reception", sub: "CRYSTAL GLASSHOUSE", src: "/images/service-crystal-reception.jpg" },
                ].map((card) => (
                  <div key={card.label} className="space-y-3 text-center">
                    <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-black group">
                      <Image
                        src={card.src}
                        alt={card.sub}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="trailer-content-wrap absolute inset-0" />
                      <span className="absolute inset-0 flex items-center justify-center font-script text-3xl text-white drop-shadow">
                        {card.label}
                      </span>
                    </div>
                    <p className="text-[11px] uppercase tracking-[2px] text-[#000000]">
                      {card.sub}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-[18px] bg-[#F2F2F2] border border-[#E5E5E5] p-6 sm:p-10 space-y-6 text-center">
                <p className="font-editorial font-bold text-xl sm:text-2xl text-[#000000]">
                  Recognized For Architectural Staging &amp; Quiet Warmth
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
                  {[
                    {
                      outlet: "Architectural Digest",
                      quote: "Wedding Flora builds seasonal mandaps that converse effortlessly with sandstone palaces.",
                    },
                    {
                      outlet: "Conde Nast Traveller",
                      quote: "Multi-day destination buyouts choreographed with calm military grace and genuine family warmth.",
                    },
                    {
                      outlet: "Vogue India",
                      quote: "Setting a quiet luxury standard across Udaipur, Jaipur, and desert citadels.",
                    },
                  ].map((press) => (
                    <div key={press.outlet} className="bg-white border border-[#E5E5E5] rounded-[16px] p-5 space-y-1.5">
                      <span className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.18em] text-[#FF3333] block">
                        {press.outlet}
                      </span>
                      <p className="font-editorial font-semibold italic text-sm text-[#000000] leading-relaxed">
                        &ldquo;{press.quote}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ══ SCENE 5: Empowering Craftsmanship ══════════════════════ */}
          <section id="scene-5" data-scene={5} className="rounded-[20px] overflow-hidden bg-[#FF3333] scroll-mt-10">
            <TornPaperBanner sceneNum={5} title="Empowering Craftsmanship" />
            <ArtisanMonochromeStrip />
          </section>

          {/* ══ SCENE 6: Becoming Timeless ═════════════════════════════ */}
          <section id="scene-6" data-scene={6} className="scroll-mt-10">
            <TornPaperBanner sceneNum={6} title="Becoming Timeless" />

            <div className="space-y-12 py-10">
              <div className="text-center max-w-3xl mx-auto space-y-2">
                <h3 className="font-editorial font-bold text-2xl sm:text-4xl text-[#000000] leading-tight">
                  Redefining Celebrations.{" "}
                  <span className="italic font-bold text-[#FF3333]">This Is The Team You Want Holding Your Wedding.</span>
                </h3>
              </div>

              <div className="relative aspect-[16/9] max-w-4xl mx-auto w-full rounded-[20px] overflow-hidden bg-[#C81E1E]">
                <Image
                  src="/images/service-sangeet-dance.jpg"
                  alt="Wedding Flora Evening Production"
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
                <div className="lg:col-span-6">
                  <div className="relative aspect-[4/3] rounded-[18px] overflow-hidden bg-black">
                    <Image
                      src="/images/services/service-destination-wedding-planning.webp"
                      alt="Wedding Flora Studio Team"
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="lg:col-span-6 space-y-5">
                  <h4 className="font-editorial font-bold text-xl sm:text-2xl text-[#000000] leading-snug">
                    Wedding Flora Is Built By Dedicated People Who Care Deeply About{" "}
                    <span className="italic font-bold text-[#FF3333]">Giving Your Family a Peaceful, Memorable Wedding.</span>
                  </h4>
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href="/"
                      className="px-6 py-2.5 rounded-full border border-[#D4D4D4] hover:border-[#000000] font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] text-[#000000] transition-colors"
                    >
                      Return to Home
                    </Link>
                    <Link
                      href="/about/director"
                      className="wf-roll-btn px-6 py-2.5 rounded-full bg-[#000000] text-white hover:bg-[#FF3333] font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] transition-colors"
                    >
                      <span className="wf-roll-inner">
                        <span>
                          Meet Our Director <ArrowRight size={13} />
                        </span>
                        <span>
                          Meet Our Director <ArrowRight size={13} />
                        </span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
