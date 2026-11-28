"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";

export function SiteChromeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return <div className="flex-1 min-h-screen relative z-10">{children}</div>;
  }

  return (
    <>
      <Navbar />
      <div className="flex-1 relative z-10">{children}</div>
      <FloatingWhatsApp />
      <Footer />
    </>
  );
}
