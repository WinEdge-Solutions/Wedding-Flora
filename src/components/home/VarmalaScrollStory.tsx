"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function VarmalaScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const targetTimeRef = useRef(0);
  const currentTimeRef = useRef(0);
  const durationRef = useRef(0);
  const [showPrompt, setShowPrompt] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.0004,
  });

  // Update target video timestamp + notify top navbar when scroll reaches the end
  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (p) => {
      const clamped = Math.max(0, Math.min(1, p));
      setShowPrompt(clamped < 0.05);

      if (durationRef.current > 0) {
        targetTimeRef.current = clamped * durationRef.current;
      }

      window.dispatchEvent(
        new CustomEvent("wf-varmala-progress", { detail: { progress: clamped } })
      );
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  // Continuous 60fps lerped forward & backward scrubbing loop
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        durationRef.current = video.duration;
        const p = Math.max(0, Math.min(1, smoothProgress.get()));
        targetTimeRef.current = p * video.duration;
        currentTimeRef.current = targetTimeRef.current;
        video.currentTime = currentTimeRef.current;
      }
    };

    if (video.readyState >= 1) {
      handleLoadedMetadata();
    } else {
      video.addEventListener("loadedmetadata", handleLoadedMetadata);
    }

    let rafId = 0;
    const tick = () => {
      if (durationRef.current > 0) {
        const diff = targetTimeRef.current - currentTimeRef.current;
        currentTimeRef.current += diff * 0.2;

        if (!video.seeking && Math.abs(video.currentTime - currentTimeRef.current) > 0.012) {
          video.currentTime = Math.max(0, Math.min(durationRef.current, currentTimeRef.current));
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, [smoothProgress]);

  return (
    <section
      ref={containerRef}
      aria-label="Wedding Flora Varmala Scroll Experience"
      className="relative h-[380vh] w-full bg-[#000000]"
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
