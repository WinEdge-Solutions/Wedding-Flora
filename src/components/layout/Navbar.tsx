"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import type { NavItem } from "@/lib/site";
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

function SidebarIcon({ href, active }: { href: string; active: boolean }) {
  const cls = `w-4 h-4 shrink-0 transition-colors ${active ? "text-[#FF3333]" : "text-current"}`;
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
  if (
    item.children?.some(
      (c) =>
        pathname === c.href ||
        pathname.startsWith(`${c.href}/`) ||
        (c.href.includes("?") && pathname === c.href.split("?")[0])
    )
  ) {
    return true;
  }
  if (
    item.groups?.some((g) =>
      g.items.some((c) => pathname === c.href || pathname.startsWith(`${c.href}/`))
    )
  ) {
    return true;
  }
  return false;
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
          className="w-full h-[40px] pl-11 pr-11 rounded-full bg-[#E1E1E1] border border-[#CCCCCC] text-[14px] font-medium text-[#2E2E2E] placeholder-[#2E2E2E]/65 focus:outline-none focus:border-[#000000] transition-colors"
        />
        <button
          type="submit"
          aria-label="Submit search"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#2E2E2E]/60 hover:text-[#000000] transition-colors"
        >
          <ArrowRight size={15} />
        </button>
      </form>

      <div className="flex items-center gap-2.5 shrink-0">
        <Link
          href="/working-process#faqs"
          className="inline-flex items-center justify-center h-[40px] px-5 rounded-full bg-[#000000] text-[#FAFAFA] hover:bg-[#222222] text-[14px] tracking-[0.5px] transition-colors"
        >
          FAQs
        </Link>

        {cms.site.navbar.showEnquireCta && (
          <Link
            href={cms.site.navbar.enquireHref || "/contact"}
            className="wf-roll-btn h-[40px] px-6 rounded-full bg-[#FF3333] text-[#FAFAFA] text-[14px] tracking-[0.5px] hover:bg-[#e62929] transition-colors"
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

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSubKey, setOpenSubKey] = useState<string | null>(null);
  const pathname = usePathname();
  const cms = useCms();

  const navItems = cms.site.navbar.items.filter((item) => item.visible !== false);
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  return (
    <>
      {/* ── DESKTOP FIXED LEFT VERTICAL BLACK SIDEBAR (.sc-navbar) ── */}
      <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:w-[196px] xl:w-[204px] shrink-0 bg-[#000000] text-[#FFFFFF] sticky top-0 h-screen py-5 pl-3.5 z-40 select-none">
        {/* Top Circular Logo Badge */}
        <div className="pr-3.5 flex flex-col items-center">
          <Link
            href="/"
            aria-label={`${cms.site.name} Home`}
            className="w-[106px] h-[106px] rounded-full bg-[#000000] border border-white/10 flex flex-col items-center justify-center p-2 hover:border-[#F8E5C1]/50 transition-colors"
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

        {/* Navigation Links List with #FAFAFA Folder-Tab Active State */}
        <nav
          aria-label="Primary Navigation"
          className="flex-1 overflow-y-auto no-scrollbar py-4 space-y-1"
        >
          {navItems.map((item) => {
            const active = isRouteActive(item, pathname);
            const hasSub =
              Boolean(item.children && item.children.length > 0) ||
              Boolean(item.groups && item.groups.length > 0);
            const isExpanded = openSubKey === item.label;

            return (
              <div key={item.label} className="relative">
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    className={`flex-1 h-[40px] px-3.5 flex items-center gap-2.5 text-[12px] tracking-[0.5px] transition-all duration-200 ${
                      active
                        ? "bg-[#FAFAFA] text-[#000000] font-medium rounded-l-[10px]"
                        : "text-[#FFFFFF] hover:text-[#F8E5C1] rounded-l-[10px] mr-3.5"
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
                      className={`p-1.5 mr-2 rounded transition-colors ${
                        active ? "text-[#000000]" : "text-white/50 hover:text-white"
                      }`}
                    >
                      <ChevronDown
                        size={12}
                        className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
                      />
                    </button>
                  )}
                </div>

                {hasSub && isExpanded && (
                  <div className="pl-9 pr-3 py-1.5 space-y-1">
                    {item.groups
                      ? item.groups.flatMap((g) => g.items).map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`block py-1 text-[11px] truncate transition-colors ${
                              pathname === sub.href
                                ? "text-[#FF3333] font-medium"
                                : "text-white/65 hover:text-white"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))
                      : item.children?.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className={`block py-1 text-[11px] truncate transition-colors ${
                              pathname === sub.href
                                ? "text-[#FF3333] font-medium"
                                : "text-white/65 hover:text-white"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom Dark Glowing Story CTA Card */}
        <div className="pr-3.5 pt-2">
          <div className="twf-sidebar-card rounded-[14px] p-4 text-center space-y-3">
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
                className="px-4 py-1.5 rounded-full bg-[#FF3333] text-[#FAFAFA] text-xs font-medium inline-flex items-center gap-1"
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
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="bg-[#000000] border-t border-white/10 max-h-[calc(100dvh-60px)] overflow-y-auto px-4 pt-3 pb-6"
            >
              <nav aria-label="Mobile Navigation" className="space-y-1">
                {navItems.map((item) => {
                  const active = isRouteActive(item, pathname);
                  const hasSub =
                    Boolean(item.children && item.children.length > 0) ||
                    Boolean(item.groups && item.groups.length > 0);
                  const expanded = openSubKey === item.label;

                  return (
                    <div key={item.label} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Link
                          href={item.href}
                          onClick={closeMobileMenu}
                          className={`flex-1 py-3 px-3 rounded-[10px] flex items-center gap-3 text-sm ${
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
                            className="p-3 text-white/70"
                            aria-label={`Toggle ${item.label} links`}
                          >
                            <ChevronDown
                              size={16}
                              className={`transition-transform ${expanded ? "rotate-180" : ""}`}
                            />
                          </button>
                        )}
                      </div>

                      {hasSub && expanded && (
                        <div className="pl-10 pb-2 space-y-1">
                          {(item.groups ? item.groups.flatMap((g) => g.items) : item.children || []).map(
                            (sub) => (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={closeMobileMenu}
                                className="block py-1.5 text-xs text-white/75 hover:text-[#FF3333]"
                              >
                                {sub.label}
                              </Link>
                            )
                          )}
                        </div>
                      )}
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
