"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/lib/site";
import { useCms } from "@/components/cms/CmsProvider";
import {
  Menu,
  X,
  ChevronDown,
  Camera,
  Video,
  Phone,
  MapPin,
  MessageCircle,
} from "lucide-react";

function getInitialScrolled(): boolean {
  if (typeof window !== "undefined") {
    return (window.scrollY || document.documentElement.scrollTop || 0) > 15;
  }
  return false;
}

function deriveOpenDropdown(pathname: string, navItems: NavItem[]): string | null {
  for (const item of navItems) {
    if (!item.children && !item.groups) continue;
    if (
      pathname.startsWith(item.href) ||
      item.children?.some(
        (c) =>
          pathname === c.href ||
          pathname.startsWith(`${c.href}/`) ||
          (c.href.includes("?") && pathname === c.href.split("?")[0])
      ) ||
      item.groups?.some((g) =>
        g.items.some((c) => pathname === c.href || pathname.startsWith(`${c.href}/`))
      )
    ) {
      return item.label;
    }
  }
  return null;
}

function NavLink({
  href,
  label,
  isActive,
  onClick,
  isMobile = false,
}: {
  href: string;
  label: string;
  isActive: boolean;
  onClick?: () => void;
  isMobile?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative uppercase transition-colors duration-200 group/nav whitespace-nowrap ${
        isMobile
          ? "w-full py-3 px-4 text-xs font-medium tracking-[0.18em] rounded-[2px] flex items-center justify-between " +
            (isActive
              ? "text-[#6E5F46] bg-[#9B8B6E]/10 font-semibold"
              : "text-[#1C1C1E] hover:text-[#6E5F46] hover:bg-[#9B8B6E]/10")
          : "inline-flex items-center justify-center h-7 leading-none tracking-[0.08em] xl:tracking-[0.12em] 2xl:tracking-[0.15em] text-[10.5px] xl:text-[11px] 2xl:text-xs font-medium " +
            (isActive ? "text-[#6E5F46]" : "text-[#2C2C2C] hover:text-[#6E5F46]")
      }`}
    >
      <span className="leading-none">{label}</span>
      {!isMobile && (
        <span
          className={`absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-px bg-[#9B8B6E] transition-all duration-300 pointer-events-none ${
            isActive ? "w-full opacity-100" : "w-0 opacity-0 group-hover/nav:w-full group-hover/nav:opacity-100"
          }`}
        />
      )}
    </Link>
  );
}

function NavItemDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const isParentActive =
    pathname === item.href ||
    pathname.startsWith(`${item.href}/`) ||
    (item.children &&
      item.children.some(
        (child) =>
          pathname === child.href ||
          pathname.startsWith(`${child.href}/`) ||
          (child.href.includes("?") && pathname === child.href.split("?")[0])
      )) ||
    (item.groups &&
      item.groups.some((g) =>
        g.items.some(
          (child) =>
            pathname === child.href ||
            pathname.startsWith(`${child.href}/`) ||
            (child.href.includes("?") && pathname === child.href.split("?")[0])
        )
      ));

  const open = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  }, []);

  const scheduleClose = useCallback(() => {
    timeoutRef.current = setTimeout(() => setIsOpen(false), 150);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsOpen((prev) => !prev);
    }
    if (e.key === "Escape") setIsOpen(false);
  }, []);

  const handleBlur = useCallback(
    (e: React.FocusEvent) => {
      if (!containerRef.current?.contains(e.relatedTarget as Node)) {
        scheduleClose();
      }
    },
    [scheduleClose]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative inline-flex items-center h-7"
      onMouseEnter={open}
      onMouseLeave={scheduleClose}
      onBlur={handleBlur}
    >
      <Link
        href={item.href}
        aria-haspopup="true"
        aria-expanded={isOpen}
        onFocus={open}
        onKeyDown={handleKeyDown}
        className={`relative uppercase tracking-[0.08em] xl:tracking-[0.12em] 2xl:tracking-[0.15em] text-[10.5px] xl:text-[11px] 2xl:text-xs font-medium transition-colors duration-200 inline-flex items-center justify-center gap-1 h-7 leading-none group/droptrig whitespace-nowrap ${
          isParentActive ? "text-[#6E5F46]" : "text-[#2C2C2C] hover:text-[#6E5F46]"
        }`}
      >
        <span className="leading-none">{item.label}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="inline-flex items-center justify-center w-2.5 h-2.5 shrink-0"
        >
          <ChevronDown size={10} className="text-[#9B8B6E]" />
        </motion.span>
        <span
          className={`absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-px bg-[#9B8B6E] transition-all duration-300 pointer-events-none ${
            isParentActive || isOpen
              ? "w-full opacity-100"
              : "w-0 opacity-0 group-hover/droptrig:w-full group-hover/droptrig:opacity-100"
          }`}
        />
      </Link>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className={`absolute z-50 pt-3.5 top-full left-1/2 -translate-x-1/2 ${
              item.groups ? "min-w-[390px]" : "min-w-[280px]"
            }`}
            style={{ maxWidth: "calc(100vw - 2rem)" }}
          >
            {item.groups ? (
              <div className="relative w-[400px] max-w-[calc(100vw-2rem)] p-4 rounded-[2px] bg-[#FAF7F2]/98 backdrop-blur-2xl border border-[#9B8B6E]/25 shadow-[0_14px_36px_rgba(28,28,30,0.08)] flex flex-col overflow-hidden">
                {item.groups.map((group) => (
                  <div key={group.title} className="flex flex-col">
                    <div className="pb-2.5 mb-2 border-b border-[#9B8B6E]/20 flex items-center justify-between px-1">
                      <span className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#6E5F46]">
                        {group.title}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-[#686157] font-sans">
                        {group.items.length} Venues
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-1 py-0.5">
                      {group.items.map((subItem) => {
                        const isSubActive =
                          pathname === subItem.href || pathname.startsWith(`${subItem.href}/`);
                        return (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            onClick={() => setIsOpen(false)}
                            className={`group/city px-2.5 py-2.5 rounded-[2px] transition-all duration-200 flex items-center justify-between text-left ${
                              isSubActive
                                ? "bg-[#9B8B6E]/10 text-[#1C1C1E] font-medium border-l border-[#9B8B6E]"
                                : "hover:bg-[#9B8B6E]/10 text-[#2C2C2C] hover:text-[#1C1C1E]"
                            }`}
                          >
                            <span className="font-serif text-[15px] tracking-wide">
                              {subItem.label}
                            </span>
                            <span className="text-[11px] text-[#9B8B6E] opacity-0 group-hover/city:opacity-100 transition-opacity">
                              →
                            </span>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="pt-2.5 mt-2 border-t border-[#9B8B6E]/20 px-1">
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="text-[10px] uppercase tracking-[0.2em] text-[#6E5F46] hover:text-[#1C1C1E] font-medium transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>Explore All Destinations</span>
                        <span>→</span>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className={`relative ${
                  item.label === "Services" ? "w-72 sm:w-80" : "w-72"
                } max-w-[calc(100vw-2rem)] p-3 rounded-[2px] bg-[#FAF7F2]/98 backdrop-blur-2xl border border-[#9B8B6E]/25 shadow-[0_14px_36px_rgba(28,28,30,0.08)] flex flex-col space-y-1 overflow-hidden`}
              >
                <div className="px-2 pt-1 pb-2 border-b border-[#9B8B6E]/20">
                  <span className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#6E5F46]">
                    {item.label === "Gallery"
                      ? "Visual Archives"
                      : item.label === "Services"
                        ? "Our Suites"
                        : "The Atelier"}
                  </span>
                </div>

                {item.children?.map((subItem) => {
                  const isSubActive =
                    pathname === subItem.href ||
                    pathname.startsWith(`${subItem.href}/`) ||
                    (subItem.href.includes("?") && pathname === subItem.href.split("?")[0]);
                  return (
                    <Link
                      key={subItem.href}
                      href={subItem.href}
                      onClick={() => setIsOpen(false)}
                      className={`group/sub flex items-center gap-2.5 px-3 py-2 rounded-[2px] transition-all duration-200 text-left ${
                        isSubActive
                          ? "bg-[#9B8B6E]/10 border-l border-[#9B8B6E]"
                          : "hover:bg-[#9B8B6E]/[0.06] border-l border-transparent hover:border-[#9B8B6E]/50"
                      }`}
                    >
                      {subItem.icon === "camera" && (
                        <div className="w-6 h-6 rounded-[2px] bg-[#EDE8DF] flex items-center justify-center shrink-0 text-[#6E5F46]">
                          <Camera size={12} />
                        </div>
                      )}
                      {subItem.icon === "video" && (
                        <div className="w-6 h-6 rounded-[2px] bg-[#EDE8DF] flex items-center justify-center shrink-0 text-[#6E5F46]">
                          <Video size={12} />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <span
                          className={`font-serif text-[15px] tracking-wide block ${
                            isSubActive ? "text-[#1C1C1E] font-medium" : "text-[#2C2C2C] group-hover/sub:text-[#1C1C1E]"
                          }`}
                        >
                          {subItem.label}
                        </span>
                        {subItem.description && item.label !== "Services" && (
                          <span className="text-[11px] leading-[1.4] text-[#686157] font-sans mt-0.5 line-clamp-2 block">
                            {subItem.description}
                          </span>
                        )}
                      </div>
                    </Link>
                  );
                })}

                <div className="pt-2 mt-1 border-t border-[#9B8B6E]/20 px-2">
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-[10px] uppercase tracking-[0.2em] text-[#6E5F46] hover:text-[#1C1C1E] font-medium transition-colors inline-flex items-center justify-between w-full py-1"
                  >
                    <span>
                      {item.label === "Gallery"
                        ? "Explore All Archives"
                        : item.label === "Services"
                          ? "Explore All Suites"
                          : "Discover Our Story"}
                    </span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(getInitialScrolled);
  const pathname = usePathname();
  const cms = useCms();

  const navItems = cms.site.navbar.items.filter((item) => item.visible !== false);
  const derivedDropdown = deriveOpenDropdown(pathname, navItems);
  const [mobileDropdownOverride, setMobileDropdownOverride] = useState<string | null | undefined>(
    undefined
  );

  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMobileDropdownOverride(undefined);
  }

  const openMobileDropdown =
    mobileDropdownOverride === undefined ? derivedDropdown : mobileDropdownOverride;

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY || document.documentElement.scrollTop || 0;
      setIsScrolled(scrollPos > 15);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Studio Info Strip */}
      <div
        className={`w-full transition-all duration-300 bg-[#FAF7F2]/90 backdrop-blur-md hidden md:block overflow-hidden ${
          isScrolled
            ? "max-h-0 opacity-0 py-0 border-b-0 border-transparent pointer-events-none"
            : "max-h-10 opacity-100 py-1.5 border-b border-[#9B8B6E]/15"
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-end text-[10px] tracking-[0.16em] uppercase text-[#686157]">
          <div className="flex items-center gap-4 xl:gap-6 font-sans">
            <a
              href={`tel:${cms.site.contact.phone.replace(/[^0-9+]/g, "")}`}
              className="hover:text-[#1C1C1E] transition-colors flex items-center gap-1.5"
            >
              <Phone size={10} className="text-[#9B8B6E]" />
              <span>{cms.site.contact.phone}</span>
            </a>
            <span className="text-[#9B8B6E]/30">|</span>
            <a
              href={cms.site.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1C1E] transition-colors flex items-center gap-1.5"
            >
              <MessageCircle size={10} className="text-[#9B8B6E]" />
              <span>WhatsApp Concierge</span>
            </a>
            <span className="text-[#9B8B6E]/30">|</span>
            <a
              href={cms.site.contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1C1E] transition-colors flex items-center gap-1.5"
            >
              <MapPin size={10} className="text-[#9B8B6E]" />
              <span>Adarsh Nagar, Jaipur</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 relative ${
          isScrolled
            ? "bg-[#F5F0E8]/96 backdrop-blur-xl border-b border-[#9B8B6E]/25 shadow-[0_4px_20px_rgba(28,28,30,0.05)]"
            : "bg-[#F5F0E8]/90 backdrop-blur-md border-b border-[#9B8B6E]/15"
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between gap-4 py-2 sm:py-2.5">
          {/* Leftmost Emblem Logo */}
          <Link
            href="/"
            className="relative flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9B8B6E] shrink-0 py-1"
            aria-label="Wedding Flora Home"
          >
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 xl:w-13 xl:h-13 shrink-0 transition-opacity duration-300 group-hover:opacity-80 flex items-center justify-center">
              <Image
                src={cms.site.logoEmblemUrl || "/images/logo-emblem.png"}
                alt={`${cms.site.name} Logo`}
                fill
                className="object-contain"
                priority
              />
            </div>

            <div
              className={`flex-col text-left ${
                cms.site.navbar.showBrandTextMobile ? "flex" : "hidden"
              } ${cms.site.navbar.showBrandTextDesktop ? "lg:flex" : "lg:hidden"}`}
            >
              <span className="font-serif text-lg sm:text-[22px] font-medium tracking-[0.03em] text-[#1C1C1E] leading-none">
                {cms.site.name}
              </span>
            </div>
          </Link>

          {/* Primary Navigation Sections */}
          <nav
            className="hidden lg:flex items-center justify-center gap-3 xl:gap-5 2xl:gap-6 flex-1 min-w-0"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) =>
              item.children || item.groups ? (
                <NavItemDropdown key={item.label} item={item} pathname={pathname} />
              ) : (
                <NavLink
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  isActive={pathname === item.href}
                />
              )
            )}
          </nav>

          {/* Right Actions: Enquire CTA & Mobile Menu Toggle */}
          <div className="flex items-center shrink-0">
            {cms.site.navbar.showEnquireCta && (
              <Link
                href={cms.site.navbar.enquireHref || "/contact"}
                className="hidden lg:inline-flex items-center justify-center px-5 py-2 text-[10.5px] font-sans font-medium uppercase tracking-[0.2em] rounded-[2px] transition-all duration-300 bg-[#1C1C1E] text-[#F5F0E8] hover:bg-[#2C2C2C] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
              >
                <span>{cms.site.navbar.enquireLabel || "Enquire"}</span>
              </Link>
            )}

            <div className="flex lg:hidden items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 text-[#1C1C1E] hover:text-[#6E5F46] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9B8B6E] rounded-[2px] min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav"
              >
                {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-b border-[#9B8B6E]/20 bg-[#FAF7F2]/98 backdrop-blur-xl"
          >
            <nav
              id="mobile-nav"
              role="navigation"
              aria-label="Mobile Navigation"
              className="flex flex-col space-y-1 text-left px-4 pt-3 pb-6"
            >
              {navItems.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const hasGroups = Boolean(item.groups && item.groups.length > 0);

                if (hasChildren || hasGroups) {
                  const isExpanded = openMobileDropdown === item.label;
                  return (
                    <div key={item.label} className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => setMobileDropdownOverride(isExpanded ? null : item.label)}
                        className={`w-full py-3 px-4 text-xs font-medium rounded-[2px] flex items-center justify-between uppercase tracking-[0.18em] transition-colors ${
                          pathname.startsWith(item.href)
                            ? "text-[#6E5F46] bg-[#9B8B6E]/10 font-semibold"
                            : "text-[#1C1C1E] hover:text-[#6E5F46] hover:bg-[#9B8B6E]/10"
                        }`}
                        aria-expanded={isExpanded}
                        aria-controls={`mobile-accordion-${item.label.replace(/\s+/g, "-")}`}
                      >
                        <span className="leading-none">{item.label}</span>
                        <ChevronDown
                          size={13}
                          className={`text-[#9B8B6E] transition-transform duration-300 shrink-0 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            id={`mobile-accordion-${item.label.replace(/\s+/g, "-")}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden flex flex-col space-y-1 py-1"
                          >
                            {hasGroups
                              ? item.groups?.map((group) => (
                                  <div
                                    key={group.title}
                                    className="flex flex-col space-y-1 pt-1 pb-1"
                                  >
                                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#6E5F46] font-medium px-6 py-1 text-left">
                                      {group.title}
                                    </span>
                                    <div className="grid grid-cols-2 gap-1 px-4">
                                      {group.items.map((subItem) => {
                                        const isSubActive = pathname === subItem.href;
                                        return (
                                          <Link
                                            key={subItem.href}
                                            href={subItem.href}
                                            onClick={closeMobileMenu}
                                            className={`py-2.5 px-3 rounded-[2px] text-xs uppercase tracking-[0.14em] flex items-center justify-between transition-colors ${
                                              isSubActive
                                                ? "text-[#1C1C1E] bg-[#9B8B6E]/15 font-semibold"
                                                : "text-[#2C2C2C] hover:text-[#1C1C1E] hover:bg-[#9B8B6E]/10"
                                            }`}
                                          >
                                            <span className="truncate">{subItem.label}</span>
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  </div>
                                ))
                              : (
                                  <>
                                    {item.children?.map((subItem) => {
                                      const isSubActive =
                                        pathname === subItem.href ||
                                        pathname.startsWith(`${subItem.href}/`) ||
                                        (subItem.href.includes("?") &&
                                          pathname === subItem.href.split("?")[0]);
                                      return (
                                        <Link
                                          key={subItem.href}
                                          href={subItem.href}
                                          onClick={closeMobileMenu}
                                          className={`py-2.5 px-6 rounded-[2px] text-xs uppercase tracking-[0.15em] flex items-center justify-between transition-colors ${
                                            isSubActive
                                              ? "text-[#1C1C1E] bg-[#9B8B6E]/15 font-semibold"
                                              : "text-[#2C2C2C] hover:text-[#1C1C1E] hover:bg-[#9B8B6E]/10"
                                          }`}
                                        >
                                          <div className="flex items-center gap-2">
                                            {subItem.icon === "camera" && (
                                              <Camera size={13} className="text-[#9B8B6E]" />
                                            )}
                                            {subItem.icon === "video" && (
                                              <Video size={13} className="text-[#9B8B6E]" />
                                            )}
                                            <span>{subItem.label}</span>
                                          </div>
                                        </Link>
                                      );
                                    })}
                                    {item.label !== "Gallery" && (
                                      <Link
                                        href={item.href}
                                        onClick={closeMobileMenu}
                                        className="py-2 px-6 text-[10px] uppercase tracking-widest text-[#6E5F46] hover:text-[#1C1C1E] font-medium flex items-center gap-1.5"
                                      >
                                        <span>View All {item.label}</span>
                                        <span>→</span>
                                      </Link>
                                    )}
                                  </>
                                )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    isActive={pathname === item.href}
                    onClick={closeMobileMenu}
                    isMobile
                  />
                );
              })}

              <div className="pt-3 grid grid-cols-2 gap-2 border-t border-[#9B8B6E]/20 mt-2">
                <a
                  href={`tel:${cms.site.contact.phone.replace(/[^0-9+]/g, "")}`}
                  className="py-3 px-3 rounded-[2px] bg-[#EDE8DF] text-xs font-medium text-[#1C1C1E] hover:bg-[#E6DDD0] flex items-center justify-center gap-1.5"
                >
                  <Phone size={12} className="text-[#6E5F46]" />
                  <span>Call Us</span>
                </a>
                <a
                  href={cms.site.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3 rounded-[2px] bg-[#EDE8DF] text-xs font-medium text-[#1C1C1E] hover:bg-[#E6DDD0] flex items-center justify-center gap-1.5"
                >
                  <MessageCircle size={12} className="text-[#6E5F46]" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  onClick={closeMobileMenu}
                  className="w-full py-3.5 px-4 rounded-[2px] text-xs font-sans font-medium uppercase tracking-[0.2em] flex items-center justify-center bg-[#1C1C1E] text-[#F5F0E8] hover:bg-[#2C2C2C] transition-colors"
                >
                  <span>Book Private Consultation</span>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
