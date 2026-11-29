"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import type { NavItem, NavSubItem } from "@/lib/site";
import { useCms } from "@/components/cms/CmsProvider";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  ArrowRight,
  Home,
  Info,
  Briefcase,
  MapPin,
  Compass,
  Film,
  Heart,
  BookOpen,
} from "lucide-react";

const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

function getSubItems(item: NavItem): NavSubItem[] {
  if (item.groups && item.groups.length > 0) {
    return item.groups.flatMap((g) => g.items);
  }
  return item.children ?? [];
}

function SidebarIcon({ href, active }: { href: string; active: boolean }) {
  const cls = `w-4 h-4 shrink-0 transition-colors duration-300 ${
    active ? "text-[#FF3333]" : "text-current"
  }`;
  switch (href) {
    case "/":
      return <Home className={cls} />;
    case "/about":
      return <Info className={cls} />;
    case "/services":
      return <Briefcase className={cls} />;
    case "/destinations":
      return <MapPin className={cls} />;
    case "/working-process":
      return <Compass className={cls} />;
    case "/gallery":
      return <Film className={cls} />;
    case "/celebrations":
      return <Heart className={cls} />;
    case "/blog":
      return <BookOpen className={cls} />;
    default:
      return <Compass className={cls} />;
  }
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
  const cms = useCms();
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      router.push("/gallery");
      return;
    }
    const destMatch = cms.collections.destinations.find((d) =>
      d.name.toLowerCase().includes(trimmed)
    );
    if (destMatch) {
      router.push(`/destinations/${destMatch.id}`);
      return;
    }
    router.push("/gallery");
  };

  return (
    <div className="hidden lg:flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 pt-3 pb-2 bg-[#FAFAFA]">
      <form onSubmit={handleSearch} className="relative flex-1 min-w-0">
        <Search className="w-4 h-4 text-[#838383] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a destination, film or celebration here"
          aria-label="Search celebrations or destinations"
          className="w-full h-[40px] pl-11 pr-11 rounded-full bg-[#E1E1E1] border border-[#CCCCCC] text-[14px] font-medium text-[#2E2E2E] placeholder-[#2E2E2E]/65 focus:outline-none focus:border-[#000000] transition-colors duration-200"
        />
        <button
          type="submit"
          aria-label="Submit search"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#2E2E2E]/60 hover:text-[#000000] transition-colors duration-200"
        >
          <ArrowRight size={15} />
        </button>
      </form>

      <div className="flex items-center gap-2.5 shrink-0">
        <Link
          href="/working-process#faqs"
          className="inline-flex items-center justify-center h-[40px] px-5 rounded-full bg-[#000000] text-[#FAFAFA] hover:bg-[#222222] text-[14px] tracking-[0.5px] transition-colors duration-200"
        >
          FAQs
        </Link>

        {cms.site.navbar.showEnquireCta && (
          <Link
            href={cms.site.navbar.enquireHref || "/contact"}
            className="wf-roll-btn h-[40px] px-6 rounded-full bg-[#FF3333] text-[#FAFAFA] text-[14px] tracking-[0.5px] hover:bg-[#e62929] transition-colors duration-200"
          >
            <span className="wf-roll-inner">
              <span>
                {cms.site.navbar.enquireLabel || "Enquire"} <ArrowRight size={14} />
              </span>
              <span>
                {cms.site.navbar.enquireLabel || "Enquire"} <ArrowRight size={14} />
              </span>
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}

interface FlyoutState {
  item: NavItem;
  top: number;
}

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSubKey, setOpenSubKey] = useState<string | null>(null);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [flyout, setFlyout] = useState<FlyoutState | null>(null);

  const asideRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const pathname = usePathname();
  const cms = useCms();

  const navItems = cms.site.navbar.items.filter((item) => item.visible !== false);
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleFlyoutClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setFlyout(null);
      setHoveredKey(null);
    }, 120);
  }, [clearCloseTimer]);

  const handleItemMouseEnter = (item: NavItem, rowEl: HTMLDivElement) => {
    clearCloseTimer();
    setHoveredKey(item.label);

    const subItems = getSubItems(item);
    if (subItems.length === 0 || !asideRef.current) {
      setFlyout(null);
      return;
    }

    const asideRect = asideRef.current.getBoundingClientRect();
    const rowRect = rowEl.getBoundingClientRect();
    const estimatedHeight = Math.min(380, subItems.length * 48 + 56);
    const maxTop = Math.max(12, window.innerHeight - estimatedHeight - 16);
    const clampedTop = Math.max(16, Math.min(rowRect.top - asideRect.top, maxTop));

    setFlyout({ item, top: clampedTop });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFlyout(null);
        setHoveredKey(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearCloseTimer();
    };
  }, [clearCloseTimer]);

  const flyoutSubItems = flyout ? getSubItems(flyout.item) : [];

  return (
    <>
      {/* ── DESKTOP FIXED LEFT VERTICAL BLACK SIDEBAR (.sc-navbar) ── */}
      <aside
        ref={asideRef}
        onMouseLeave={scheduleFlyoutClose}
        className="hidden lg:flex lg:flex-col lg:justify-between lg:w-[196px] xl:w-[204px] shrink-0 bg-[#000000] text-[#FFFFFF] sticky top-0 h-screen py-5 pl-3.5 z-40 select-none"
      >
        {/* Top Circular Logo Badge */}
        <div className="pr-3.5 flex flex-col items-center">
          <Link
            href="/"
            aria-label={`${cms.site.name} Home`}
            className="w-[106px] h-[106px] rounded-full bg-[#000000] border border-white/10 flex flex-col items-center justify-center p-2 hover:border-[#F8E5C1]/50 hover:scale-[1.03] transition-all duration-300 ease-out"
          >
            <div className="relative w-12 h-12">
              <Image
                src={cms.site.logoEmblemUrl || "/images/logo-emblem.png"}
                alt={`${cms.site.name} Logo`}
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="font-serif text-[11px] tracking-[0.08em] text-[#FAFAFA] mt-1 leading-none text-center">
              {cms.site.name}
            </span>
          </Link>
        </div>

        {/* Navigation Links with Spring Folder-Tab & Hover Ghost Pill */}
        <nav
          aria-label="Primary Navigation"
          className="flex-1 overflow-y-auto no-scrollbar py-4 space-y-1"
        >
          {navItems.map((item) => {
            const active = isRouteActive(item, pathname);
            const subItems = getSubItems(item);
            const hasSub = subItems.length > 0;
            const isExpanded = openSubKey === item.label;
            const isHovered = hoveredKey === item.label;

            return (
              <div
                key={item.label}
                onMouseEnter={(e) => handleItemMouseEnter(item, e.currentTarget)}
                className="relative"
              >
                <div className="relative flex items-center">
                  {/* Gliding Active Folder-Tab Pill */}
                  {active && (
                    <motion.span
                      layoutId="sidebar-active-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.85 }}
                      className="absolute inset-0 bg-[#FAFAFA] rounded-l-[10px] pointer-events-none"
                    />
                  )}

                  {/* Gliding Translucent Hover Pill for Inactive Items */}
                  {!active && isHovered && (
                    <motion.span
                      layoutId="sidebar-hover-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34, mass: 0.7 }}
                      className="absolute inset-y-0 left-0 right-3.5 bg-white/10 rounded-l-[10px] pointer-events-none"
                    />
                  )}

                  <Link
                    href={item.href}
                    onClick={() => setFlyout(null)}
                    className={`relative z-10 flex-1 h-[40px] px-3.5 flex items-center gap-2.5 text-[12px] tracking-[0.5px] transition-colors duration-200 ${
                      active
                        ? "text-[#000000] font-medium"
                        : "text-[#FFFFFF] hover:text-[#F8E5C1] mr-3.5"
                    }`}
                  >
                    <SidebarIcon href={item.href} active={active} />
                    <span className="truncate">{item.label}</span>
                  </Link>

                  {hasSub && (
                    <button
                      type="button"
                      onClick={() => setOpenSubKey(isExpanded ? null : item.label)}
                      aria-label={`Expand ${item.label}`}
                      aria-expanded={isExpanded}
                      className={`relative z-10 p-1.5 mr-2 rounded transition-colors duration-200 ${
                        active ? "text-[#000000]" : "text-white/50 hover:text-white"
                      }`}
                    >
                      <ChevronDown
                        size={12}
                        className={`transition-transform duration-300 ease-out ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {/* Smooth Inline Expand Accordion */}
                <AnimatePresence initial={false}>
                  {hasSub && isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE_LUXE }}
                      className="overflow-hidden"
                    >
                      <div className="pl-9 pr-3 py-1.5 space-y-1">
                        {subItems.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setFlyout(null)}
                            className={`block py-1 text-[11px] truncate transition-all duration-200 hover:translate-x-1 ${
                              pathname === sub.href
                                ? "text-[#FF3333] font-medium"
                                : "text-white/65 hover:text-[#F8E5C1]"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Bottom Dark Glowing Story CTA Card */}
        <div className="pr-3.5 pt-2">
          <div className="twf-sidebar-card rounded-[14px] p-4 text-center space-y-3 transition-transform duration-300 hover:scale-[1.01]">
            <h4 className="font-serif text-[17px] leading-[22px] tracking-[1px] font-normal text-[#F8E5C1]">
              We&apos;d love to hear your story!
            </h4>
            <Link
              href={cms.site.navbar.enquireHref || "/contact"}
              className="wf-roll-btn w-full h-[38px] rounded-full bg-[#FF3333] text-[#FAFAFA] text-[13.5px] font-normal hover:bg-[#e62929] transition-colors"
            >
              <span className="wf-roll-inner">
                <span>
                  Enquire <ArrowRight size={13} />
                </span>
                <span>
                  Enquire <ArrowRight size={13} />
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/* Smooth Floating Hover Dropdown Panel (Rendered outside nav scroll container to avoid clipping) */}
        <AnimatePresence>
          {flyout && flyoutSubItems.length > 0 && (
            <motion.div
              key={flyout.item.label}
              initial={{ opacity: 0, x: -10, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE_LUXE }}
              onMouseEnter={clearCloseTimer}
              onMouseLeave={scheduleFlyoutClose}
              style={{ top: flyout.top }}
              className="absolute left-full pl-2.5 z-50"
            >
              <div className="w-[264px] rounded-[16px] bg-[#0B0B0B]/95 backdrop-blur-xl border border-white/15 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.45)] space-y-2">
                <div className="flex items-center justify-between px-2 pb-1.5 border-b border-white/10">
                  <span className="font-serif text-[12px] uppercase tracking-[2px] text-[#F8E5C1]">
                    {flyout.item.label}
                  </span>
                  <Link
                    href={flyout.item.href}
                    onClick={() => setFlyout(null)}
                    className="text-[10px] uppercase tracking-[1px] text-white/55 hover:text-[#FF3333] transition-colors inline-flex items-center gap-1"
                  >
                    <span>View All</span>
                    <ArrowRight size={10} />
                  </Link>
                </div>

                <div className="max-h-[300px] overflow-y-auto no-scrollbar space-y-0.5">
                  {flyoutSubItems.map((sub) => {
                    const subActive = pathname === sub.href;
                    return (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setFlyout(null)}
                        className={`group flex flex-col px-2.5 py-2 rounded-[10px] transition-all duration-200 hover:translate-x-1 ${
                          subActive
                            ? "bg-white/12 text-[#FF3333]"
                            : "text-white/85 hover:bg-white/10 hover:text-[#F8E5C1]"
                        }`}
                      >
                        <span className="text-[12px] font-medium leading-snug flex items-center justify-between gap-2">
                          <span className="truncate">{sub.label}</span>
                          <ArrowRight
                            size={11}
                            className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0 text-[#FF3333]"
                          />
                        </span>
                        {sub.description && (
                          <span className="text-[10.5px] text-white/45 group-hover:text-white/65 line-clamp-1 mt-0.5 transition-colors duration-200">
                            {sub.description}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </aside>

      {/* ── MOBILE TOP BLACK BAR & FULL OVERLAY DRAWER (< lg) ── */}
      <header className="lg:hidden sticky top-0 z-50 w-full bg-[#000000] text-[#FFFFFF]">
        <div className="flex items-center justify-between px-4 py-2.5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Wedding Flora Home">
            <div className="relative w-9 h-9 shrink-0">
              <Image
                src={cms.site.logoEmblemUrl || "/images/logo-emblem.png"}
                alt={`${cms.site.name} Logo`}
                fill
                className="object-contain"
                priority
              />
            </div>
            {cms.site.navbar.showBrandTextMobile && (
              <span className="font-serif text-lg text-[#FAFAFA] tracking-wide">
                {cms.site.name}
              </span>
            )}
          </Link>

          <div className="flex items-center gap-2.5">
            {cms.site.navbar.showEnquireCta && (
              <Link
                href={cms.site.navbar.enquireHref || "/contact"}
                className="px-4 py-1.5 rounded-full bg-[#FF3333] text-[#FAFAFA] text-xs font-medium inline-flex items-center gap-1 transition-colors hover:bg-[#e62929]"
              >
                <span>{cms.site.navbar.enquireLabel || "Enquire"}</span>
                <ArrowRight size={12} />
              </Link>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 text-white hover:text-[#FF3333] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X size={22} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu size={22} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE_LUXE }}
              className="bg-[#000000] border-t border-white/10 max-h-[calc(100dvh-60px)] overflow-y-auto px-4 pt-3 pb-6"
            >
              <nav aria-label="Mobile Navigation" className="space-y-1">
                {navItems.map((item) => {
                  const active = isRouteActive(item, pathname);
                  const subItems = getSubItems(item);
                  const hasSub = subItems.length > 0;
                  const expanded = openSubKey === item.label;

                  return (
                    <div key={item.label} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={closeMobileMenu}
                          className={`flex-1 py-3 px-3 rounded-[10px] flex items-center gap-3 text-sm transition-colors duration-200 ${
                            active
                              ? "bg-[#FAFAFA] text-[#000000] font-medium"
                              : "text-white hover:text-[#F8E5C1]"
                          }`}
                        >
                          <SidebarIcon href={item.href} active={active} />
                          <span>{item.label}</span>
                        </Link>
                        {hasSub && (
                          <button
                            type="button"
                            onClick={() => setOpenSubKey(expanded ? null : item.label)}
                            className="p-3 text-white/70 hover:text-white transition-colors"
                            aria-label={`Toggle ${item.label} links`}
                            aria-expanded={expanded}
                          >
                            <ChevronDown
                              size={16}
                              className={`transition-transform duration-300 ease-out ${
                                expanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {hasSub && expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: EASE_LUXE }}
                            className="overflow-hidden"
                          >
                            <div className="pl-10 pb-2 space-y-1">
                              {subItems.map((sub) => (
                                <Link
                                  key={sub.href}
                                  href={sub.href}
                                  onClick={closeMobileMenu}
                                  className="block py-1.5 text-xs text-white/75 hover:text-[#FF3333] transition-colors"
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
