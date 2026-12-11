"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ChevronDown } from "lucide-react";
import { useLenis } from "@/components/layout/SiteChromeShell";

const FRAME_CONFIGS = {
  desktop: {
    dir: "/frames/varmala",
    count: 188,
    finaleMin: 151,
    navThreshold: 0.985,
    fallbackW: 1920,
    fallbackH: 1080,
  },
  mobile: {
    dir: "/frames/varmala-mobile",
    count: 187,
    finaleMin: 134,
    navThreshold: 0.9,
    fallbackW: 1080,
    fallbackH: 1920,
  },
} as const;

type VariantKey = keyof typeof FRAME_CONFIGS;

function subscribeViewport(cb: () => void) {
  const mql = window.matchMedia("(max-width: 767px)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getVariantSnapshot(): VariantKey {
  return window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop";
}

function getVariantServerSnapshot(): VariantKey | null {
  return null;
}

function getFrameUrl(dir: string, count: number, index: number): string {
  const num = String(Math.max(1, Math.min(count, index + 1))).padStart(3, "0");
  return `${dir}/frame_${num}.webp`;
}

type FrameSource = ImageBitmap | HTMLImageElement;

function getSourceDimensions(
  src: FrameSource,
  fallbackW: number,
  fallbackH: number
): { w: number; h: number } {
  if (typeof ImageBitmap !== "undefined" && src instanceof ImageBitmap) {
    return { w: src.width || fallbackW, h: src.height || fallbackH };
  }
  const img = src as HTMLImageElement;
  return { w: img.naturalWidth || fallbackW, h: img.naturalHeight || fallbackH };
}

function drawFrameCover(
  ctx: CanvasRenderingContext2D,
  src: FrameSource,
  cw: number,
  ch: number,
  fallbackW: number,
  fallbackH: number
) {
  const { w: iw, h: ih } = getSourceDimensions(src, fallbackW, fallbackH);
  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) * 0.5;
  const dy = (ch - dh) * 0.5;
  ctx.drawImage(src, dx, dy, dw, dh);
}

export function VarmalaScrollStory() {
  const lenis = useLenis();
  const variant = useSyncExternalStore(
    subscribeViewport,
    getVariantSnapshot,
    getVariantServerSnapshot
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(FrameSource | null)[]>([]);
  const loadedRef = useRef<boolean[]>([]);
  const lastNavStateRef = useRef(false);
  const lastHintStateRef = useRef(true);
  const lastEndPhaseRef = useRef(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const [pastMidpoint, setPastMidpoint] = useState(false);

  // Preload & pre-decode all frames for the active viewport (mobile vs desktop)
  useEffect(() => {
    if (!variant) return;
    const cfg = FRAME_CONFIGS[variant];
    const total = cfg.count;

    let cancelled = false;
    const frames: (FrameSource | null)[] = Array.from({ length: total }, () => null);
    const loaded: boolean[] = Array.from({ length: total }, () => false);
    framesRef.current = frames;
    loadedRef.current = loaded;

    const priorityOrder: number[] = [];
    const seen = new Set<number>();

    const pushIdx = (i: number) => {
      if (i >= 0 && i < total && !seen.has(i)) {
        seen.add(i);
        priorityOrder.push(i);
      }
    };

    pushIdx(0);
    pushIdx(total - 1);
    pushIdx(total - 10);
    for (let i = 0; i < total; i += 10) pushIdx(i);
    for (let i = 0; i < total; i += 3) pushIdx(i);
    for (let i = 0; i < total; i++) pushIdx(i);

    let cursor = 0;
    const CONCURRENCY = 6;

    const loadNext = () => {
      if (cancelled || cursor >= priorityOrder.length) return;
      const idx = priorityOrder[cursor++];
      const img = new window.Image();
      img.decoding = "async";
      img.src = getFrameUrl(cfg.dir, total, idx);
      img.onload = async () => {
        if (cancelled) return;
        try {
          if (typeof createImageBitmap === "function") {
            const bitmap = await createImageBitmap(img);
            if (cancelled) {
              bitmap.close();
              return;
            }
            frames[idx] = bitmap;
          } else {
            frames[idx] = img;
          }
        } catch {
          frames[idx] = img;
        }
        loaded[idx] = true;
        loadNext();
      };
      img.onerror = () => {
        if (!cancelled) loadNext();
      };
    };

    for (let w = 0; w < CONCURRENCY; w++) {
      loadNext();
    }

    return () => {
      cancelled = true;
      for (const item of frames) {
        if (item && typeof ImageBitmap !== "undefined" && item instanceof ImageBitmap) {
          item.close();
        }
      }
    };
  }, [variant]);

  // Unified Lenis + GSAP ticker render loop with frame-rate-independent smoothing
  useEffect(() => {
    if (!variant) return;
    const cfg = FRAME_CONFIGS[variant];
    const total = cfg.count;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let cw = 0;
    let ch = 0;
    let lastDrawnFloat = -1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = rect.width;
      ch = rect.height;
      canvas.width = Math.max(1, Math.floor(cw * dpr));
      canvas.height = Math.max(1, Math.floor(ch * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnFloat = -1;
    };

    resize();
    window.addEventListener("resize", resize);

    const findNearestLoaded = (target: number): FrameSource | null => {
      if (loadedRef.current[target]) return framesRef.current[target];
      // Prevent end-of-scroll finale frames from ever falling back to couple frames
      const minBound = target >= cfg.finaleMin ? cfg.finaleMin : 0;
      for (let d = 1; d < total; d++) {
        if (target - d >= minBound && loadedRef.current[target - d]) {
          return framesRef.current[target - d];
        }
        if (target + d < total && loadedRef.current[target + d]) {
          return framesRef.current[target + d];
        }
      }
      return null;
    };

    let targetProgress = 0;
    let smoothedProgress = 0;

    const readProgress = () => {
      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
      targetProgress = Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    readProgress();
    smoothedProgress = targetProgress;

    // Emit initial nav visibility cleanly on mount if already past the scroll video
    const initialNavVisible = smoothedProgress >= cfg.navThreshold;
    lastNavStateRef.current = initialNavVisible;
    window.dispatchEvent(
      new CustomEvent("wf-varmala-progress", {
        detail: { progress: smoothedProgress, visible: initialNavVisible },
      })
    );

    const unsubscribeLenis = lenis ? lenis.on("scroll", readProgress) : undefined;
    window.addEventListener("scroll", readProgress, { passive: true });

    const renderTick = (_time: number, deltaTime: number) => {
      readProgress();

      // Frame-rate-independent exponential smoothing (consistent across 60Hz/120Hz/144Hz)
      const dt = Math.min(0.05, Math.max(0.001, (deltaTime || 16.67) * 0.001));
      const alpha = 1 - Math.exp(-11 * dt);
      smoothedProgress += (targetProgress - smoothedProgress) * alpha;
      if (Math.abs(targetProgress - smoothedProgress) < 0.0001) {
        smoothedProgress = targetProgress;
      }

      const showHint = smoothedProgress < 0.04;
      if (showHint !== lastHintStateRef.current) {
        lastHintStateRef.current = showHint;
        setShowPrompt(showHint);
      }

      const isEndPhase = smoothedProgress >= 0.8;
      if (isEndPhase !== lastEndPhaseRef.current) {
        lastEndPhaseRef.current = isEndPhase;
        setPastMidpoint(isEndPhase);
      }

      const navVisible = smoothedProgress >= cfg.navThreshold;
      if (navVisible !== lastNavStateRef.current) {
        lastNavStateRef.current = navVisible;
        window.dispatchEvent(
          new CustomEvent("wf-varmala-progress", {
            detail: { progress: smoothedProgress, visible: navVisible },
          })
        );
      }

      const frameFloat = smoothedProgress * (total - 1);
      if (Math.abs(frameFloat - lastDrawnFloat) > 0.0012 || lastDrawnFloat < 0) {
        const idxA = Math.min(total - 1, Math.max(0, Math.floor(frameFloat)));
        const idxB = Math.min(total - 1, idxA + 1);
        const blend = frameFloat - idxA;

        const srcA = findNearestLoaded(idxA);
        const srcB = loadedRef.current[idxB] ? framesRef.current[idxB] : null;

        if (srcA) {
          ctx.globalAlpha = 1;
          drawFrameCover(ctx, srcA, cw, ch, cfg.fallbackW, cfg.fallbackH);
          if (srcB && srcB !== srcA && blend > 0.015) {
            ctx.globalAlpha = blend;
            drawFrameCover(ctx, srcB, cw, ch, cfg.fallbackW, cfg.fallbackH);
            ctx.globalAlpha = 1;
          }
          lastDrawnFloat = frameFloat;
        }
      }
    };

    gsap.ticker.add(renderTick);

    return () => {
      gsap.ticker.remove(renderTick);
      if (unsubscribeLenis) unsubscribeLenis();
      window.removeEventListener("scroll", readProgress);
      window.removeEventListener("resize", resize);
    };
  }, [lenis, variant]);

  return (
    <section
      id="varmala-scroll-story"
      ref={containerRef}
      aria-label="Wedding Flora Varmala Scroll Experience"
      className="relative h-[520vh] w-full bg-[#FAF6F0]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#FAF6F0]">
        {/* Phase-matched responsive backdrops guarantee crisp start/end frames on both mobile & desktop */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pastMidpoint ? "/frames/varmala/frame_188.webp" : "/frames/varmala/frame_001.webp"}
          alt={
            pastMidpoint
              ? "Wedding Flora Brand Emblem Finale"
              : "Royal Indian bride and groom varmala ceremony"
          }
          className="hidden md:block absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={
            pastMidpoint
              ? "/frames/varmala-mobile/frame_187.webp"
              : "/frames/varmala-mobile/frame_001.webp"
          }
          alt={
            pastMidpoint
              ? "Wedding Flora Brand Emblem Finale"
              : "Royal Indian bride and groom varmala ceremony"
          }
          className="block md:hidden absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* High-DPI GPU-Bitmap Canvas Frame Renderer synced with Lenis */}
        <canvas ref={canvasRef} className="relative z-10 w-full h-full block" />

        {/* Minimal scroll hint at scroll = 0 */}
        <motion.div
          animate={{ opacity: showPrompt ? 1 : 0, y: showPrompt ? 0 : 10 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/25 text-[#FAFAFA] font-engraved font-bold text-[10px] uppercase tracking-[0.2em] whitespace-nowrap"
        >
          <span>Scroll to experience</span>
          <ChevronDown size={14} className="text-[#F8E5C1] animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
