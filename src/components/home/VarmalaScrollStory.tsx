"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ChevronDown } from "lucide-react";
import { useLenis } from "@/components/layout/SiteChromeShell";

const TOTAL_FRAMES = 188;

function getFrameUrl(index: number): string {
  const num = String(Math.max(1, Math.min(TOTAL_FRAMES, index + 1))).padStart(3, "0");
  return `/frames/varmala/frame_${num}.webp`;
}

type FrameSource = ImageBitmap | HTMLImageElement;

function getSourceDimensions(src: FrameSource): { w: number; h: number } {
  if (typeof ImageBitmap !== "undefined" && src instanceof ImageBitmap) {
    return { w: src.width || 1920, h: src.height || 1080 };
  }
  const img = src as HTMLImageElement;
  return { w: img.naturalWidth || 1920, h: img.naturalHeight || 1080 };
}

function drawFrameCover(
  ctx: CanvasRenderingContext2D,
  src: FrameSource,
  cw: number,
  ch: number
) {
  const { w: iw, h: ih } = getSourceDimensions(src);
  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) * 0.5;
  const dy = (ch - dh) * 0.5;
  ctx.drawImage(src, dx, dy, dw, dh);
}

export function VarmalaScrollStory() {
  const lenis = useLenis();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(FrameSource | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const loadedRef = useRef<boolean[]>(Array.from({ length: TOTAL_FRAMES }, () => false));
  const lastNavStateRef = useRef(false);
  const lastHintStateRef = useRef(true);
  const lastEndPhaseRef = useRef(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const [pastMidpoint, setPastMidpoint] = useState(false);

  // Preload & pre-decode all 188 frames into GPU ImageBitmaps (start & end frames first!)
  useEffect(() => {
    let cancelled = false;
    const frames = framesRef.current;
    const loaded = loadedRef.current;
    const priorityOrder: number[] = [];
    const seen = new Set<number>();

    const pushIdx = (i: number) => {
      if (i >= 0 && i < TOTAL_FRAMES && !seen.has(i)) {
        seen.add(i);
        priorityOrder.push(i);
      }
    };

    pushIdx(0);
    pushIdx(TOTAL_FRAMES - 1);
    pushIdx(TOTAL_FRAMES - 10);
    for (let i = 0; i < TOTAL_FRAMES; i += 10) pushIdx(i);
    for (let i = 0; i < TOTAL_FRAMES; i += 3) pushIdx(i);
    for (let i = 0; i < TOTAL_FRAMES; i++) pushIdx(i);

    let cursor = 0;
    const CONCURRENCY = 6;

    const loadNext = () => {
      if (cancelled || cursor >= priorityOrder.length) return;
      const idx = priorityOrder[cursor++];
      const img = new window.Image();
      img.decoding = "async";
      img.src = getFrameUrl(idx);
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
  }, []);

  // Unified Lenis + GSAP ticker render loop with frame-rate-independent smoothing
  useEffect(() => {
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
      const minBound = target >= 151 ? 151 : 0;
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (target - d >= minBound && loadedRef.current[target - d]) {
          return framesRef.current[target - d];
        }
        if (target + d < TOTAL_FRAMES && loadedRef.current[target + d]) {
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

      const navVisible = smoothedProgress >= 0.88;
      if (navVisible !== lastNavStateRef.current) {
        lastNavStateRef.current = navVisible;
        window.dispatchEvent(
          new CustomEvent("wf-varmala-progress", { detail: { progress: smoothedProgress } })
        );
      }

      const frameFloat = smoothedProgress * (TOTAL_FRAMES - 1);
      if (Math.abs(frameFloat - lastDrawnFloat) > 0.0012 || lastDrawnFloat < 0) {
        const idxA = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(frameFloat)));
        const idxB = Math.min(TOTAL_FRAMES - 1, idxA + 1);
        const blend = frameFloat - idxA;

        const srcA = findNearestLoaded(idxA);
        const srcB = loadedRef.current[idxB] ? framesRef.current[idxB] : null;

        if (srcA) {
          ctx.globalAlpha = 1;
          drawFrameCover(ctx, srcA, cw, ch);
          if (srcB && srcB !== srcA && blend > 0.015) {
            ctx.globalAlpha = blend;
            drawFrameCover(ctx, srcB, cw, ch);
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
  }, [lenis]);

  return (
    <section
      ref={containerRef}
      aria-label="Wedding Flora Varmala Scroll Experience"
      className="relative h-[520vh] w-full bg-[#FAF6F0]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#FAF6F0]">
        {/* Phase-matched backdrop guarantees end of scroll never reveals starting frame */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pastMidpoint ? "/frames/varmala/frame_188.webp" : "/frames/varmala/frame_001.webp"}
          alt={
            pastMidpoint
              ? "Wedding Flora Brand Emblem Finale"
              : "Royal Indian bride and groom varmala ceremony"
          }
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* High-DPI GPU-Bitmap Canvas Frame Renderer synced with Lenis */}
        <canvas ref={canvasRef} className="relative z-10 w-full h-full block" />

        {/* Minimal scroll hint at scroll = 0 */}
        <motion.div
          animate={{ opacity: showPrompt ? 1 : 0, y: showPrompt ? 0 : 10 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-[#FAFAFA] text-[11px] uppercase tracking-[2px]"
        >
          <span>Scroll to experience</span>
          <ChevronDown size={14} className="text-[#F8E5C1] animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
