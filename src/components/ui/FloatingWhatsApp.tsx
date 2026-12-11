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
      // Match canvas bounding box (documentElement.clientWidth excludes scrollbar)
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 768;
      const src = isMobile ? MOBILE_SOURCE : DESKTOP_SOURCE;

      const scale = Math.max(vw / src.w, vh / src.h);
      const dx = (vw - src.w * scale) * 0.5;
      const dy = (vh - src.h * scale) * 0.5;

      const cx = dx + src.sx * scale;
      const cy = dy + src.sy * scale;
      const size = isMobile
        ? Math.max(44, Math.min(72, Math.round(96 * scale)))
        : Math.max(60, Math.min(96, Math.round(94 * scale)));

      const visibleInViewport =
        cx > size * 0.4 &&
        cx < vw - size * 0.2 &&
        cy > size * 0.4 &&
        cy < vh - size * 0.2;

      if (visibleInViewport) {
        setSpot({
          active: true,
          left: Math.round(cx - size * 0.5),
          top: Math.round(cy - size * 0.5),
          size,
        });
      } else {
        setSpot((prev) => (prev.active ? { ...prev, active: false } : prev));
      }
    };

    const rafId = requestAnimationFrame(computePosition);
    window.addEventListener("resize", computePosition);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", computePosition);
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
