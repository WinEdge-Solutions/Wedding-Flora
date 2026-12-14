"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight, Camera, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import { useCms } from "@/components/cms/CmsProvider";

interface SceneImage {
  src: string;
  alt: string;
  caption?: string;
}

type SceneLayout =
  | "split-layered"
  | "duality-pair"
  | "cinema-triptych"
  | "detail-collage"
  | "personal-quote"
  | "finale-dark";

interface StoryScene {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  closingLine: string;
  layout: SceneLayout;
  images: SceneImage[];
}

const STORY_SCENES: StoryScene[] = [
  {
    id: "scene-01",
    num: "01",
    title: "The Beginning",
    subtitle: "July 2014",
    paragraphs: [
      "It all began in July 2014, with a little more than just an idea. It began with enthusiasm, a vision, and a simple desire — to bring people together in the most beautiful way possible.",
    ],
    closingLine:
      "We didn't start with the thought of creating grand weddings. We started with the thought of creating happy ones.",
    layout: "split-layered",
    images: [
      {
        src: "/images/hero/varmala-exchange.jpg",
        alt: "Bride and groom exchanging floral garlands during a warm Wedding Flora celebration",
        caption: "July 2014 · Where it began",
      },
      {
        src: "/images/rituals/pinterest-ritual-varmala.jpg",
        alt: "Fresh marigold and rose floral garland ceremony detail",
        caption: "Pure emotion",
      },
    ],
  },
  {
    id: "scene-02",
    num: "02",
    title: "The Vision",
    subtitle: "Every Wedding Matters",
    paragraphs: [
      "Big or small, intimate or extravagant, every wedding deserved to feel extraordinary.",
      "For us, it was never about how many guests attended or how grand the celebration looked. It was about the smiles, the emotions, the families coming together and the memories being made.",
    ],
    closingLine: "Because every love story deserves its own beautiful celebration.",
    layout: "duality-pair",
    images: [
      {
        src: "/images/rituals/pinterest-ritual-haldi.jpg",
        alt: "Intimate sunlit Haldi ceremony surrounded by smiling family members",
        caption: "Intimate Gatherings",
      },
      {
        src: "/images/service-crystal-reception.jpg",
        alt: "Grand candlelit reception dining hall arranged with floral centerpieces",
        caption: "Grand Celebrations",
      },
    ],
  },
  {
    id: "scene-03",
    num: "03",
    title: "The Journey",
    subtitle: "From Dreams to Celebrations",
    paragraphs: [
      "One celebration led to another. One family became many. And every wedding taught us something new.",
      "From understanding little details to bringing elaborate visions to life, we slowly turned our passion into a craft.",
    ],
    closingLine:
      "What started as enthusiasm became experience. What started as a vision became Wedding Flora.",
    layout: "cinema-triptych",
    images: [
      {
        src: "/images/services/service-destination-management.webp",
        alt: "Heritage palace courtyard transformed into a celebration venue by Wedding Flora",
        caption: "From Passion to Craft",
      },
      {
        src: "/images/service-varmala-mandap.jpg",
        alt: "Handcrafted floral mandap under open skies",
        caption: "Floral Craft",
      },
      {
        src: "/images/service-sangeet-dance.jpg",
        alt: "Joyful Sangeet evening celebration with stage lighting",
        caption: "Evening Staging",
      },
      {
        src: "/images/rituals/pinterest-ritual-mehendi.jpg",
        alt: "Vibrant daytime Mehendi celebration with marigold accents",
        caption: "Sacred Details",
      },
    ],
  },
  {
    id: "scene-04",
    num: "04",
    title: "The Evolution",
    subtitle: "Growing With Every Story",
    paragraphs: [
      "Over the years, we have grown, evolved and learned to see weddings beyond just celebrations.",
      "We began understanding that behind every event is a story, behind every detail is an emotion, and behind every perfect moment is a thousand little things coming together.",
    ],
    closingLine:
      "And that's where our love for creating experiences truly found its place.",
    layout: "detail-collage",
    images: [
      {
        src: "/images/rituals/pinterest-ritual-ganesh.jpg",
        alt: "Sacred Ganesh Puja morning setup with brass lamps and fresh blooms",
        caption: "Story in Every Ritual",
      },
      {
        src: "/images/services/pinterest-slide-welcome.jpg",
        alt: "Warm traditional guest welcome with fresh floral garlands",
        caption: "A Thousand Little Details",
      },
    ],
  },
  {
    id: "scene-05",
    num: "05",
    title: "The Philosophy",
    subtitle: "It's Always Personal",
    paragraphs: [
      "No two love stories are alike. So why should two weddings be?",
      "We believe every celebration should reflect the people at its heart — their personalities, their traditions, their dreams and everything that makes their story unique.",
    ],
    closingLine:
      "For us, it's not just about creating beautiful spaces. It's about creating moments that stay long after the celebrations are over.",
    layout: "personal-quote",
    images: [
      {
        src: "/images/services/pinterest-slide-couple.jpg",
        alt: "Candid portrait of a couple smiling together on their wedding day",
        caption: "Reflective of You",
      },
      {
        src: "/images/services/pinterest-slide-mandap.jpg",
        alt: "Bespoke floral mandap designed around a couple's personal palette",
        caption: "Spaces That Hold Memories",
      },
    ],
  },
  {
    id: "scene-06",
    num: "06",
    title: "The Story Continues",
    subtitle: "And We're Just Getting Started",
    paragraphs: [
      "Today, as we look back at where it all began, one thing remains unchanged — the excitement of making someone's big day truly special.",
      "The scale may have grown, the experiences may have evolved, but the reason we started remains the same.",
    ],
    closingLine:
      "To celebrate love. To bring people together. And to make memories that last a lifetime.",
    layout: "finale-dark",
    images: [
      {
        src: "/images/hero/hero-slide-5.jpg",
        alt: "Joyful wedding celebration under warm evening lights with Wedding Flora",
        caption: "Memories That Last a Lifetime",
      },
    ],
  },
];

const CAMERA_POLAROIDS = [
  {
    label: "Happy Weddings",
    tag: "Scene 01",
    image: "/images/hero/varmala-couple.jpg",
    rotate: -7,
    xOffset: -36,
  },
  {
    label: "Intimate & Grand",
    tag: "Scene 02",
    image: "/images/rituals/pinterest-ritual-haldi.jpg",
    rotate: 6,
    xOffset: 28,
  },
  {
    label: "Passionate Craft",
    tag: "Scene 03",
    image: "/images/service-varmala-mandap.jpg",
    rotate: -4,
    xOffset: -16,
  },
  {
    label: "Lasting Memories",
    tag: "Scene 06",
    image: "/images/service-crystal-reception.jpg",
    rotate: 3,
    xOffset: 12,
  },
] as const;

const FADE_UP = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.16 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

function InteractiveTiltCard({
  children,
  className = "",
  tiltStrength = 6,
}: {
  children: React.ReactNode;
  className?: string;
  tiltStrength?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(rawX, { stiffness: 240, damping: 24 });
  const rotateY = useSpring(rawY, { stiffness: 240, damping: 24 });
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 220, damping: 26 });
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(248, 229, 193, 0.28), transparent 62%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawY.set((px - 0.5) * tiltStrength * 2);
    rawX.set((0.5 - py) * tiltStrength * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 950,
        transformStyle: "preserve-3d",
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={{
          background: glareBackground,
          opacity: smoothGlareOpacity,
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
      />
    </motion.div>
  );
}

function CameraEjectionStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [shutterCount, setShutterCount] = useState(0);
  const [flashActive, setFlashActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 95, damping: 24 });

  const y0 = useTransform(smooth, [0.04, 0.27], [160, -95]);
  const op0 = useTransform(smooth, [0.03, 0.14], [0, 1]);
  const sc0 = useTransform(smooth, [0.04, 0.22], [0.84, 1]);

  const y1 = useTransform(smooth, [0.23, 0.49], [175, -75]);
  const op1 = useTransform(smooth, [0.21, 0.33], [0, 1]);
  const sc1 = useTransform(smooth, [0.23, 0.41], [0.84, 1]);

  const y2 = useTransform(smooth, [0.44, 0.71], [190, -55]);
  const op2 = useTransform(smooth, [0.42, 0.55], [0, 1]);
  const sc2 = useTransform(smooth, [0.44, 0.63], [0.84, 1]);

  const y3 = useTransform(smooth, [0.66, 0.93], [205, -35]);
  const op3 = useTransform(smooth, [0.64, 0.78], [0, 1]);
  const sc3 = useTransform(smooth, [0.66, 0.85], [0.84, 1]);

  const bg = useTransform(smooth, [0, 0.5, 1], ["#FF2E8A", "#1C493F", "#0B1E1A"]);
  const watermarkScale = useTransform(smooth, [0, 0.5, 1], [0.94, 1.04, 1]);
  const cameraY = useTransform(smooth, [0, 0.25, 0.5, 0.75, 1], [0, 6, -2, 6, 0]);
  const cameraScale = useTransform(smooth, [0, 0.5, 1], [0.97, 1.03, 1]);

  const cardAnims = [
    { y: y0, opacity: op0, scale: sc0 },
    { y: y1, opacity: op1, scale: sc1 },
    { y: y2, opacity: op2, scale: sc2 },
    { y: y3, opacity: op3, scale: sc3 },
  ];

  const triggerShutter = () => {
    setShutterCount((prev) => prev + 1);
    setFlashActive(true);
    window.setTimeout(() => setFlashActive(false), 260);
  };

  return (
    <section
      aria-label="Captured Wedding Memories Camera Animation"
      ref={stageRef}
      className="relative h-[225vh]"
    >
      <motion.div
        style={{ backgroundColor: bg }}
        className="sticky top-20 sm:top-24 h-[80vh] min-h-[520px] max-h-[760px] rounded-[20px] overflow-hidden flex flex-col items-center justify-between pt-8 pb-4 px-4 sm:px-6 shadow-2xl"
      >
        {/* Shutter Flash Pulse */}
        <AnimatePresence>
          {flashActive && (
            <motion.div
              key={shutterCount}
              initial={{ opacity: 0.75 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="pointer-events-none absolute inset-0 bg-[#FFFFFF] z-40"
            />
          )}
        </AnimatePresence>

        <div className="relative z-10 text-center max-w-xl">
          <p className="font-engraved font-bold text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#F8E5C1]">
            Thousand Little Moments
          </p>
        </div>

        {/* Polaroids Ejecting Upward */}
        <div className="relative flex-1 w-full flex items-center justify-center">
          <motion.span
            style={{ scale: watermarkScale }}
            className="font-script text-6xl sm:text-8xl lg:text-9xl text-[#F8E5C1]/85 select-none pointer-events-none"
          >
            Our Memories
          </motion.span>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {CAMERA_POLAROIDS.map((card, i) => (
              <motion.div
                key={card.label}
                style={{
                  y: cardAnims[i].y,
                  opacity: cardAnims[i].opacity,
                  scale: cardAnims[i].scale,
                  rotate: card.rotate,
                  x: card.xOffset,
                }}
                whileHover={{
                  scale: 1.09,
                  rotate: 0,
                  zIndex: 45,
                  transition: { type: "spring", stiffness: 280, damping: 20 },
                }}
                className="pointer-events-auto cursor-pointer absolute w-40 sm:w-52 bg-[#FFFFFF] p-2 sm:p-2.5 pb-5 rounded-[8px] shadow-[0_22px_50px_rgba(0,0,0,0.42)] hover:shadow-[0_28px_60px_rgba(0,0,0,0.55)] transition-shadow"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[4px] bg-[#000000]">
                  <Image
                    src={card.image}
                    alt={card.label}
                    fill
                    sizes="208px"
                    className="object-cover"
                  />
                </div>
                <div className="pt-2 text-center space-y-0.5">
                  <span className="block font-engraved font-bold text-[8.5px] uppercase tracking-[0.16em] text-[#FF2E8A]">
                    {card.tag}
                  </span>
                  <p className="font-editorial font-bold text-xs sm:text-sm text-[#12302A]">
                    {card.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* User Retro Rangefinder Camera */}
        <div className="relative z-30 -mb-6 sm:-mb-8 flex flex-col items-center">
          <motion.button
            type="button"
            onClick={triggerShutter}
            aria-label="Click retro camera shutter"
            style={{ y: cameraY, scale: cameraScale }}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.96, y: 2 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="group relative w-64 sm:w-80 lg:w-[340px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] rounded-[16px]"
          >
            <Image
              src="/images/about/retro-camera.png"
              alt="Vintage rangefinder camera capturing Wedding Flora memories"
              width={648}
              height={356}
              sizes="(max-width: 640px) 256px, 340px"
              className="w-full h-auto drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)] select-none"
            />
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -top-7 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1E1A]/85 text-[#DDE6DA] font-engraved font-bold text-[9.5px] uppercase tracking-[0.16em] whitespace-nowrap backdrop-blur-sm">
              <Camera size={11} className="text-[#FF2E8A]" />
              <span>Click Shutter</span>
            </span>
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}

function SceneCopy({ scene, surface = "canvas" }: { scene: StoryScene; surface?: "canvas" | "sage" | "dark" }) {
  const isSage = surface === "sage";
  const isDark = surface === "dark";
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <p
          className={`font-engraved font-bold text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] ${
            isDark ? "text-[#F8E5C1]" : "text-[#FF2E8A]"
          }`}
        >
          Scene {scene.num} — {scene.title}
        </p>
        <h2
          className={`font-editorial font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.1] tracking-tight ${
            isSage ? "text-[#12302A]" : "text-[#FFFFFF]"
          }`}
        >
          {scene.subtitle}
        </h2>
      </div>

      <div className="space-y-3 pt-1">
        {scene.paragraphs.map((text, idx) => (
          <p
            key={idx}
            className={`font-body-lato font-normal text-sm sm:text-[15.5px] leading-[1.75] ${
              isSage ? "text-[#183932]" : "text-[#DDE6DA]"
            }`}
          >
            {text}
          </p>
        ))}
      </div>

      <motion.blockquote
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={`border-l-2 border-[#FF2E8A] pl-4 py-0.5 font-editorial font-semibold italic text-lg sm:text-xl leading-snug ${
          isSage ? "text-[#12302A]" : isDark ? "text-[#F8E5C1]" : "text-[#FFFFFF]"
        }`}
      >
        {scene.closingLine}
      </motion.blockquote>
    </div>
  );
}

function SceneVisual({
  scene,
  sectionRef,
}: {
  scene: StoryScene;
  sectionRef: React.RefObject<HTMLElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  const yearShiftX = useTransform(smooth, [0, 1], [28, -28]);
  const primaryY = useTransform(smooth, [0, 1], [18, -18]);
  const secondaryY = useTransform(smooth, [0, 1], [-14, 14]);
  const cinemaScale = useTransform(smooth, [0, 0.5, 1], [1.08, 1, 1.03]);

  const [primary, secondary, third, fourth] = scene.images;

  switch (scene.layout) {
    case "split-layered":
      return (
        <div className="relative">
          <motion.span
            aria-hidden="true"
            style={{ x: yearShiftX }}
            className="hidden sm:block font-editorial font-bold text-[110px] xl:text-[138px] leading-none text-[#DDE6DA]/[0.08] select-none absolute -top-12 -right-2 pointer-events-none"
          >
            2014
          </motion.span>
          <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-end relative z-10">
            <motion.div style={{ y: primaryY }} className="col-span-8">
              <InteractiveTiltCard className="rounded-[20px]">
                <div className="relative aspect-[4/5] rounded-[20px] overflow-hidden bg-[#0E2621] group shadow-md hover:shadow-xl transition-shadow duration-300">
                  <Image
                    src={primary.src}
                    alt={primary.alt}
                    fill
                    sizes="(max-width: 1024px) 66vw, 34vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
              </InteractiveTiltCard>
            </motion.div>
            {secondary && (
              <motion.div style={{ y: secondaryY }} className="col-span-4 space-y-2.5">
                <InteractiveTiltCard className="rounded-[16px]" tiltStrength={8}>
                  <div className="relative aspect-[3/4] rounded-[16px] overflow-hidden bg-[#0E2621] group shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <Image
                      src={secondary.src}
                      alt={secondary.alt}
                      fill
                      sizes="(max-width: 1024px) 33vw, 18vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </div>
                </InteractiveTiltCard>
                {primary.caption && (
                  <p className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.16em] text-[#B8C9B3] pl-0.5">
                    {primary.caption}
                  </p>
                )}
              </motion.div>
            )}
          </div>
        </div>
      );

    case "duality-pair":
      return (
        <div className="grid grid-cols-2 gap-4 group/pair">
          {scene.images.map((img, i) => (
            <motion.div
              key={img.src}
              style={{ y: i === 0 ? primaryY : secondaryY }}
              className="space-y-2 transition-opacity duration-300 group-hover/pair:opacity-70 hover:!opacity-100"
            >
              <InteractiveTiltCard className="rounded-[20px]">
                <div className="relative aspect-[4/5] rounded-[20px] overflow-hidden bg-[#F2F2F2] group shadow-sm hover:shadow-xl transition-shadow duration-300">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 48vw, 26vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                </div>
              </InteractiveTiltCard>
              {img.caption && (
                <p className="font-engraved font-bold text-[10px] uppercase tracking-[0.16em] text-[#B8C9B3] text-center">
                  {img.caption}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      );

    case "cinema-triptych":
      return (
        <div className="space-y-4">
          <div className="relative aspect-[16/9] w-full rounded-[20px] overflow-hidden bg-[#000000] group shadow-md">
            <motion.div style={{ scale: cinemaScale }} className="relative w-full h-full">
              <Image
                src={primary.src}
                alt={primary.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 72vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </motion.div>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {[secondary, third, fourth].filter(Boolean).map((img, idx) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="space-y-1.5 group"
              >
                <InteractiveTiltCard className="rounded-[14px]" tiltStrength={7}>
                  <div className="relative aspect-[4/3] rounded-[14px] overflow-hidden bg-[#F2F2F2] shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 32vw, 22vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  </div>
                </InteractiveTiltCard>
                {img.caption && (
                  <p className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.14em] text-[#B8C9B3] group-hover:text-[#FF2E8A] transition-colors text-center truncate">
                    {img.caption}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      );

    case "detail-collage":
      return (
        <div className="grid grid-cols-12 gap-4 items-center">
          <motion.div style={{ y: primaryY }} className="col-span-7">
            <InteractiveTiltCard className="rounded-[20px]">
              <div className="relative aspect-[4/5] rounded-[20px] overflow-hidden bg-[#F2F2F2] group shadow-md hover:shadow-xl transition-shadow duration-300">
                <Image
                  src={primary.src}
                  alt={primary.alt}
                  fill
                  sizes="(max-width: 1024px) 58vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
            </InteractiveTiltCard>
          </motion.div>
          {secondary && (
            <motion.div style={{ y: secondaryY }} className="col-span-5 space-y-3">
              <InteractiveTiltCard className="rounded-[20px]" tiltStrength={8}>
                <div className="relative aspect-square rounded-[20px] overflow-hidden bg-[#F2F2F2] group shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <Image
                    src={secondary.src}
                    alt={secondary.alt}
                    fill
                    sizes="(max-width: 1024px) 40vw, 22vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                </div>
              </InteractiveTiltCard>
              <div className="twf-gold-rim-light rounded-[14px] bg-[#DDE6DA] border border-[#BFCDBE] p-3.5 space-y-1 transition-transform duration-300 hover:-translate-y-0.5">
                <p className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.16em] text-[#FF2E8A]">
                  Every Perfect Moment
                </p>
                <p className="font-editorial font-semibold italic text-xs sm:text-sm text-[#12302A]">
                  Story · Emotion · A thousand little things coming together
                </p>
              </div>
            </motion.div>
          )}
        </div>
      );

    case "personal-quote":
      return (
        <div className="grid grid-cols-2 gap-4">
          {scene.images.map((img, i) => (
            <motion.div
              key={img.src}
              style={{ y: i === 0 ? primaryY : secondaryY }}
              className={`space-y-2 group ${i === 1 ? "sm:pt-8" : ""}`}
            >
              <InteractiveTiltCard className="rounded-[20px]" tiltStrength={7}>
                <div className="relative aspect-[3/4] rounded-[20px] overflow-hidden bg-[#F2F2F2] shadow-sm hover:shadow-xl transition-shadow duration-300">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 48vw, 26vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                </div>
              </InteractiveTiltCard>
              {img.caption && (
                <p className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.16em] text-[#1B423A] text-center">
                  {img.caption}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      );

    case "finale-dark":
      return (
        <InteractiveTiltCard className="rounded-[16px]" tiltStrength={5}>
          <div className="relative aspect-[16/10] w-full rounded-[16px] overflow-hidden bg-[#141414] group shadow-xl">
            <motion.div style={{ scale: cinemaScale }} className="relative w-full h-full">
              <Image
                src={primary.src}
                alt={primary.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 44vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
            </motion.div>
            <div className="trailer-content-wrap absolute inset-0 pointer-events-none" />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[#FFFFFF]">
              <span className="font-script text-2xl text-[#F8E5C1]">Since July 2014</span>
              <span className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.18em] text-[#FFFFFF]/80">
                Wedding Flora
              </span>
            </div>
          </div>
        </InteractiveTiltCard>
      );
  }
}

function SceneSection({ scene }: { scene: StoryScene }) {
  const sectionRef = useRef<HTMLElement>(null);

  if (scene.layout === "cinema-triptych") {
    return (
      <motion.section
        ref={sectionRef}
        id={scene.id}
        data-scene={scene.id}
        {...FADE_UP}
        className="scroll-mt-32 space-y-7"
      >
        <div className="max-w-3xl">
          <SceneCopy scene={scene} />
        </div>
        <SceneVisual scene={scene} sectionRef={sectionRef} />
      </motion.section>
    );
  }

  if (scene.layout === "personal-quote") {
    return (
      <motion.section
        ref={sectionRef}
        id={scene.id}
        data-scene={scene.id}
        {...FADE_UP}
        className="twf-gold-rim-light scroll-mt-32 rounded-[20px] bg-[#DDE6DA] border border-[#BFCDBE] p-6 sm:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <SceneVisual scene={scene} sectionRef={sectionRef} />
          </div>
          <div className="lg:col-span-6">
            <SceneCopy scene={scene} surface="sage" />
          </div>
        </div>
      </motion.section>
    );
  }

  if (scene.layout === "finale-dark") {
    return (
      <motion.section
        ref={sectionRef}
        id={scene.id}
        data-scene={scene.id}
        {...FADE_UP}
        className="twf-gold-rim scroll-mt-32 rounded-[20px] bg-[#0B1E1A] border border-[#DDE6DA]/15 text-[#FFFFFF] p-6 sm:p-10 lg:p-12 space-y-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <SceneCopy scene={scene} surface="dark" />
          </div>
          <div className="lg:col-span-6">
            <SceneVisual scene={scene} sectionRef={sectionRef} />
          </div>
        </div>

        <div className="pt-6 border-t border-[#FFFFFF]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-body-lato text-xs sm:text-sm text-[#DDE6DA]">
            Planning an upcoming celebration? Let&apos;s write your chapter together.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="wf-roll-btn inline-flex items-center justify-center rounded-full bg-[#FF2E8A] hover:bg-[#DDE6DA] text-[#FFFFFF] hover:text-[#12302A] px-6 py-2.5 font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] transition-colors"
            >
              <span className="wf-roll-inner">
                <span>
                  Start Your Story <ArrowRight size={13} />
                </span>
                <span>
                  Start Your Story <ArrowRight size={13} />
                </span>
              </span>
            </Link>
            <Link
              href="/about/director"
              className="inline-flex items-center justify-center rounded-full border border-[#FFFFFF]/30 hover:border-[#F8E5C1] text-[#FFFFFF] hover:text-[#F8E5C1] px-5 py-2.5 font-engraved font-bold text-[10.5px] uppercase tracking-[0.14em] transition-colors"
            >
              Meet Our Director
            </Link>
          </div>
        </div>
      </motion.section>
    );
  }

  const imageFirst = scene.layout === "duality-pair";

  return (
    <motion.section
      ref={sectionRef}
      id={scene.id}
      data-scene={scene.id}
      {...FADE_UP}
      className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
    >
      <div className={`lg:col-span-6 ${imageFirst ? "lg:order-1" : "lg:order-2"}`}>
        <SceneVisual scene={scene} sectionRef={sectionRef} />
      </div>
      <div className={`lg:col-span-6 ${imageFirst ? "lg:order-2" : "lg:order-1"}`}>
        <SceneCopy scene={scene} />
      </div>
    </motion.section>
  );
}

export function OurStoryExperience() {
  const cms = useCms();
  const [activeSceneId, setActiveSceneId] = useState<string>(STORY_SCENES[0].id);

  const heroRef = useRef<HTMLElement>(null);
  const storyFlowRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(heroScroll, [0, 1], [0, 56]);
  const heroImageScale = useTransform(heroScroll, [0, 1], [1, 1.09]);

  const { scrollYProgress: storyScroll } = useScroll({
    target: storyFlowRef,
    offset: ["start center", "end end"],
  });
  const storyProgress = useSpring(storyScroll, { stiffness: 120, damping: 28 });

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-scene]");
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-scene");
            if (id) setActiveSceneId(id);
          }
        });
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const jumpToScene = (id: string) => {
    setActiveSceneId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-[#12302A] text-[#DDE6DA] relative">
        {/* Scroll Progress Accent Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: storyProgress }}
          className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#FF2E8A] origin-left z-[60] pointer-events-none"
        />

        {/* Editorial Prologue Header with Scroll Parallax */}
        <section ref={heroRef} className="pt-8 pb-8 sm:pt-11 sm:pb-10 border-b border-[#DDE6DA]/15 bg-[#12302A]">
          <Container className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl mx-auto space-y-3"
            >
              <p className="font-engraved font-bold text-[10.5px] sm:text-xs uppercase tracking-[0.24em] text-[#B8C9B3]">
                Our Story · Est. July 2014
              </p>
              <h1 className="font-editorial font-bold text-3xl sm:text-5xl lg:text-[52px] text-[#FFFFFF] leading-[1.08] tracking-tight">
                Crafting Happy Weddings{" "}
                <span className="italic font-bold text-[#FF2E8A]">Since July 2014.</span>
              </h1>
              <p className="font-script text-2xl sm:text-[28px] text-[#DDE6DA] leading-snug">
                &ldquo;What started as enthusiasm became experience. What started as a vision became {cms.site.name}.&rdquo;
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() => jumpToScene("scene-01")}
                  className="gap-2 group"
                >
                  <span>Begin at Scene 01</span>
                  <ArrowDown size={13} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                </Button>
                <Button href="/about/director" variant="outline" size="sm">
                  Meet Our Director
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="twf-gold-rim relative mt-7 sm:mt-9 aspect-[16/8] sm:aspect-[21/9] w-full rounded-[20px] overflow-hidden bg-[#000000] group"
            >
              <motion.div
                style={{ y: heroImageY, scale: heroImageScale }}
                className="relative w-full h-full will-change-transform"
              >
                <Image
                  src="/images/hero/hero-slide-1.jpg"
                  alt="Wedding Flora celebration courtyard bathed in warm evening light"
                  fill
                  priority
                  sizes="(max-width: 1280px) 100vw, 1216px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </motion.div>
              <div className="trailer-content-wrap absolute inset-0 pointer-events-none" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-left text-[#FFFFFF]">
                <p className="font-editorial font-semibold italic text-base sm:text-xl text-[#F8E5C1]">
                  Six Chapters of {cms.site.name}
                </p>
                <span className="hidden sm:inline font-engraved font-bold text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF]/80">
                  July 2014 — Present
                </span>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* Mobile Compact Scene Jump Bar */}
        <nav
          aria-label="Our Story Scenes"
          className="lg:hidden sticky top-[66px] sm:top-[74px] z-30 bg-[#12302A]/95 backdrop-blur-md border-b border-[#DDE6DA]/15 py-2.5 overflow-x-auto no-scrollbar"
        >
          <div className="flex items-center gap-2 px-4 min-w-max">
            {STORY_SCENES.map((scene) => {
              const active = activeSceneId === scene.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => jumpToScene(scene.id)}
                  className={`px-3.5 py-1 rounded-full text-[10.5px] font-engraved font-bold whitespace-nowrap transition-all uppercase tracking-[0.12em] ${
                    active
                      ? "bg-[#FF2E8A] text-[#FFFFFF] scale-[1.03]"
                      : "bg-[#183C34] text-[#DDE6DA] hover:bg-[#DDE6DA] hover:text-[#12302A]"
                  }`}
                >
                  {scene.num} · {scene.title}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Main Two-Column Story Canvas */}
        <div ref={storyFlowRef} className="py-10 sm:py-14">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
              {/* Desktop Sticky Chapter Index */}
              <aside className="twf-gold-rim hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-28 self-start rounded-[18px] bg-[#0B1E1A] border border-[#DDE6DA]/15 text-[#FFFFFF] p-5 space-y-5">
                <div className="space-y-3">
                  <div className="pb-2.5 border-b border-[#FFFFFF]/15 flex items-center justify-between">
                    <p className="font-engraved text-[10.5px] font-bold tracking-[0.2em] uppercase text-[#DDE6DA] flex items-center gap-2">
                      <Sparkles size={12} className="text-[#FF2E8A]" />
                      <span>Our Story · 6 Scenes</span>
                    </p>
                  </div>

                  {/* Subtle Story Progress Track */}
                  <div className="h-0.5 w-full bg-[#FFFFFF]/15 rounded-full overflow-hidden">
                    <motion.div
                      style={{ scaleX: storyProgress }}
                      className="h-full bg-[#FF2E8A] origin-left"
                    />
                  </div>

                  <ul className="space-y-1">
                    {STORY_SCENES.map((scene) => {
                      const active = activeSceneId === scene.id;
                      return (
                        <li key={scene.id} className="relative">
                          {active && (
                            <motion.span
                              layoutId="about-active-scene-pill"
                              transition={{ type: "spring", stiffness: 360, damping: 32 }}
                              className="absolute inset-0 rounded-[12px] bg-[#FFFFFF]/10 border border-[#FF2E8A]/45"
                            />
                          )}
                          <button
                            type="button"
                            onClick={() => jumpToScene(scene.id)}
                            className={`relative z-10 w-full text-left px-3 py-2.5 rounded-[12px] transition-colors flex items-start gap-2.5 group ${
                              active
                                ? "text-[#FFFFFF]"
                                : "text-[#B8C9B3] hover:text-[#FFFFFF]"
                            }`}
                          >
                            <span
                              className={`font-engraved font-bold text-[10.5px] pt-0.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
                                active ? "text-[#FF2E8A]" : "text-[#8BA388]"
                              }`}
                            >
                              {scene.num}
                            </span>
                            <span className="min-w-0">
                              <span className="block font-editorial font-bold text-sm leading-tight">
                                {scene.title}
                              </span>
                              <span className="block font-body-lato text-[11px] text-[#B8C9B3] truncate mt-0.5">
                                {scene.subtitle}
                              </span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#FFFFFF]/15 space-y-2.5">
                  <p className="font-body-lato text-xs text-[#DDE6DA] leading-relaxed">
                    Meet the founder who oversees every celebration personally.
                  </p>
                  <Link
                    href="/about/director"
                    className="inline-flex items-center gap-1.5 font-engraved font-bold text-[10px] uppercase tracking-[0.16em] text-[#F8E5C1] hover:text-[#FF2E8A] transition-colors group"
                  >
                    <span>About Director</span>
                    <ArrowRight size={12} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </aside>

              {/* Six Editorial Scenes + Camera Ejection Interlude */}
              <div className="lg:col-span-8 xl:col-span-9 space-y-14 sm:space-y-20 min-w-0">
                {STORY_SCENES.map((scene, idx) => (
                  <React.Fragment key={scene.id}>
                    <SceneSection scene={scene} />
                    {idx === 1 && <Divider variant="ornamental" />}
                    {idx === 2 && <CameraEjectionStage />}
                    {idx === 3 && <Divider variant="ornamental" />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </main>
    </MotionConfig>
  );
}
