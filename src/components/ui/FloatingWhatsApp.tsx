"use client";

import React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCms } from "@/components/cms/CmsProvider";
import { useHomeNavbarRevealed } from "@/components/layout/SiteChromeShell";

export const FloatingWhatsApp: React.FC = () => {
  const cms = useCms();
  const pathname = usePathname();
  const homeNavbarRevealed = useHomeNavbarRevealed();
  const isVisible = pathname !== "/" || homeNavbarRevealed;

  return (
    <aside
      aria-label="WhatsApp Concierge"
      aria-hidden={!isVisible}
      className={`fixed bottom-4 right-4 sm:bottom-5 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"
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
