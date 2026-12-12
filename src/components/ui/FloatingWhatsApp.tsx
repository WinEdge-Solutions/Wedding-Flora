"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCms } from "@/components/cms/CmsProvider";

interface OverlayRect {
  active: boolean;
  left: number;
  top: number;
  size: number;
}

// Exact bottom-right sparkle centers per source video variant
const DESKTOP_SOURCE = { w: 1920, h: 1080, sx: 1740, sy: 900 };
const MOBILE_SOURCE = { w: 1080, h: 1920, sx: 900, sy: 1738 };

export const FloatingWhatsApp: React.FC = () => {
  const cms = useCms();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [spot, setSpot] = useState<OverlayRect>({
    active: false,
    left: 0,
    top: 0,
    size: 64,
  });

  useEffect(() => {
    if (!isHome) return;

    const computePosition = () => {
      // Match the exact dimensions of #varmala-scroll-canvas (handles 100lvh + mobile uncropped fit cleanly)
      const canvasEl = document.getElementById("varmala-scroll-canvas");
      const rect = canvasEl?.getBoundingClientRect();
      const cw = rect?.width || document.documentElement.clientWidth || window.innerWidth;
      const ch = rect?.height || window.innerHeight;
      const isMobile = cw < 768;
      const src = isMobile ? MOBILE_SOURCE : DESKTOP_SOURCE;

      // Mobile uses contain fit (Math.min) with 0.36 vertical anchor so groom, bride & wordmark remain uncropped
      const scale = isMobile ? Math.min(cw / src.w, ch / src.h) : Math.max(cw / src.w, ch / src.h);
      const dx = (cw - src.w * scale) * 0.5;
      const dy = (ch - src.h * scale) * (isMobile ? 0.36 : 0.5);

      const cx = dx + src.sx * scale;
      const cy = dy + src.sy * scale;
      const size = isMobile
        ? Math.max(44, Math.min(64, Math.round(92 * scale)))
        : Math.max(60, Math.min(96, Math.round(94 * scale)));

      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = window.innerHeight;
      const clampedCy = Math.min(vh - size * 0.65, cy);

      const visibleInViewport =
        cx > size * 0.4 &&
        cx < vw - size * 0.2 &&
        clampedCy > size * 0.4 &&
        clampedCy < vh - size * 0.2;

      if (visibleInViewport) {
        setSpot({
          active: true,
          left: Math.round(cx - size * 0.5),
          top: Math.round(clampedCy - size * 0.5),
          size,
        });
      } else {
        setSpot((prev) => (prev.active ? { ...prev, active: false } : prev));
      }
    };

    const rafId = requestAnimationFrame(computePosition);
    window.addEventListener("resize", computePosition);
    window.visualViewport?.addEventListener("resize", computePosition);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", computePosition);
      window.visualViewport?.removeEventListener("resize", computePosition);
    };
  }, [isHome]);

  const pinOverSparkle = isHome && spot.active;

  return (
    <aside
      aria-label="WhatsApp Concierge"
      style={
        pinOverSparkle
          ? {
              left: `${spot.left}px`,
              top: `${spot.top}px`,
              width: `${spot.size}px`,
              height: `${spot.size}px`,
            }
          : undefined
      }
      className={`fixed z-50 pointer-events-auto ${
        pinOverSparkle ? "" : "bottom-5 right-5 sm:bottom-6 sm:right-6 w-14 h-14 sm:w-16 sm:h-16"
      }`}
    >
      <a
        href={cms.site.contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${cms.site.name} on WhatsApp`}
        className="group relative flex items-center justify-center w-full h-full rounded-full shadow-[0_6px_24px_rgba(37,211,102,0.45)] hover:shadow-[0_8px_32px_rgba(37,211,102,0.65)] hover:scale-110 active:scale-95 transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      >
        <Image
          src="/images/whatsapp.webp"
          alt="WhatsApp Concierge"
          width={96}
          height={96}
          className="w-full h-full object-contain select-none"
          priority
        />
      </a>
    </aside>
  );
};
