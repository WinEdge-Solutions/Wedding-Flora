"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCms } from "@/components/cms/CmsProvider";
import { VIDEO_URLS } from "@/lib/content/videos";
import { Container } from "@/components/layout/Container";
import { ArrowRight, Mail, Phone, MapPin, MessageCircle, Globe } from "lucide-react";

export const Footer: React.FC = () => {
  const cms = useCms();
  const footerRef = useRef<HTMLElement | null>(null);
  const [showVideo, setShowVideo] = useState(false);
  const currentYear = new Date().getFullYear();
  const youtubeUrl = cms.site.contact.youtube || "https://www.youtube.com/@weddingflora";
  const rawLogo = cms.site.logoFullUrl;
  const logoSrc =
    !rawLogo ||
    rawLogo === "/images/logo.png" ||
    rawLogo === "/images/logo-emblem.png" ||
    rawLogo === "/images/logo-original.jpg"
      ? "/images/logo-transparent.png"
      : rawLogo;

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowVideo(true);
        }
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} className="bg-[#12302A] pt-4 sm:pt-6 pb-20 sm:pb-7 mt-auto">
      <Container className="space-y-5">
        {/* ── TWF Rounded-20px Pre-Footer Cinema Montage & 3-Col Studio Overlay ── */}
        <div className="twf-gold-rim relative rounded-[20px] overflow-hidden bg-[#0B1E1A] border border-[#DDE6DA]/15 min-h-[380px] sm:min-h-[430px] flex flex-col justify-between p-6 sm:p-10 lg:p-12">
          {/* Background Montage Video (lazy-activated when scrolled near footer to protect mobile RAM) */}
          <Image
            src="/images/hero-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-55 pointer-events-none"
          />
          {showVideo && (
            <video
              autoPlay
              loop
              muted
              playsInline
              controlsList="nodownload noplaybackrate"
              disablePictureInPicture
              onContextMenu={(e) => e.preventDefault()}
              preload="metadata"
              poster="/images/hero-bg.jpg"
              className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none"
            >
              <source src={VIDEO_URLS.heroBg} type="video/mp4" />
            </video>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/90 pointer-events-none" />

          {/* Top Illuminated Brand Logo + Centered White Enquire Pill */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center pt-4 sm:pt-6 space-y-6">
            <Link
              href="/"
              aria-label={cms.site.name}
              className="group relative inline-flex items-center justify-center px-6 py-2"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 -inset-y-3 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,248,242,0.72)_0%,rgba(221,230,218,0.42)_45%,rgba(255,46,138,0.26)_74%,transparent_100%)] blur-2xl opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              />
              <Image
                src={logoSrc}
                alt={cms.site.name}
                width={312}
                height={160}
                unoptimized
                className="wf-logo-glow relative h-16 sm:h-20 md:h-24 w-auto object-contain transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </Link>

            <Link
              href={cms.site.navbar.enquireHref || "/contact"}
              className="wf-roll-btn px-8 py-3 rounded-full bg-[#DDE6DA] text-[#12302A] font-engraved font-bold text-[11.5px] uppercase tracking-[0.14em] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] transition-colors shadow-lg"
            >
              <span className="wf-roll-inner">
                <span>
                  Enquire Now <ArrowRight size={14} />
                </span>
                <span>
                  Enquire Now <ArrowRight size={14} />
                </span>
              </span>
            </Link>
          </div>

          {/* Bottom 3-Column Translucent Studio Contact Overlay */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 mt-8 border-t border-white/15 text-center md:text-left">
            <div className="space-y-1">
              <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.18em] text-[#DDE6DA] flex items-center justify-center md:justify-start gap-1.5">
                <Phone size={11} className="text-[#FF2E8A]" />
                <span>Phone</span>
              </span>
              <a
                href={`tel:${cms.site.contact.phone.replace(/[^0-9+]/g, "")}`}
                className="font-body-lato font-bold text-xs sm:text-sm text-[#FFFFFF] hover:text-[#FF2E8A] transition-colors block"
              >
                {cms.site.contact.phone}
              </a>
            </div>

            <div className="space-y-1 md:text-center">
              <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.18em] text-[#DDE6DA] flex items-center justify-center gap-1.5">
                <MapPin size={11} className="text-[#FF2E8A]" />
                <span>The Studio</span>
              </span>
              <a
                href={cms.site.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body-lato font-bold text-xs sm:text-sm text-[#FFFFFF] hover:text-[#FF2E8A] transition-colors block leading-relaxed"
              >
                {cms.site.contact.address}
              </a>
            </div>

            <div className="space-y-1 md:text-right">
              <span className="font-engraved font-bold text-[10px] uppercase tracking-[0.18em] text-[#DDE6DA] flex items-center justify-center md:justify-end gap-1.5">
                <Mail size={11} className="text-[#FF2E8A]" />
                <span>Email</span>
              </span>
              <a
                href={`mailto:${cms.site.contact.email}`}
                className="font-body-lato font-bold text-xs sm:text-sm text-[#FFFFFF] hover:text-[#FF2E8A] transition-colors block"
              >
                {cms.site.contact.email}
              </a>
            </div>
          </div>
        </div>

        {/* ── Bottom Copyright + Circular Social Row ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1 sm:pr-20">
          <p className="font-body-lato font-bold text-[12px] tracking-[0.4px] text-[#DDE6DA] text-center sm:text-left">
            © {currentYear} · {cms.site.name} |{" "}
            <span className="text-[#FF2E8A] font-bold">{cms.site.footer.citiesLabel}</span>
          </p>

          {cms.site.footer.showSocialLinks && (
            <div className="flex items-center gap-2.5">
              <a
                href={cms.site.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-[45px] h-[45px] rounded-full bg-[#DDE6DA]/12 hover:bg-[#FF2E8A] text-[#DDE6DA] hover:text-white flex items-center justify-center transition-colors duration-200"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-[45px] h-[45px] rounded-full bg-[#DDE6DA]/12 hover:bg-[#FF2E8A] text-[#DDE6DA] hover:text-white flex items-center justify-center transition-colors duration-200"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href={cms.site.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-[45px] h-[45px] rounded-full bg-[#DDE6DA]/12 hover:bg-[#FF2E8A] text-[#DDE6DA] hover:text-white flex items-center justify-center transition-colors duration-200"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href={`mailto:${cms.site.contact.email}`}
                aria-label="Email"
                className="w-[45px] h-[45px] rounded-full bg-[#DDE6DA]/12 hover:bg-[#FF2E8A] text-[#DDE6DA] hover:text-white flex items-center justify-center transition-colors duration-200"
              >
                <Mail size={16} />
              </a>
              <Link
                href="/destinations"
                aria-label="Destinations"
                className="w-[45px] h-[45px] rounded-full bg-[#DDE6DA]/12 hover:bg-[#FF2E8A] text-[#DDE6DA] hover:text-white flex items-center justify-center transition-colors duration-200"
              >
                <Globe size={16} />
              </Link>
            </div>
          )}
        </div>
      </Container>
    </footer>
  );
};
