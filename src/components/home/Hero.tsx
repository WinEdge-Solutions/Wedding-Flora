"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  setHomeNavbarRevealed,
  useHomeNavbarRevealed,
} from "@/components/layout/SiteChromeShell";
import type { PageSectionConfig } from "@/lib/cms/types";
import { VIDEO_URLS } from "@/lib/content/videos";

const INTRO_REVEAL_SECONDS = 10;
const INTRO_CROSSFADE_START = 12.1;
const INTRO_VIDEO_SRC = VIDEO_URLS.introExperiment;
const REEL_VIDEO_SRC = VIDEO_URLS.reelExperiment;

export const Hero: React.FC<{ section?: PageSectionConfig }> = () => {
  const introRef = useRef<HTMLVideoElement | null>(null);
  const reelRef = useRef<HTMLVideoElement | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const revealedRef = useRef(false);
  const handoffStartedRef = useRef(false);

  const [activeClip, setActiveClip] = useState<"intro" | "reel">("intro");
  const [isLogoPhase, setIsLogoPhase] = useState(false);
  const navbarRevealed = useHomeNavbarRevealed();

  const clearRevealTimer = useCallback(() => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  }, []);

  const revealNavbar = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    clearRevealTimer();
    setHomeNavbarRevealed(true);
  }, [clearRevealTimer]);

  const scheduleRevealFromPlayback = useCallback(() => {
    if (revealedRef.current) return;
    const current = introRef.current?.currentTime ?? 0;
    const remainingMs = Math.max(0, (INTRO_REVEAL_SECONDS - current) * 1000);
    clearRevealTimer();
    revealTimerRef.current = window.setTimeout(() => {
      revealNavbar();
    }, remainingMs);
  }, [clearRevealTimer, revealNavbar]);

  const startReelTransition = useCallback(() => {
    if (handoffStartedRef.current) return;
    handoffStartedRef.current = true;

    const reelEl = reelRef.current;
    if (reelEl) {
      reelEl.muted = true;
      reelEl.currentTime = 0;
      const playPromise = reelEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }
    setActiveClip("reel");
    setIsLogoPhase(false);
  }, []);

  const restartIntroLoop = useCallback(() => {
    handoffStartedRef.current = false;
    setActiveClip("intro");
    setIsLogoPhase(false);

    const introEl = introRef.current;
    if (introEl) {
      introEl.muted = true;
      introEl.currentTime = 0;
      const playPromise = introEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }
  }, []);

  useEffect(() => {
    revealedRef.current = false;
    handoffStartedRef.current = false;

    if (typeof window !== "undefined" && window.scrollY < 80) {
      setHomeNavbarRevealed(false);
    } else {
      revealedRef.current = true;
      setHomeNavbarRevealed(true);
    }

    const introEl = introRef.current;
    if (introEl) {
      introEl.muted = true;
      const playPromise = introEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          clearRevealTimer();
          revealTimerRef.current = window.setTimeout(() => {
            revealNavbar();
          }, INTRO_REVEAL_SECONDS * 1000);
        });
      }
    }

    return () => {
      clearRevealTimer();
    };
  }, [clearRevealTimer, revealNavbar]);

  const handleIntroTimeUpdate = () => {
    const introEl = introRef.current;
    if (!introEl) return;

    const t = introEl.currentTime;
    const inLogo = activeClip === "intro" && t >= 10.15 && t < INTRO_CROSSFADE_START;
    setIsLogoPhase((prev) => (prev === inLogo ? prev : inLogo));

    if (!revealedRef.current && t >= INTRO_REVEAL_SECONDS - 0.05) {
      revealNavbar();
    }

    if (t >= INTRO_CROSSFADE_START) {
      startReelTransition();
    }
  };

  const handleIntroEnded = () => {
    startReelTransition();
    const introEl = introRef.current;
    if (introEl) {
      introEl.pause();
    }
  };

  return (
    <section
      aria-label="Wedding Flora Showcase Video"
      className={`relative w-full aspect-video md:aspect-auto ${
        navbarRevealed
          ? "md:h-[calc(100dvh-75px)] lg:h-[calc(100dvh-112px)]"
          : "md:h-[100dvh]"
      } transition-[height] duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden bg-[#000000]`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-colors duration-300 ease-out ${
          isLogoPhase ? "bg-[#FBF7EB]" : "bg-[#000000]"
        }`}
      />
      <h1 className="sr-only">
        Wedding Flora — Luxury Destination Wedding Planners in India
      </h1>

      {/* Untouched Video 1: Sketch Intro -> Wedding Flora Logo */}
      <video
        ref={introRef}
        src={INTRO_VIDEO_SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        controlsList="nodownload noplaybackrate"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        onPlaying={scheduleRevealFromPlayback}
        onPause={clearRevealTimer}
        onWaiting={clearRevealTimer}
        onTimeUpdate={handleIntroTimeUpdate}
        onEnded={handleIntroEnded}
        aria-label="Wedding Flora introduction animation"
        className={`absolute inset-0 w-full h-full object-contain object-center transition-opacity duration-700 ease-out select-none ${
          activeClip === "intro" ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
        }`}
      />

      {/* Untouched Video 2: Preloaded Wedding Ceremony Highlight */}
      <video
        ref={reelRef}
        src={REEL_VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        controlsList="nodownload noplaybackrate"
        disablePictureInPicture
        onContextMenu={(e) => e.preventDefault()}
        onEnded={restartIntroLoop}
        aria-label="Wedding Flora celebration film"
        className={`absolute inset-0 w-full h-full object-contain object-center transition-opacity duration-700 ease-out select-none ${
          activeClip === "reel" ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
        }`}
      />
    </section>
  );
};
