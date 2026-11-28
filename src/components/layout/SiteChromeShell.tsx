"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Navbar, TopUtilityBar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";

export function SiteChromeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return <div className="flex-1 min-h-screen relative z-10">{children}</div>;
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full bg-[#FAFAFA]">
      <Navbar />
      <div className="flex-1 min-w-0 flex flex-col bg-[#FAFAFA] relative z-10">
        <TopUtilityBar />
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
      <FloatingWhatsApp />
    </div>
  );
}
