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
      y: r2 * 0.88,
      r: 0.6 + r3 * 1.9,
      phase: r1 * Math.PI * 2,
      speed: 0.9 + r2 * 2.1,
    });
  }
  return stars;
}

function createBurstParticles(count: number): BurstParticle[] {
  const palette = ["#FFF6DC", "#F8E5C1", "#FFD57E", "#FF3333", "#FFFFFF"];
  const particles: BurstParticle[] = [];
  for (let i = 0; i < count; i++) {
    const seed = (i * 7919 + 104729) % 233280;
    const r1 = seed / 233280;
    const r2 = ((seed * 11 + 29) % 233280) / 233280;
    const ring = i % 4;
    particles.push({
      angle: (i / count) * Math.PI * 2 + (r1 - 0.5) * 0.12,
      speed: (ring === 0 ? 1.0 : ring === 1 ? 0.76 : ring === 2 ? 0.52 : 0.3) * (0.8 + r2 * 0.4),
      ring,
      size: ring === 0 ? 2.6 : ring === 1 ? 2.1 : 1.5,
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
      x: 0.12 + r1 * 0.76,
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

const STARS = createStars(220);
const BURST_PARTICLES = createBurstParticles(140);
const PETALS = createPetals(28);

export function VarmalaScrollStory() {
  const cms = useCms();
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressValueRef = useRef(0);
  const [chapter, setChapter] = useState<0 | 1 | 2 | 3>(0);

  const heroSection = cms.pages.home.sections.find((s) => s.kind === "home-hero");
  const primarySlide = heroSection?.content.heroSlides?.[0];
  // Only scrub a video if the admin explicitly uploaded a custom hero video (not the generic default)
  const customVideoUrl =
    primarySlide?.videoUrl &&
    primarySlide.videoUrl !== "/videos/hero-bg.mp4" &&
    primarySlide.videoUrl !== "/videos/reel-1.mp4"
      ? primarySlide.videoUrl
      : null;

  const coupleImageUrl = "/images/hero/varmala-couple.jpg";
  const exchangeImageUrl = "/images/hero/varmala-exchange.jpg";

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 28,
    restDelta: 0.0005,
  });

  // Act 1 (0.00-0.20): Couple holding varmala
  // Act 2 (0.18-0.48): Placing varmala on each other + petal shower
  // Act 3 (0.46-0.74): Smooth zoom-out & upward tilt into starry night sky, tracking skyshot
  // Act 4 (0.72-0.92): Skyshot bursts in stars -> (0.88-1.00) white-gold flash to pure white + logo
  const coupleScale = useTransform(smoothProgress, [0, 0.46], [1, 1.06]);
  const exchangeOpacity = useTransform(smoothProgress, [0.14, 0.3], [0, 1]);
  const exchangeScale = coupleScale;
  const customVideoOpacity = useTransform(smoothProgress, [0.14, 0.24], [0, 1]);

  // Camera zoom-out + downward pan of the mandap stage (camera tilts up to follow skyshot)
  const stageScale = useTransform(smoothProgress, [0, 0.45, 0.72, 0.88], [1, 1.02, 0.68, 0.52]);
  const stageY = useTransform(smoothProgress, [0, 0.45, 0.75, 0.9], ["0%", "0%", "42%", "64%"]);
  const stageOpacity = useTransform(smoothProgress, [0.46, 0.74, 0.88], [1, 0.55, 0]);

  const nightSkyOpacity = useTransform(smoothProgress, [0.42, 0.62, 0.88, 0.95], [0, 1, 1, 0]);
  const petalsOpacity = useTransform(smoothProgress, [0.18, 0.28, 0.44, 0.54], [0, 0.95, 0.95, 0]);

  const act1Opacity = useTransform(smoothProgress, [0, 0.14, 0.22], [1, 1, 0]);
  const act2Opacity = useTransform(smoothProgress, [0.22, 0.3, 0.43, 0.5], [0, 1, 1, 0]);
  const act3Opacity = useTransform(smoothProgress, [0.5, 0.58, 0.69, 0.76], [0, 1, 1, 0]);
  const act4Opacity = useTransform(smoothProgress, [0.74, 0.81, 0.87, 0.92], [0, 1, 1, 0]);

  // White-screen finale + Wedding Flora logo reveal (flower emblem first, then alphabets)
  const whiteScreenOpacity = useTransform(smoothProgress, [0.87, 0.93, 1], [0, 1, 1]);
  const flowerOpacity = useTransform(smoothProgress, [0.91, 0.95, 1], [0, 1, 1]);
  const flowerScale = useTransform(smoothProgress, [0.91, 0.96], [0.82, 1]);
  const lettersOpacity = useTransform(smoothProgress, [0.94, 0.985, 1], [0, 1, 1]);
  const lettersY = useTransform(smoothProgress, [0.94, 0.985], [14, 0]);

  useMotionValueEvent(smoothProgress, "change", (p) => {
    progressValueRef.current = p;

    if (p < 0.2) setChapter(0);
    else if (p < 0.48) setChapter(1);
    else if (p < 0.73) setChapter(2);
    else setChapter(3);

    const video = videoRef.current;
    if (customVideoUrl && video && Number.isFinite(video.duration) && video.duration > 0) {
      const norm = Math.max(0, Math.min(1, (p - 0.12) / 0.78));
      const targetTime = norm * video.duration;
      if (Math.abs(video.currentTime - targetTime) > 0.04) {
        video.currentTime = targetTime;
      }
    }
  });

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

      // Fade out canvas cleanly as the white screen takes over (0.88 -> 0.94)
      const whiteFade = p > 0.87 ? Math.max(0, 1 - (p - 0.87) / 0.07) : 1;

      // 1. Twinkling Starry Night Sky (0.42 -> 0.94)
      const skyAlpha = Math.max(0, Math.min(1, (p - 0.42) / 0.2)) * whiteFade;
      if (skyAlpha > 0.01) {
        const panOffset = Math.max(0, p - 0.45) * 48;
        for (const s of STARS) {
          const twinkle = 0.42 + 0.58 * Math.sin(t * s.speed + s.phase);
          ctx.fillStyle = `rgba(255, 250, 238, ${skyAlpha * twinkle * 0.95})`;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h + panOffset, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Skyshot Rocket Launch & Camera Motion-Track Arc (0.48 -> 0.74)
      if (p >= 0.47 && p <= 0.76) {
        const fly = Math.max(0, Math.min(1, (p - 0.48) / 0.25));
        const easedFly = 1 - Math.pow(1 - fly, 2.1);

        const startX = w * 0.5;
        const startY = h * 0.84;
        const endX = w * 0.52;
        const endY = h * 0.32;

        const rocketX =
          startX + (endX - startX) * easedFly + Math.sin(easedFly * Math.PI) * (w * 0.025);
        const rocketY = startY + (endY - startY) * easedFly;

        // Tapered golden-crimson spark trail
        const trailSteps = 28;
        for (let i = 0; i < trailSteps; i++) {
          const back = i / trailSteps;
          const tp = Math.max(0, easedFly - back * 0.28);
          const tx = startX + (endX - startX) * tp + Math.sin(tp * Math.PI) * (w * 0.025);
          const ty = startY + (endY - startY) * tp;
          const alpha = (1 - back) * (1 - Math.max(0, (p - 0.71) / 0.05)) * 0.9;
          ctx.fillStyle =
            i % 4 === 0 ? `rgba(255, 51, 51, ${alpha})` : `rgba(248, 229, 193, ${alpha})`;
          ctx.beginPath();
          ctx.arc(tx, ty, (1 - back) * 3.5 + 0.6, 0, Math.PI * 2);
          ctx.fill();
        }

        // Rocket core glow
        if (p < 0.73) {
          const grad = ctx.createRadialGradient(rocketX, rocketY, 1, rocketX, rocketY, 32);
          grad.addColorStop(0, "rgba(255, 255, 255, 1)");
          grad.addColorStop(0.35, "rgba(248, 229, 193, 0.9)");
          grad.addColorStop(1, "rgba(248, 229, 193, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(rocketX, rocketY, 32, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Grand Skyshot Burst in Starry Night Sky (0.72 -> 0.92)
      if (p >= 0.71 && whiteFade > 0.01) {
        const burstP = Math.max(0, Math.min(1, (p - 0.72) / 0.2));
        const easedBurst = 1 - Math.pow(1 - burstP, 2.5);
        const cx = w * 0.52;
        const cy = h * 0.32;
        const maxRadius = Math.min(w, h) * 0.42;

        // Luminous shockwave & flash
        const flashAlpha = Math.max(0, 1 - burstP * 2.6) * whiteFade;
        if (flashAlpha > 0) {
          const flash = ctx.createRadialGradient(cx, cy, 2, cx, cy, maxRadius * 0.65);
          flash.addColorStop(0, `rgba(255, 253, 245, ${flashAlpha})`);
          flash.addColorStop(0.45, `rgba(248, 229, 193, ${flashAlpha * 0.65})`);
          flash.addColorStop(1, "rgba(248, 229, 193, 0)");
          ctx.fillStyle = flash;
          ctx.beginPath();
          ctx.arc(cx, cy, maxRadius * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }

        const gravity = burstP * burstP * 42;
        for (const pt of BURST_PARTICLES) {
          const dist = easedBurst * maxRadius * pt.speed;
          const px = cx + Math.cos(pt.angle) * dist;
          const py = cy + Math.sin(pt.angle) * dist + gravity;

          const tailDist = Math.max(0, (easedBurst - 0.15) * maxRadius * pt.speed);
          const tx = cx + Math.cos(pt.angle) * tailDist;
          const ty = cy + Math.sin(pt.angle) * tailDist + gravity * 0.65;

          const twinkle = 0.7 + 0.3 * Math.sin(t * 8 + pt.twinkleOffset);
          ctx.strokeStyle = pt.color;
          ctx.globalAlpha = whiteFade * twinkle * 0.88;
          ctx.lineWidth = pt.size * 0.85;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.stroke();

          ctx.fillStyle = pt.color;
          ctx.globalAlpha = whiteFade * twinkle;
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
      className="relative h-[360vh] w-full bg-[#07060A]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#07060A]">
        {/* Deep Starry Night Sky Backdrop */}
        <motion.div
          style={{ opacity: nightSkyOpacity }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_28%,#181B34_0%,#090A16_52%,#020205_100%)] pointer-events-none"
        />

        {/* Zooming & Panning Mandap Stage */}
        <motion.div
          style={{
            scale: stageScale,
            y: stageY,
            opacity: stageOpacity,
          }}
          className="absolute inset-0 overflow-hidden origin-center will-change-transform"
        >
          {/* Frame 1: Couple Holding Varmala (visible immediately on landing) */}
          <motion.div
            style={{ scale: coupleScale }}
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

          {/* Frame 2: Couple Placing Varmala on Each Other (crossfades in on scroll) */}
          {!customVideoUrl && (
            <motion.div
              style={{ opacity: exchangeOpacity, scale: exchangeScale }}
              className="absolute inset-0 will-change-transform"
            >
              <Image
                src={exchangeImageUrl}
                alt="Bride and groom exchanging rose and jasmine varmala garlands amidst falling petals"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          )}

          {/* Optional Custom Uploaded Video (if admin uploads a bespoke Varmala-to-Skyshot video) */}
          {customVideoUrl && (
            <motion.div style={{ opacity: customVideoOpacity }} className="absolute inset-0">
              <video
                ref={videoRef}
                src={customVideoUrl}
                poster={coupleImageUrl}
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          )}

          {/* Soft atmospheric top/bottom gradient so zoom-out melts seamlessly into night sky */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#05050C]/85 via-transparent to-[#05050C]/70 pointer-events-none" />
        </motion.div>

        {/* Varmala Floral Petal Shower Overlay */}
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
              className="absolute -top-6 rounded-full opacity-85 blur-[0.2px]"
            />
          ))}
        </motion.div>

        {/* Interactive Starfield + Skyshot Launch + Burst Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        {/* Pure White Screen + Wedding Flora Logo Finale (Flower first, then Alphabets) */}
        <motion.div
          style={{ opacity: whiteScreenOpacity }}
          className="absolute inset-0 z-20 bg-[#FFFFFF] flex flex-col items-center justify-center p-6 pointer-events-none"
        >
          <div className="flex flex-col items-center text-center space-y-4">
            <motion.div
              style={{ opacity: flowerOpacity, scale: flowerScale }}
              className="relative w-28 h-28 sm:w-36 sm:h-36 will-change-transform"
            >
              <Image
                src={cms.site.logoEmblemUrl || "/images/logo-emblem.png"}
                alt={`${cms.site.name} Flower Emblem`}
                fill
                unoptimized
                quality={100}
                className="object-contain"
              />
            </motion.div>

            <motion.div
              style={{ opacity: lettersOpacity, y: lettersY }}
              className="space-y-1.5 will-change-transform"
            >
              <p className="font-display text-2xl sm:text-4xl font-light uppercase tracking-[0.28em] text-[#000000]">
                {cms.site.name}
              </p>
              <p className="font-script text-xl sm:text-2xl text-[#8B8171]">
                {cms.site.tagline || "Timeless Indian Wedding Design"}
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Editorial Typography Overlays */}
        <div className="relative z-30 h-full flex flex-col justify-between p-6 sm:p-10 lg:p-14 pointer-events-none">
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

            <motion.div
              style={{ opacity: act4Opacity }}
              className="absolute top-0 left-0 space-y-2"
            >
              <p className="font-script text-[28px] sm:text-[38px] leading-tight text-[#F8E5C1]">
                Written in the Stars
              </p>
            </motion.div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <motion.div
              style={{ opacity: act1Opacity }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[#FAFAFA] text-[11px] tracking-[1px] uppercase"
            >
              <span>Scroll to witness the Varmala</span>
              <ChevronDown size={14} className="text-[#F8E5C1] animate-bounce" />
            </motion.div>

            <motion.div
              style={{ opacity: useTransform(smoothProgress, [0, 0.88, 0.94], [1, 1, 0]) }}
              className="ml-auto flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] uppercase tracking-[1.5px] text-[#FAFAFA]/80"
            >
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
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
