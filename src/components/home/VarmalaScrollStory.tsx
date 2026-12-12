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
    maxBitmaps: 40,
    windowRadius: 15,
    maxDpr: 2,
    lerpSpeed: 11,
    fallbackW: 1920,
    fallbackH: 1080,
  },
  mobile: {
    dir: "/frames/varmala-mobile",
    count: 117,
    finaleMin: 84,
    navThreshold: 0.95,
    maxBitmaps: 30,
    windowRadius: 14,
    maxDpr: 1.5,
    lerpSpeed: 15,
    fallbackW: 648,
    fallbackH: 1152,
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

/**
 * Width-safe mobile portrait fit: preserves 100% of groom, bride & Wedding Flora wordmark
 * inside tall 19.5:9 displays without horizontal cropping or bright/dark margin flickering.
 */
function drawMobileCrispFrame(
  ctx: CanvasRenderingContext2D,
  src: FrameSource,
  frameIdx: number,
  finaleMin: number,
  cw: number,
  ch: number,
  fallbackW: number,
  fallbackH: number
) {
  const { w: iw, h: ih } = getSourceDimensions(src, fallbackW, fallbackH);
  const scale = Math.min(cw / iw, ch / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = (cw - dw) * 0.5;
  // Slightly higher visual center keeps content clear of Safari's bottom toolbar even at t=0
  const dy = (ch - dh) * 0.36;

  ctx.globalAlpha = 1;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  if (frameIdx >= finaleMin) {
    ctx.fillStyle = "#fbf3ea";
    ctx.fillRect(0, 0, cw, ch);
  } else {
    ctx.fillStyle = "#120d0a";
    ctx.fillRect(0, 0, cw, ch);
    ctx.globalAlpha = 0.34;
    drawFrameCover(ctx, src, cw, ch, fallbackW, fallbackH);
    ctx.globalAlpha = 1;

    // Smooth cream wash across firework-flash frames (77..84) so edges dissolve naturally into #fbf3ea
    const flashWash = Math.max(0, Math.min(1, (frameIdx - (finaleMin - 8)) / 8));
    if (flashWash > 0) {
      ctx.globalAlpha = flashWash;
      ctx.fillStyle = "#fbf3ea";
      ctx.fillRect(0, 0, cw, ch);
      ctx.globalAlpha = 1;
    }
  }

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
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Layer 1: Lightweight compressed WebP blobs (~4.85MB on mobile), fetched sequentially
  const blobsRef = useRef<(Blob | null)[]>([]);
  // Layer 2: Strictly bounded sliding GPU ImageBitmap cache
  const bitmapsRef = useRef<Map<number, FrameSource>>(new Map());
  const decodingRef = useRef<Set<number>>(new Set());
  const centerIdxRef = useRef<number>(0);

  const lastNavStateRef = useRef(false);
  const lastHintStateRef = useRef(true);
  const lastEndPhaseRef = useRef(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const [pastMidpoint, setPastMidpoint] = useState(false);

  // Bounded sliding-window sequential preloader & decoder synced to scroll position
  useEffect(() => {
    if (!variant) return;
    const cfg = FRAME_CONFIGS[variant];
    const total = cfg.count;
    const isPinned = (idx: number) => idx === 0 || idx === total - 1;

    let cancelled = false;
    const blobs: (Blob | null)[] = Array.from({ length: total }, () => null);
    blobsRef.current = blobs;
    const bitmaps = new Map<number, FrameSource>();
    bitmapsRef.current = bitmaps;
    const decoding = new Set<number>();
    decodingRef.current = decoding;
    let activeDecodeCount = 0;

    const closeFrame = (src: FrameSource) => {
      if (typeof ImageBitmap !== "undefined" && src instanceof ImageBitmap) {
        src.close();
      }
    };

    const evictIfNeeded = (centerIdx: number) => {
      while (bitmaps.size >= cfg.maxBitmaps) {
        let farthestKey: number | null = null;
        let farthestDist = -1;
        for (const k of bitmaps.keys()) {
          if (isPinned(k)) continue;
          const dist = Math.abs(k - centerIdx);
          if (dist > farthestDist) {
            farthestDist = dist;
            farthestKey = k;
          }
        }
        if (farthestKey === null) break;
        const stale = bitmaps.get(farthestKey);
        bitmaps.delete(farthestKey);
        if (stale) closeFrame(stale);
      }
    };

    const decodeIndex = async (idx: number) => {
      if (cancelled || idx < 0 || idx >= total) return;
      if (bitmaps.has(idx) || decoding.has(idx)) return;
      const blob = blobs[idx];
      if (!blob) return;

      decoding.add(idx);
      activeDecodeCount++;
      try {
        let src: FrameSource;
        if (typeof createImageBitmap === "function") {
          src = await createImageBitmap(blob);
        } else {
          const objUrl = URL.createObjectURL(blob);
          src = await new Promise<HTMLImageElement>((resolve, reject) => {
            const img = new window.Image();
            img.onload = () => {
              URL.revokeObjectURL(objUrl);
              resolve(img);
            };
            img.onerror = (err) => {
              URL.revokeObjectURL(objUrl);
              reject(err);
            };
            img.src = objUrl;
          });
        }

        if (cancelled) {
          closeFrame(src);
          return;
        }

        if (!isPinned(idx) && Math.abs(idx - centerIdxRef.current) > cfg.windowRadius + 6) {
          closeFrame(src);
          return;
        }

        evictIfNeeded(centerIdxRef.current);
        bitmaps.set(idx, src);
        window.dispatchEvent(new CustomEvent("wf-varmala-decoded", { detail: idx }));
      } catch {
        // Silently ignore transient decode error; fallback frame keeps canvas smooth
      } finally {
        decoding.delete(idx);
        activeDecodeCount--;
        if (!cancelled) pumpDecodeWindow();
      }
    };

    const pumpDecodeWindow = () => {
      if (cancelled) return;
      const maxConcurrent = 3;
      if (activeDecodeCount >= maxConcurrent) return;

      const center = centerIdxRef.current;
      const candidates: number[] = [0, total - 1];
      for (let d = 0; d <= cfg.windowRadius; d++) {
        if (center + d < total) candidates.push(center + d);
        if (d > 0 && center - d >= 0) candidates.push(center - d);
      }

      for (const idx of candidates) {
        if (activeDecodeCount >= maxConcurrent) break;
        if (!bitmaps.has(idx) && !decoding.has(idx) && blobs[idx]) {
          void decodeIndex(idx);
        }
      }
    };

    const controller = new AbortController();
    // Strictly sequential fetch order after start & end frames eliminates sparse frame jumps
    const fetchOrder: number[] = [0, total - 1, total - 2];
    for (let i = 1; i < total - 2; i++) {
      fetchOrder.push(i);
    }

    let cursor = 0;
    const FETCH_CONCURRENCY = 6;
    const claimed = new Set<number>();

    const fetchNext = async () => {
      while (!cancelled && cursor < fetchOrder.length) {
        // Prioritize fetching around active scroll target if user already scrubbed down
        let idx: number | null = null;
        const center = centerIdxRef.current;
        for (let d = 0; d <= cfg.windowRadius; d++) {
          const fwd = center + d;
          if (fwd < total && !blobs[fwd] && !claimed.has(fwd)) {
            idx = fwd;
            claimed.add(fwd);
            break;
          }
        }
        if (idx === null) {
          while (cursor < fetchOrder.length) {
            const next = fetchOrder[cursor++];
            if (!blobs[next] && !claimed.has(next)) {
              idx = next;
              claimed.add(next);
              break;
            }
          }
        }
        if (idx === null) return;

        try {
          const res = await fetch(getFrameUrl(cfg.dir, total, idx), {
            signal: controller.signal,
            cache: "force-cache",
          });
          if (!res.ok) {
            claimed.delete(idx);
            continue;
          }
          const blob = await res.blob();
          if (cancelled) return;
          blobs[idx] = blob;
          if (isPinned(idx) || Math.abs(idx - centerIdxRef.current) <= cfg.windowRadius + 2) {
            pumpDecodeWindow();
          }
        } catch {
          claimed.delete(idx);
          if (cancelled) return;
        }
      }
    };

    for (let w = 0; w < FETCH_CONCURRENCY; w++) {
      void fetchNext();
    }

    const onCenterChanged = () => pumpDecodeWindow();
    window.addEventListener("wf-varmala-decode", onCenterChanged);

    return () => {
      cancelled = true;
      controller.abort();
      window.removeEventListener("wf-varmala-decode", onCenterChanged);
      for (const src of bitmaps.values()) {
        closeFrame(src);
      }
      bitmaps.clear();
      decoding.clear();
      blobsRef.current = [];
    };
  }, [variant]);

  // Unified Lenis + GSAP ticker render loop with synchronous resize repaint (zero black flashes)
  useEffect(() => {
    if (!variant) return;
    const cfg = FRAME_CONFIGS[variant];
    const total = cfg.count;
    const isMobileMode = variant === "mobile";

    const container = containerRef.current;
    const stickyEl = stickyRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || !stickyEl) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let cw = 0;
    let ch = 0;
    let lastDrawnFloat = -1;
    let lastDrawnInt = -1;
    let lastWindowKey = -1;
    let lastPainted: { src: FrameSource; idx: number } | null = null;

    const paintMobile = (src: FrameSource, idx: number) => {
      drawMobileCrispFrame(
        ctx,
        src,
        idx,
        cfg.finaleMin,
        cw,
        ch,
        cfg.fallbackW,
        cfg.fallbackH
      );
      lastPainted = { src, idx };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, cfg.maxDpr);
      const nextW = Math.max(1, Math.floor(rect.width * dpr));
      const nextH = Math.max(1, Math.floor(rect.height * dpr));
      if (Math.abs(canvas.width - nextW) <= 1 && Math.abs(canvas.height - nextH) <= 1 && cw > 0) {
        return;
      }
      cw = rect.width;
      ch = rect.height;
      canvas.width = nextW;
      canvas.height = nextH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Repaint synchronously right after buffer resize so canvas never shows a 1-frame blank flash
      if (lastPainted) {
        if (isMobileMode) {
          paintMobile(lastPainted.src, lastPainted.idx);
        } else {
          drawFrameCover(ctx, lastPainted.src, cw, ch, cfg.fallbackW, cfg.fallbackH);
        }
      }
      lastDrawnFloat = -1;
      lastDrawnInt = -1;
    };

    resize();
    window.addEventListener("resize", resize);

    const findNearestLoaded = (target: number): { src: FrameSource; idx: number } | null => {
      const bitmaps = bitmapsRef.current;
      const direct = bitmaps.get(target);
      if (direct) return { src: direct, idx: target };

      // Keep end-of-scroll finale frames separate from dark ceremony frames
      const minBound = target >= cfg.finaleMin ? cfg.finaleMin : 0;
      for (let d = 1; d < total; d++) {
        if (target - d >= minBound) {
          const prev = bitmaps.get(target - d);
          if (prev) return { src: prev, idx: target - d };
        }
        if (target + d < total) {
          const next = bitmaps.get(target + d);
          if (next) return { src: next, idx: target + d };
        }
      }
      return null;
    };

    let targetProgress = 0;
    let smoothedProgress = 0;

    const readProgress = () => {
      const rect = container.getBoundingClientRect();
      const stickyHeight = stickyEl.offsetHeight || window.innerHeight;
      const scrollable = Math.max(1, container.offsetHeight - stickyHeight);
      targetProgress = Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    readProgress();
    smoothedProgress = targetProgress;

    const initialCenter = Math.min(
      total - 1,
      Math.max(0, Math.round(smoothedProgress * (total - 1)))
    );
    centerIdxRef.current = initialCenter;
    window.dispatchEvent(new Event("wf-varmala-decode"));

    const initialNavVisible = smoothedProgress >= cfg.navThreshold;
    lastNavStateRef.current = initialNavVisible;
    window.dispatchEvent(
      new CustomEvent("wf-varmala-progress", {
        detail: { progress: smoothedProgress, visible: initialNavVisible },
      })
    );

    const unsubscribeLenis = lenis ? lenis.on("scroll", readProgress) : undefined;
    window.addEventListener("scroll", readProgress, { passive: true });

    const onFrameDecoded = () => {
      // Force draw refresh if the currently visible rounded frame just finished decoding
      lastDrawnInt = -1;
      lastDrawnFloat = -1;
    };
    window.addEventListener("wf-varmala-decoded", onFrameDecoded);

    const renderTick = (_time: number, deltaTime: number) => {
      readProgress();

      const dt = Math.min(0.05, Math.max(0.001, (deltaTime || 16.67) * 0.001));
      const alpha = 1 - Math.exp(-cfg.lerpSpeed * dt);
      smoothedProgress += (targetProgress - smoothedProgress) * alpha;
      if (Math.abs(targetProgress - smoothedProgress) < 0.0001) {
        smoothedProgress = targetProgress;
      }

      const showHint = smoothedProgress < 0.04;
      if (showHint !== lastHintStateRef.current) {
        lastHintStateRef.current = showHint;
        setShowPrompt(showHint);
      }

      const isEndPhase = smoothedProgress >= 0.72;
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
      const targetInt = Math.min(total - 1, Math.max(0, Math.round(frameFloat)));
      centerIdxRef.current = targetInt;
      if (targetInt !== lastWindowKey) {
        lastWindowKey = targetInt;
        window.dispatchEvent(new Event("wf-varmala-decode"));
      }

      if (isMobileMode) {
        // Crisp single-frame rendering avoids dual-layer half-opacity shimmer on mobile
        if (targetInt !== lastDrawnInt) {
          const match = findNearestLoaded(targetInt);
          if (match) {
            paintMobile(match.src, match.idx);
            lastDrawnInt = targetInt;
          }
        }
        return;
      }

      if (Math.abs(frameFloat - lastDrawnFloat) > 0.0012 || lastDrawnFloat < 0) {
        const idxA = Math.min(total - 1, Math.max(0, Math.floor(frameFloat)));
        const idxB = Math.min(total - 1, idxA + 1);
        const blend = frameFloat - idxA;

        const matchA = findNearestLoaded(idxA);
        const srcB = bitmapsRef.current.get(idxB) ?? null;

        if (matchA) {
          ctx.globalAlpha = 1;
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          drawFrameCover(ctx, matchA.src, cw, ch, cfg.fallbackW, cfg.fallbackH);
          lastPainted = matchA;
          if (srcB && srcB !== matchA.src && blend > 0.015) {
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
      window.removeEventListener("wf-varmala-decoded", onFrameDecoded);
    };
  }, [lenis, variant]);

  return (
    <section
      id="varmala-scroll-story"
      ref={containerRef}
      aria-label="Wedding Flora Varmala Scroll Experience"
      className="relative h-[250vh] md:h-[520vh] w-full bg-[#FAF6F0]"
    >
      <div
        ref={stickyRef}
        className={`sticky top-0 h-[100lvh] md:h-screen w-full overflow-hidden ${
          pastMidpoint ? "bg-[#fbf3ea]" : "bg-[#120d0a] md:bg-[#FAF6F0]"
        }`}
      >
        {/* Phase-matched responsive backdrops guarantee crisp start/end frames on both mobile & desktop */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pastMidpoint ? "/frames/varmala/frame_188.webp" : "/frames/varmala/frame_001.webp"}
          alt={
            pastMidpoint
              ? "Wedding Flora Brand Emblem Finale"
              : "Royal Indian bride and groom varmala ceremony"
          }
          className="hidden md:block absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={
            pastMidpoint
              ? "/frames/varmala-mobile/frame_117.webp"
              : "/frames/varmala-mobile/frame_001.webp"
          }
          alt={
            pastMidpoint
              ? "Wedding Flora Brand Emblem Finale"
              : "Royal Indian bride and groom varmala ceremony"
          }
          className="block md:hidden absolute inset-0 w-full h-full object-contain object-[50%_36%] pointer-events-none select-none"
        />

        {/* High-DPI GPU-Bitmap Canvas Frame Renderer synced with Lenis */}
        <canvas
          id="varmala-scroll-canvas"
          ref={canvasRef}
          onContextMenu={(e) => e.preventDefault()}
          className="relative z-10 w-full h-full block"
        />

        {/* Minimal scroll hint at scroll = 0 */}
        <motion.div
          animate={{ opacity: showPrompt ? 1 : 0, y: showPrompt ? 0 : 10 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute bottom-20 md:bottom-7 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/25 text-[#FAFAFA] font-engraved font-bold text-[10px] uppercase tracking-[0.2em] whitespace-nowrap"
        >
          <span>Scroll to experience</span>
          <ChevronDown size={14} className="text-[#F8E5C1] animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
