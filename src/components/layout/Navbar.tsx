"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import type { NavItem, NavSubItem } from "@/lib/site";
import { useCms } from "@/components/cms/CmsProvider";
import { useHomeNavbarRevealed } from "@/components/layout/SiteChromeShell";
import { Menu, X, ChevronDown } from "lucide-react";

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

function getSubItems(item: NavItem): NavSubItem[] {
  if (item.groups && item.groups.length > 0) {
    return item.groups.flatMap((g) => g.items);
  }
  return item.children ?? [];
}

function isRouteActive(item: NavItem, pathname: string): boolean {
  if (item.href === "/") return pathname === "/";
  if (pathname === item.href || pathname.startsWith(`${item.href}/`)) return true;
  return getSubItems(item).some(
    (sub) =>
      pathname === sub.href ||
      pathname.startsWith(`${sub.href}/`) ||
      (sub.href.includes("?") && pathname === sub.href.split("?")[0])
  );
}

export function TopUtilityBar() {
  return null;
}

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [openMobileSub, setOpenMobileSub] = useState<string | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const pathname = usePathname();
  const cms = useCms();
  const isHome = pathname === "/";
  const homeNavbarRevealed = useHomeNavbarRevealed();
  const isNavbarVisible = !isHome || homeNavbarRevealed;
  const [allowOverflow, setAllowOverflow] = useState(false);

  useEffect(() => {
    if (!isHome || !isNavbarVisible) {
      const t = window.setTimeout(() => setAllowOverflow(false), 0);
      return () => window.clearTimeout(t);
    }
    const timer = window.setTimeout(() => setAllowOverflow(true), 1400);
    return () => window.clearTimeout(timer);
  }, [isHome, isNavbarVisible]);

  const navItems = cms.site.navbar.items.filter((item) => item.visible !== false);
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  const handleOpenDropdown = (href: string) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setHoveredKey(href);
  };

  const handleScheduleClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setHoveredKey(null);
    }, 150);
  };

  const rawLogo = cms.site.logoFullUrl;
  const logoSrc =
    !rawLogo ||
    rawLogo === "/images/logo.png" ||
    rawLogo === "/images/logo-emblem.png" ||
    rawLogo === "/images/logo-original.jpg"
      ? "/images/logo-transparent.png"
      : rawLogo;

  return (
    <header
      aria-hidden={!isNavbarVisible}
      className={`sticky top-0 z-50 ${
        isHome
          ? `grid transition-[grid-template-rows,opacity,transform,filter] duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isNavbarVisible
                ? "grid-rows-[1fr] opacity-100 translate-y-0 blur-0 pointer-events-auto"
                : "grid-rows-[0fr] opacity-0 -translate-y-4 blur-[6px] pointer-events-none"
            }`
          : "opacity-100 pointer-events-auto"
      }`}
    >
      <div
        className={`${
          isHome ? `${allowOverflow ? "overflow-visible" : "overflow-hidden"} min-h-0` : ""
        } bg-[#DDE6DA]/95 backdrop-blur-xl ${
          isHome && !isNavbarVisible
            ? "border-b-0"
            : "border-b border-[#BFCDBE] shadow-[0_8px_32px_rgba(0,0,0,0.16)]"
        }`}
      >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-2.5 pb-2 flex flex-col items-center">
        {/* Top Row: Centered Enhanced Transparent Brand Logo + Mobile Menu Trigger */}
        <div className="w-full relative flex items-center justify-center">
          <Link
            href="/"
            aria-label={`${cms.site.name} Home`}
            className="inline-flex items-center justify-center transition-opacity hover:opacity-85"
          >
            <Image
              src={logoSrc}
              alt={cms.site.name}
              width={312}
              height={160}
              priority
              unoptimized
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden absolute right-0 top-1/2 -translate-y-1/2 p-2 text-[#12302A] hover:text-[#FF2E8A] transition-colors"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Desktop Row 2: Centered Airy Horizontal Nav Links with Active Black Underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center justify-center gap-7 xl:gap-10 mt-2"
        >
          {navItems.map((item) => {
            const active = isRouteActive(item, pathname);
            const subItems = getSubItems(item);
            const hasSub = subItems.length > 0;
            const isHovered = hoveredKey === item.href;

            return (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => hasSub && handleOpenDropdown(item.href)}
                onMouseLeave={handleScheduleClose}
              >
                <Link
                  href={item.href}
                  className={`relative inline-flex items-center gap-1 pb-2 font-body-lato text-[13px] tracking-[0.04em] transition-colors duration-200 ${
                    active
                      ? "text-[#12302A] font-bold"
                      : "text-[#12302A]/85 hover:text-[#FF2E8A] font-bold"
                  }`}
                >
                  <span>{item.label}</span>
                  {hasSub && (
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-200 ${
                        isHovered ? "rotate-180 text-[#FF2E8A]" : "text-[#12302A]/60"
                      }`}
                    />
                  )}
                  {active && (
                    <motion.span
                      layoutId="top-nav-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF2E8A]"
                    />
                  )}
                </Link>

                {/* Smooth Floating Dropdown */}
                <AnimatePresence>
                  {hasSub && isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.18, ease: EASE_LUXE }}
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50"
                    >
                      <div className="min-w-[210px] rounded-[14px] bg-[#DDE6DA]/98 backdrop-blur-xl border border-[#BFCDBE] shadow-[0_14px_34px_rgba(0,0,0,0.18)] py-2 px-1.5">
                        {subItems.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={() => setHoveredKey(null)}
                              className={`block px-3.5 py-2 rounded-[10px] font-body-lato text-[12.5px] transition-colors ${
                                subActive
                                  ? "bg-[#12302A] text-[#DDE6DA] font-bold"
                                  : "text-[#12302A] font-semibold hover:bg-[#12302A]/10 hover:text-[#FF2E8A]"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {cms.site.navbar.showEnquireCta && (
            <Link
              href={cms.site.navbar.enquireHref || "/contact"}
              className={`relative pb-2 font-body-lato text-[13px] tracking-[0.04em] transition-colors ${
                pathname === (cms.site.navbar.enquireHref || "/contact")
                  ? "text-[#12302A] font-bold"
                  : "text-[#12302A]/85 hover:text-[#FF2E8A] font-bold"
              }`}
            >
              <span>{cms.site.navbar.enquireLabel || "Enquire"}</span>
              {pathname === (cms.site.navbar.enquireHref || "/contact") && (
                <motion.span
                  layoutId="top-nav-underline"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF2E8A]"
                />
              )}
            </Link>
          )}
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE_LUXE }}
            className="lg:hidden overflow-hidden bg-[#DDE6DA] border-t border-[#BFCDBE]"
          >
            <nav className="px-5 py-4 space-y-1 max-h-[75vh] overflow-y-auto">
              {navItems.map((item) => {
                const active = isRouteActive(item, pathname);
                const subItems = getSubItems(item);
                const hasSub = subItems.length > 0;
                const expanded = openMobileSub === item.href;

                return (
                  <div key={item.href} className="border-b border-[#12302A]/10 last:border-b-0 py-1">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={closeMobileMenu}
                        className={`py-2 font-body-lato text-sm font-bold tracking-[0.03em] ${
                          active ? "text-[#FF2E8A]" : "text-[#12302A]"
                        }`}
                      >
                        {item.label}
                      </Link>
                      {hasSub && (
                        <button
                          type="button"
                          onClick={() => setOpenMobileSub(expanded ? null : item.href)}
                          className="p-2 text-[#12302A]/70"
                          aria-label={`Toggle ${item.label} submenu`}
                        >
                          <ChevronDown
                            size={15}
                            className={`transition-transform ${expanded ? "rotate-180" : ""}`}
                          />
                        </button>
                      )}
                    </div>
                    {hasSub && expanded && (
                      <div className="pl-4 pb-2 space-y-1">
                        {subItems.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={closeMobileMenu}
                            className="block py-1.5 text-xs text-[#1B423A] hover:text-[#FF2E8A]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {cms.site.navbar.showEnquireCta && (
                <div className="pt-3">
                  <Link
                    href={cms.site.navbar.enquireHref || "/contact"}
                    onClick={closeMobileMenu}
                    className="block w-full text-center py-2.5 rounded-full bg-[#12302A] text-[#DDE6DA] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] text-xs uppercase tracking-[1.5px] transition-colors"
                  >
                    {cms.site.navbar.enquireLabel || "Enquire"}
                  </Link>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </header>
  );
};
