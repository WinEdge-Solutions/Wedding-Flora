"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";

let activeLenis: Lenis | null = null;
const lenisListeners = new Set<() => void>();

let homeNavbarRevealed = false;
const navRevealListeners = new Set<() => void>();

export function setHomeNavbarRevealed(revealed: boolean) {
  if (homeNavbarRevealed === revealed) return;
  homeNavbarRevealed = revealed;
  navRevealListeners.forEach((cb) => cb());
}

function subscribeNavReveal(cb: () => void) {
  navRevealListeners.add(cb);
  return () => {
    navRevealListeners.delete(cb);
  };
}

function getNavRevealSnapshot(): boolean {
  return homeNavbarRevealed;
}

function getNavRevealServerSnapshot(): boolean {
  return false;
}

export function useHomeNavbarRevealed(): boolean {
  return useSyncExternalStore(
    subscribeNavReveal,
    getNavRevealSnapshot,
    getNavRevealServerSnapshot
  );
}

function setActiveLenis(instance: Lenis | null) {
  activeLenis = instance;
  lenisListeners.forEach((cb) => cb());
}

function subscribeLenis(cb: () => void) {
  lenisListeners.add(cb);
  return () => {
    lenisListeners.delete(cb);
  };
}

function getLenisSnapshot(): Lenis | null {
  return activeLenis;
}

function getLenisServerSnapshot(): Lenis | null {
  return null;
}

export function useLenis(): Lenis | null {
  return useSyncExternalStore(subscribeLenis, getLenisSnapshot, getLenisServerSnapshot);
}

export function SiteChromeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  useEffect(() => {
    if (isAdminRoute) return;

    const blockMediaDownload = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "IMG" ||
          target.tagName === "VIDEO" ||
          target.tagName === "CANVAS" ||
          Boolean(target.closest("img, video, canvas")))
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", blockMediaDownload);
    document.addEventListener("dragstart", blockMediaDownload);
    return () => {
      document.removeEventListener("contextmenu", blockMediaDownload);
      document.removeEventListener("dragstart", blockMediaDownload);
    };
  }, [isAdminRoute]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>(".twf-gold-rim, .twf-gold-rim-light");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useEffect(() => {
    if (isAdminRoute) return;

    const lenis = new Lenis({
      lerp: 0.05,
      smoothWheel: true,
      wheelMultiplier: 0.7,
      touchMultiplier: 1.3,
    });

    setActiveLenis(lenis);

    // Sync Lenis directly to GSAP's unified 60/120fps ticker
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setActiveLenis(null);
    };
  }, [isAdminRoute]);

  useEffect(() => {
    if (isAdminRoute) return;
    if (pathname !== "/") {
      setHomeNavbarRevealed(true);
      return;
    }

    const onScrollReveal = () => {
      const threshold =
        window.innerWidth < 768 ? 80 : Math.max(120, window.innerHeight * 0.45);
      if (window.scrollY > threshold) {
        setHomeNavbarRevealed(true);
      }
    };

    window.addEventListener("scroll", onScrollReveal, { passive: true });
    return () => window.removeEventListener("scroll", onScrollReveal);
  }, [isAdminRoute, pathname]);

  if (isAdminRoute) {
    return <div className="flex-1 min-h-screen relative z-10 bg-[#FAFAFA] text-[#000000]">{children}</div>;
  }

  return (
    <div className="wf-public-site flex flex-col min-h-screen w-full bg-[#12302A] text-[#DDE6DA]">
      <Navbar />
      <div className="flex-1 min-w-0 flex flex-col bg-[#12302A] relative z-10">
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
      <FloatingWhatsApp />
    </div>
  );
}
