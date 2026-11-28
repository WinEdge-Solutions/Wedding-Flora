"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "./Container";
import { Divider } from "@/components/ui/Divider";
import { useCms } from "@/components/cms/CmsProvider";
import { Mail, Phone, MapPin } from "lucide-react";

export const Footer: React.FC = () => {
  const cms = useCms();
  const currentYear = new Date().getFullYear();
  const visibleNavItems = cms.site.navbar.items.filter((i) => i.visible !== false);

  return (
    <footer className="atelier-gradient-charcoal text-[#F5F0E8] border-t border-[#9B8B6E]/20 pt-20 sm:pt-24 pb-12 mt-auto">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12">
          {/* Brand & Monogram Column */}
          <div className="md:col-span-5 flex flex-col space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5 group w-fit">
              <div className="relative w-11 h-11 shrink-0 transition-opacity duration-300 group-hover:opacity-80">
                <Image
                  src={cms.site.logoEmblemUrl || "/images/logo-emblem.png"}
                  alt={`${cms.site.name} Logo`}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl sm:text-3xl font-normal tracking-wide text-[#F5F0E8] block group-hover:text-[#B5A48B] transition-colors">
                  {cms.site.name}
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#B5A48B] font-medium">
                  {cms.site.footer.brandSubtitle}
                </span>
              </div>
            </Link>
            <p className="text-[#F5F0E8]/70 text-sm font-light max-w-sm leading-relaxed">
              {cms.site.footer.brandDescription}
            </p>
            {cms.site.footer.showSocialLinks && (
              <div className="flex items-center space-x-3 pt-1">
                <a
                  href={cms.site.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-[2px] border border-[#F5F0E8]/20 flex items-center justify-center text-[#F5F0E8]/80 hover:text-[#B5A48B] hover:border-[#B5A48B] transition-colors duration-200"
                  aria-label="Instagram"
                >
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href={`mailto:${cms.site.contact.email}`}
                  className="w-10 h-10 rounded-[2px] border border-[#F5F0E8]/20 flex items-center justify-center text-[#F5F0E8]/80 hover:text-[#B5A48B] hover:border-[#B5A48B] transition-colors duration-200"
                  aria-label="Email Us"
                >
                  <Mail size={16} />
                </a>
              </div>
            )}
          </div>

          {/* Quick Links Column */}
          {cms.site.footer.showQuickLinks && (
            <div className="md:col-span-3">
              <h4 className="text-[10.5px] uppercase tracking-[0.26em] text-[#B5A48B] font-medium mb-4">
                Index
              </h4>
              <ul className="space-y-2.5 text-sm font-light text-[#F5F0E8]/75">
                {visibleNavItems.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="hover:text-[#B5A48B] transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/contact" className="hover:text-[#B5A48B] transition-colors duration-200">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          )}

          {/* Contact Details Column */}
          <div className={cms.site.footer.showQuickLinks ? "md:col-span-4" : "md:col-span-7"}>
            <h4 className="text-[10.5px] uppercase tracking-[0.26em] text-[#B5A48B] font-medium mb-4">
              Atelier Concierge
            </h4>
            <div className="space-y-3.5 text-sm font-light text-[#F5F0E8]/75">
              <div className="flex items-start space-x-3">
                <MapPin size={15} className="text-[#B5A48B] mt-1 shrink-0" />
                <a
                  href={cms.site.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B5A48B] transition-colors"
                  title="Open office location in Google Maps"
                >
                  <span>{cms.site.contact.address}</span>
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={15} className="text-[#B5A48B] shrink-0" />
                <a
                  href={`tel:${cms.site.contact.phone.replace(/[^0-9+]/g, "")}`}
                  className="hover:text-[#B5A48B] transition-colors"
                >
                  {cms.site.contact.phone}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={15} className="text-[#B5A48B] shrink-0" />
                <a
                  href={`mailto:${cms.site.contact.email}`}
                  className="hover:text-[#B5A48B] transition-colors"
                >
                  {cms.site.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <Divider variant="gold" className="my-6 border-[#F5F0E8]/10" />

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#F5F0E8]/55 font-light pt-2 gap-4">
          <p>
            © {currentYear} {cms.site.footer.copyrightText}
          </p>
          <p className="tracking-[0.22em] uppercase text-[10px] text-[#B5A48B]/75">
            {cms.site.footer.citiesLabel}
          </p>
        </div>
      </Container>
    </footer>
  );
};
