"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import { useCms } from "@/components/cms/CmsProvider";

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

interface BurstParticle {
  angle: number;
  speed: number;
  ring: number;
  size: number;
  color: string;
  twinkleOffset: number;
}

interface FallingPetal {
  x: number;
  delay: number;
  speed: number;
  sway: number;
  size: number;
  rot: number;
  color: string;
}

function createStars(count: number): Star[] {
  const stars: Star[] = [];
  for (let i = 0; i < count; i++) {
    const seed = (i * 9301 + 49297) % 233280;
    const r1 = seed / 233280;
    const r2 = ((seed * 7 + 13) % 233280) / 233280;
    const r3 = ((seed * 13 + 37) % 233280) / 233280;
    stars.push({
      x: r1,
      y: r2 * 0.82,
      r: 0.7 + r3 * 1.7,
      phase: r1 * Math.PI * 2,
      speed: 0.8 + r2 * 1.8,
    });
  }
  return stars;
}

function createBurstParticles(count: number): BurstParticle[] {
  const palette = ["#F8E5C1", "#FFD88A", "#FFFFFF", "#FF3333", "#F7E3B8"];
  const particles: BurstParticle[] = [];
  for (let i = 0; i < count; i++) {
    const seed = (i * 7919 + 104729) % 233280;
    const r1 = seed / 233280;
    const r2 = ((seed * 11 + 29) % 233280) / 233280;
    const ring = i % 3;
    particles.push({
      angle: (i / count) * Math.PI * 2 + (r1 - 0.5) * 0.14,
      speed: (ring === 0 ? 0.95 : ring === 1 ? 0.68 : 0.42) * (0.78 + r2 * 0.42),
      ring,
      size: ring === 0 ? 2.4 : ring === 1 ? 1.9 : 1.4,
      color: palette[i % palette.length],
      twinkleOffset: r1 * Math.PI * 2,
    });
  }
  return particles;
}

function createPetals(count: number): FallingPetal[] {
  const colors = ["#FF3333", "#E84A5F", "#F8E5C1", "#FFF5EB"];
  const petals: FallingPetal[] = [];
  for (let i = 0; i < count; i++) {
    const seed = (i * 4517 + 21911) % 233280;
    const r1 = seed / 233280;
    const r2 = ((seed * 5 + 19) % 233280) / 233280;
    petals.push({
      x: 0.15 + r1 * 0.7,
      delay: r2 * 0.35,
      speed: 0.7 + r1 * 0.8,
      sway: 14 + r2 * 26,
      size: 6 + r1 * 6,
      rot: r2 * 360,
      color: colors[i % colors.length],
    });
  }
  return petals;
}

const STARS = createStars(150);
const BURST_PARTICLES = createBurstParticles(110);
const PETALS = createPetals(26);

export function VarmalaScrollStory() {
  const cms = useCms();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressValueRef = useRef(0);
  const [chapter, setChapter] = useState<0 | 1 | 2 | 3>(0);

  const heroSection = cms.pages.home.sections.find((s) => s.kind === "home-hero");
  const primarySlide = heroSection?.content.heroSlides?.[0];
  const varmalaVideoUrl = primarySlide?.videoUrl || "/videos/reel-1.mp4";
  const coupleImageUrl = "/images/hero/varmala-couple.jpg";

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.0005,
  });

  // Video & couple stage transforms:
  // 0.00 -> 0.22: couple portrait
  // 0.22 -> 0.56: varmala exchange video
  // 0.56 -> 0.80: dramatic zoom-out & downward pan as camera motion-tracks the skyshot upward
  // 0.80 -> 1.00: skyshot bursts in the starry night sky
  const coupleOpacity = useTransform(smoothProgress, [0, 0.14, 0.28], [1, 1, 0]);
  const coupleScale = useTransform(smoothProgress, [0, 0.28], [1, 1.08]);
  const videoOpacity = useTransform(smoothProgress, [0.12, 0.26, 0.85, 1], [0, 1, 0.65, 0.3]);

  const stageScale = useTransform(smoothProgress, [0, 0.24, 0.55, 0.82, 1], [1.02, 1.05, 1.0, 0.56, 0.42]);
  const stageY = useTransform(smoothProgress, [0, 0.55, 0.82, 1], ["0%", "0%", "28%", "40%"]);
  const stageBorderRadius = useTransform(smoothProgress, [0.52, 0.72], ["0px", "20px"]);

  const nightSkyOpacity = useTransform(smoothProgress, [0.46, 0.68], [0, 1]);
  const petalsOpacity = useTransform(smoothProgress, [0.22, 0.34, 0.54, 0.64], [0, 0.95, 0.95, 0]);

  const act1Opacity = useTransform(smoothProgress, [0, 0.14, 0.24], [1, 1, 0]);
  const act2Opacity = useTransform(smoothProgress, [0.24, 0.33, 0.5, 0.58], [0, 1, 1, 0]);
  const act3Opacity = useTransform(smoothProgress, [0.58, 0.66, 0.76, 0.82], [0, 1, 1, 0]);
  const act4Opacity = useTransform(smoothProgress, [0.8, 0.89, 1], [0, 1, 1]);

  // Scrub video playback & update chapter indicator with scroll
  useMotionValueEvent(smoothProgress, "change", (p) => {
    progressValueRef.current = p;

    if (p < 0.23) setChapter(0);
    else if (p < 0.56) setChapter(1);
    else if (p < 0.78) setChapter(2);
    else setChapter(3);

    const video = videoRef.current;
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      // Map scroll 0.16..0.60 across the varmala exchange window of the video
      const norm = Math.max(0, Math.min(1, (p - 0.16) / 0.44));
      const targetTime = norm * Math.min(video.duration, 10);
      if (Math.abs(video.currentTime - targetTime) > 0.04) {
        video.currentTime = targetTime;
      }
    }
  });

  // Render crisp retina starfield, skyshot motion-track trail, and firework burst
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = (nowMs: number) => {
      const t = nowMs * 0.001;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const p = progressValueRef.current;

      ctx.clearRect(0, 0, w, h);

      // Night sky visibility ramps up during zoom-out (0.48 -> 0.70)
      const skyAlpha = Math.max(0, Math.min(1, (p - 0.46) / 0.24));
      if (skyAlpha > 0.01) {
        // 1. Twinkling Stars (with subtle upward camera pan parallax)
        const panOffset = Math.max(0, p - 0.55) * 35;
        for (const s of STARS) {
          const twinkle = 0.45 + 0.55 * Math.sin(t * s.speed + s.phase);
          ctx.fillStyle = `rgba(255, 250, 238, ${skyAlpha * twinkle * 0.9})`;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h + panOffset, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Skyshot Rocket Launch & Motion-Track Arc (0.54 -> 0.78)
      if (p >= 0.53 && p <= 0.80) {
        const fly = Math.max(0, Math.min(1, (p - 0.54) / 0.23));
        const easedFly = 1 - Math.pow(1 - fly, 2.2);

        const startX = w * 0.5;
        const startY = h * 0.76;
        const endX = w * 0.53;
        const endY = h * 0.29;

        const rocketX = startX + (endX - startX) * easedFly + Math.sin(easedFly * Math.PI) * (w * 0.025);
        const rocketY = startY + (endY - startY) * easedFly;

        // Glowing ember trail behind rocket
        const trailSteps = 22;
        for (let i = 0; i < trailSteps; i++) {
          const back = i / trailSteps;
          const tp = Math.max(0, easedFly - back * 0.24);
          const tx = startX + (endX - startX) * tp + Math.sin(tp * Math.PI) * (w * 0.025);
          const ty = startY + (endY - startY) * tp;
          const alpha = (1 - back) * (1 - Math.max(0, (p - 0.75) / 0.05)) * 0.85;
          ctx.fillStyle = i % 3 === 0 ? `rgba(255, 51, 51, ${alpha})` : `rgba(248, 229, 193, ${alpha})`;
          ctx.beginPath();
          ctx.arc(tx, ty, (1 - back) * 3.2 + 0.6, 0, Math.PI * 2);
          ctx.fill();
        }

        // Rocket head glow
        if (p < 0.77) {
          const grad = ctx.createRadialGradient(rocketX, rocketY, 1, rocketX, rocketY, 26);
          grad.addColorStop(0, "rgba(255, 255, 255, 1)");
          grad.addColorStop(0.35, "rgba(248, 229, 193, 0.85)");
          grad.addColorStop(1, "rgba(248, 229, 193, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(rocketX, rocketY, 26, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Skyshot Burst in Starry Night Sky (0.76 -> 1.00)
      if (p >= 0.75) {
        const burstP = Math.max(0, Math.min(1, (p - 0.76) / 0.24));
        const easedBurst = 1 - Math.pow(1 - burstP, 2.6);
        const cx = w * 0.53;
        const cy = h * 0.29;
        const maxRadius = Math.min(w, h) * 0.34;

        // Initial core flash
        const flashAlpha = Math.max(0, 1 - burstP * 3.2);
        if (flashAlpha > 0) {
          const flash = ctx.createRadialGradient(cx, cy, 2, cx, cy, maxRadius * 0.55);
          flash.addColorStop(0, `rgba(255, 252, 240, ${flashAlpha})`);
          flash.addColorStop(0.4, `rgba(248, 229, 193, ${flashAlpha * 0.6})`);
          flash.addColorStop(1, "rgba(248, 229, 193, 0)");
          ctx.fillStyle = flash;
          ctx.beginPath();
          ctx.arc(cx, cy, maxRadius * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }

        // Expanding multi-ring chrysanthemum trails + gravity droop
        const fadeOut = burstP > 0.78 ? Math.max(0.25, 1 - (burstP - 0.78) * 2.2) : 1;
        const gravity = burstP * burstP * 38;

        for (const pt of BURST_PARTICLES) {
          const dist = easedBurst * maxRadius * pt.speed;
          const px = cx + Math.cos(pt.angle) * dist;
          const py = cy + Math.sin(pt.angle) * dist + gravity;

          const tailDist = Math.max(0, (easedBurst - 0.14) * maxRadius * pt.speed);
          const tx = cx + Math.cos(pt.angle) * tailDist;
          const ty = cy + Math.sin(pt.angle) * tailDist + gravity * 0.65;

          const twinkle = 0.7 + 0.3 * Math.sin(t * 7 + pt.twinkleOffset);
          ctx.strokeStyle = pt.color;
          ctx.globalAlpha = fadeOut * twinkle * 0.85;
          ctx.lineWidth = pt.size * 0.8;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.stroke();

          ctx.fillStyle = pt.color;
          ctx.globalAlpha = fadeOut * twinkle;
          ctx.beginPath();
          ctx.arc(px, py, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Varmala and Skyshot Scroll Story"
      className="relative h-[340vh] bg-[#FAFAFA] px-4 sm:px-6 lg:px-8 pt-2 pb-6"
    >
      <div className="sticky top-3 sm:top-5 h-[calc(100vh-1.5rem)] sm:h-[calc(100vh-2.5rem)] max-w-[1340px] mx-auto rounded-[20px] overflow-hidden bg-[#07060A] twf-gold-rim shadow-2xl">
        {/* Night Sky Gradient Backdrop (fades in during zoom-out) */}
        <motion.div
          style={{ opacity: nightSkyOpacity }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_25%,#14172B_0%,#080914_52%,#020205_100%)] pointer-events-none"
        />

        {/* Zooming & Motion-Tracking Couple / Varmala Stage */}
        <motion.div
          style={{
            scale: stageScale,
            y: stageY,
            borderRadius: stageBorderRadius,
          }}
          className="absolute inset-0 overflow-hidden origin-center will-change-transform shadow-2xl"
        >
          {/* Varmala Video Layer (scrubbed by scroll) */}
          <motion.div style={{ opacity: videoOpacity }} className="absolute inset-0">
            <video
              ref={videoRef}
              src={varmalaVideoUrl}
              poster={coupleImageUrl}
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          {/* Landing Couple Portrait (visible immediately at scroll = 0) */}
          <motion.div
            style={{ opacity: coupleOpacity, scale: coupleScale }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={coupleImageUrl}
              alt="Royal Indian bride and groom holding varmala garlands beneath a candlelit palace mandap"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>

          {/* Warm Palace Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/55 pointer-events-none" />
        </motion.div>

        {/* Varmala Floral Petal Shower Overlay during Act 2 */}
        <motion.div
          style={{ opacity: petalsOpacity }}
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          {PETALS.map((petal, idx) => (
            <motion.span
              key={idx}
              animate={{
                y: ["-10%", "110%"],
                x: [0, petal.sway, -petal.sway * 0.6, 0],
                rotate: [petal.rot, petal.rot + 260],
              }}
              transition={{
                duration: 5.5 / petal.speed,
                repeat: Infinity,
                delay: petal.delay * 4,
                ease: "linear",
              }}
              style={{
                left: `${petal.x * 100}%`,
                width: petal.size,
                height: petal.size * 0.65,
                backgroundColor: petal.color,
              }}
              className="absolute -top-6 rounded-full opacity-80 blur-[0.3px]"
            />
          ))}
        </motion.div>

        {/* Interactive Starfield + Skyshot Launch + Burst Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        {/* Editorial Typography Overlays */}
        <div className="relative z-20 h-full flex flex-col justify-between p-6 sm:p-10 lg:p-14 pointer-events-none">
          {/* Top-Left Story Header */}
          <div className="max-w-xl relative min-h-[120px]">
            <motion.div style={{ opacity: act1Opacity }} className="space-y-2.5">
              <p className="font-serif text-[11px] sm:text-[12px] uppercase tracking-[2.5px] text-[#F8E5C1]">
                Udaipur &amp; Jaipur • The Varmala
              </p>
              <h1 className="font-display text-3xl sm:text-[42px] font-light uppercase tracking-[3px] sm:tracking-[4px] leading-[1.15] text-[#FFFFFF]">
                Two Souls, One Sacred Garland
              </h1>
              <p className="font-sans text-xs sm:text-[13.5px] leading-[1.6] text-[#FAFAFA]/85 max-w-md">
                Under a canopy of jasmine and candlelight, an unforgettable celebration begins.
              </p>
            </motion.div>

            <motion.div
              style={{ opacity: act2Opacity }}
              className="absolute top-0 left-0 space-y-2.5"
            >
              <p className="font-serif text-[11px] sm:text-[12px] uppercase tracking-[2.5px] text-[#F8E5C1]">
                The Garland Exchange
              </p>
              <h2 className="font-display text-3xl sm:text-[40px] font-light uppercase tracking-[3px] sm:tracking-[4px] leading-[1.15] text-[#FFFFFF]">
                Bound in Rose &amp; Mogra
              </h2>
              <p className="font-sans text-xs sm:text-[13.5px] leading-[1.6] text-[#FAFAFA]/85 max-w-md">
                As the bride and groom place the varmala, petals rain down across the sandstone courtyard.
              </p>
            </motion.div>

            <motion.div
              style={{ opacity: act3Opacity }}
              className="absolute top-0 left-0 space-y-2"
            >
              <p className="font-serif text-[11px] sm:text-[12px] uppercase tracking-[2.5px] text-[#F8E5C1]">
                Into The Night Sky
              </p>
              <h2 className="font-display text-2xl sm:text-[36px] font-light uppercase tracking-[3px] leading-[1.15] text-[#FFFFFF]">
                Following The Golden Skyshot
              </h2>
            </motion.div>
          </div>

          {/* Center-Bottom Finale Reveal during Starry Burst */}
          <motion.div
            style={{ opacity: act4Opacity }}
            className="text-center max-w-2xl mx-auto space-y-2 pb-6"
          >
            <p className="font-script text-[30px] sm:text-[42px] leading-tight text-[#F8E5C1] drop-shadow-[0_2px_18px_rgba(248,229,193,0.45)]">
              Written in the Stars
            </p>
            <p className="font-display text-lg sm:text-2xl font-light uppercase tracking-[3.5px] text-[#FFFFFF]">
              Wedding Flora • Royal Celebrations
            </p>
          </motion.div>

          {/* Bottom Bar: Scroll Prompt + Chapter Progress */}
          <div className="flex items-center justify-between gap-4">
            <motion.div
              style={{ opacity: act1Opacity }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[#FAFAFA] text-[11px] tracking-[1px] uppercase"
            >
              <span>Scroll to witness the Varmala</span>
              <ChevronDown size={14} className="text-[#F8E5C1] animate-bounce" />
            </motion.div>

            <div className="ml-auto flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] uppercase tracking-[1.5px] text-[#FAFAFA]/80">
              <Sparkles size={11} className="text-[#F8E5C1]" />
              <span>
                {chapter === 0
                  ? "01 · Arrival"
                  : chapter === 1
                    ? "02 · Varmala"
                    : chapter === 2
                      ? "03 · Skyshot"
                      : "04 · Starburst"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
