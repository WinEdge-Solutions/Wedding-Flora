"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ChevronDown } from "lucide-react";
import { useLenis } from "@/components/layout/SiteChromeShell";

const TOTAL_FRAMES = 192;

function getFrameUrl(index: number): string {
  const num = String(Math.max(1, Math.min(TOTAL_FRAMES, index + 1))).padStart(3, "0");
  return `/frames/varmala/frame_${num}.webp`;
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number
) {
  const iw = img.naturalWidth || 1920;
  const ih = img.naturalHeight || 1080;
  const scale = Math.max(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) * 0.5;
  const dy = (ch - dh) * 0.5;
  ctx.drawImage(img, dx, dy, dw, dh);
}

export function VarmalaScrollStory() {
  const lenis = useLenis();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const loadedRef = useRef<boolean[]>(Array.from({ length: TOTAL_FRAMES }, () => false));
  const lastNavStateRef = useRef(false);
  const [showPrompt, setShowPrompt] = useState(true);

  // Progressive keyframe-first preloader so frame 0 + coarse scrub frames decode immediately,
  // followed smoothly by every intermediate frame at full 1080p quality
  useEffect(() => {
    let cancelled = false;
    const priorityOrder: number[] = [];
    const seen = new Set<number>();

    const pushIdx = (i: number) => {
      if (i >= 0 && i < TOTAL_FRAMES && !seen.has(i)) {
        seen.add(i);
        priorityOrder.push(i);
      }
    };

    pushIdx(0);
    for (let i = 0; i < TOTAL_FRAMES; i += 12) pushIdx(i);
    for (let i = 0; i < TOTAL_FRAMES; i += 4) pushIdx(i);
    for (let i = 0; i < TOTAL_FRAMES; i++) pushIdx(i);

    let cursor = 0;
    const CONCURRENCY = 6;

    const loadNext = () => {
      if (cancelled || cursor >= priorityOrder.length) return;
      const idx = priorityOrder[cursor++];
      const img = new window.Image();
      img.decoding = "async";
      img.src = getFrameUrl(idx);
      img.onload = () => {
        if (cancelled) return;
        framesRef.current[idx] = img;
        loadedRef.current[idx] = true;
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
    };
  }, []);

  // Unified Lenis + GSAP ticker render loop with sub-frame blending for ultra-smooth playback
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let cw = 0;
    let ch = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = rect.width;
      ch = rect.height;
      canvas.width = Math.max(1, Math.floor(cw * dpr));
      canvas.height = Math.max(1, Math.floor(ch * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const findNearestLoaded = (target: number): HTMLImageElement | null => {
      if (loadedRef.current[target]) return framesRef.current[target];
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (target - d >= 0 && loadedRef.current[target - d]) {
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
    let lastDrawnFloat = -1;

    const readProgress = () => {
      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
      targetProgress = Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    readProgress();

    // Update target progress directly on Lenis smooth scroll ticks
    const unsubscribeLenis = lenis ? lenis.on("scroll", readProgress) : undefined;
    window.addEventListener("scroll", readProgress, { passive: true });

    const renderTick = () => {
      readProgress();
      smoothedProgress += (targetProgress - smoothedProgress) * 0.24;
      if (Math.abs(targetProgress - smoothedProgress) < 0.0001) {
        smoothedProgress = targetProgress;
      }

      const showHint = smoothedProgress < 0.04;
      setShowPrompt(showHint);

      const navVisible = smoothedProgress >= 0.88;
      if (navVisible !== lastNavStateRef.current) {
        lastNavStateRef.current = navVisible;
        window.dispatchEvent(
          new CustomEvent("wf-varmala-progress", { detail: { progress: smoothedProgress } })
        );
      }

      const frameFloat = smoothedProgress * (TOTAL_FRAMES - 1);
      if (Math.abs(frameFloat - lastDrawnFloat) > 0.002 || lastDrawnFloat < 0) {
        const idxA = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(frameFloat)));
        const idxB = Math.min(TOTAL_FRAMES - 1, idxA + 1);
        const blend = frameFloat - idxA;

        const imgA = findNearestLoaded(idxA);
        const imgB = loadedRef.current[idxB] ? framesRef.current[idxB] : null;

        if (imgA) {
          ctx.globalAlpha = 1;
          drawImageCover(ctx, imgA, cw, ch);
          if (imgB && imgB !== imgA && blend > 0.02) {
            ctx.globalAlpha = blend;
            drawImageCover(ctx, imgB, cw, ch);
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
      className="relative h-[460vh] w-full bg-[#000000]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#000000]">
        {/* Instant first-paint backdrop image before frame 0 decodes into canvas */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/frames/varmala/frame_001.webp"
          alt="Royal Indian bride and groom varmala ceremony"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        />

        {/* High-DPI 120fps Canvas Frame Renderer synced with Lenis */}
        <canvas
          ref={canvasRef}
          className="relative z-10 w-full h-full block"
        />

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
