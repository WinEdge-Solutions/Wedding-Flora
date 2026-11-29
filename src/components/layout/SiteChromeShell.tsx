"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Navbar, TopUtilityBar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";

export function SiteChromeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const showTopUtilityBar =
    pathname.startsWith("/services") || pathname.startsWith("/destinations");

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

  if (isAdminRoute) {
    return <div className="flex-1 min-h-screen relative z-10">{children}</div>;
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full bg-[#FAFAFA]">
      <Navbar />
      <div className="flex-1 min-w-0 flex flex-col bg-[#FAFAFA] relative z-10">
        {showTopUtilityBar && <TopUtilityBar />}
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
      <FloatingWhatsApp />
    </div>
  );
}
