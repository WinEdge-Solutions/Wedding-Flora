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

// Exact center of the bottom-right sparkle on the 1920x1080 source frame
const SOURCE_W = 1920;
const SOURCE_H = 1080;
const SPARKLE_X = 1740;
const SPARKLE_Y = 900;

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
      const scale = Math.max(vw / SOURCE_W, vh / SOURCE_H);
      const dx = (vw - SOURCE_W * scale) * 0.5;
      const dy = (vh - SOURCE_H * scale) * 0.5;

      const cx = dx + SPARKLE_X * scale;
      const cy = dy + SPARKLE_Y * scale;
      const size = Math.max(60, Math.min(96, Math.round(94 * scale)));

      const visibleInViewport =
        cx > size * 0.4 &&
        cx < vw - size * 0.25 &&
        cy > size * 0.4 &&
        cy < vh - size * 0.25;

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
