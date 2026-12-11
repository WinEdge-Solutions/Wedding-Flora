"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function VarmalaScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const pendingTimeRef = useRef<number | null>(null);
  const isSeekingRef = useRef(false);
  const lastNavStateRef = useRef(false);
  const [showPrompt, setShowPrompt] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const seekTo = (targetTime: number) => {
      if (isSeekingRef.current) {
        pendingTimeRef.current = targetTime;
        return;
      }
      if (Math.abs(video.currentTime - targetTime) < 0.008) return;
      isSeekingRef.current = true;
      video.currentTime = targetTime;
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
      if (pendingTimeRef.current !== null) {
        const next = pendingTimeRef.current;
        pendingTimeRef.current = null;
        if (Math.abs(video.currentTime - next) >= 0.008) {
          isSeekingRef.current = true;
          video.currentTime = next;
        }
      }
    };

    video.addEventListener("seeked", handleSeeked);

    let rafId = 0;
    let lastProgress = -1;

    const syncFrame = () => {
      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));

      if (Math.abs(progress - lastProgress) > 0.0005) {
        lastProgress = progress;
        setShowPrompt(progress < 0.05);

        const navVisible = progress >= 0.88;
        if (navVisible !== lastNavStateRef.current) {
          lastNavStateRef.current = navVisible;
          window.dispatchEvent(
            new CustomEvent("wf-varmala-progress", { detail: { progress } })
          );
        }

        if (Number.isFinite(video.duration) && video.duration > 0) {
          seekTo(progress * video.duration);
        }
      }

      rafId = requestAnimationFrame(syncFrame);
    };

    rafId = requestAnimationFrame(syncFrame);

    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener("seeked", handleSeeked);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Wedding Flora Varmala Scroll Experience"
      className="relative h-[420vh] w-full bg-[#000000]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#000000]">
        <video
          ref={videoRef}
          src="/videos/varmala-scroll.mp4"
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center"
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
