"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Divider } from "@/components/ui/Divider";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";
import { ArrowRight, Play } from "lucide-react";

export const ServicesOverview: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const cms = useCms();
  const limit = section?.itemLimit ?? 7;
  const servicesList = cms.collections.services.slice(0, limit);
  const c = section?.content;

  const isOddSeven = servicesList.length === 7;
  const gridColsClass =
    servicesList.length === 5
      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
      : servicesList.length === 3 || servicesList.length === 6
        ? "grid-cols-2 sm:grid-cols-3"
        : "grid-cols-2 lg:grid-cols-4";

  return (
    <Section variant="ivory" className="!pt-1 sm:!pt-2 !pb-8 sm:!pb-10">
      {/* Edge-to-Edge Scroll-Scrubbed Red Heart Thread */}
      <Divider variant="ornamental" />

      <Container>
        <div className="space-y-8 sm:space-y-10 pt-2">
          {/* Top 2-Column Asymmetric Split (Intro Copy + Spinning Vinyl & Floral Sleeve) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-4"
            >
              <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#B8C9B3]">
                {c?.eyebrow || "Full-Service Indian Wedding Planning"}
              </p>
              <h2 className="font-editorial font-bold text-3xl sm:text-4xl leading-tight text-[#FFFFFF]">
                {c?.title ? (
                  c.title
                ) : (
                  <>
                    Everything Your Wedding Needs,{" "}
                    <span className="italic font-bold text-[#FF2E8A]">Calmly Planned.</span>
                  </>
                )}
              </h2>
              <p className="font-body-lato font-normal text-sm sm:text-[15px] text-[#DDE6DA] leading-relaxed max-w-md">
                {c?.subtitle ||
                  "From booking palaces in Udaipur and Jaipur to designing fresh floral mandaps, live Sangeet music, and 24/7 guest care—we handle every detail."}
              </p>
              <div className="pt-2">
                <Link
                  href={c?.primaryCtaHref || "/services"}
                  className="wf-roll-btn px-7 py-2.5 rounded-full bg-[#DDE6DA] text-[#12302A] hover:bg-[#FF2E8A] hover:text-[#FFFFFF] font-engraved font-bold text-[11px] uppercase tracking-[0.15em] transition-colors"
                >
                  <span className="wf-roll-inner">
                    <span>
                      {c?.primaryCtaLabel || "See All 7 Services"} <ArrowRight size={14} />
                    </span>
                    <span>
                      {c?.primaryCtaLabel || "See All 7 Services"} <ArrowRight size={14} />
                    </span>
                  </span>
                </Link>
              </div>
            </motion.div>

            {/* Right: TWF Protruding Spinning Vinyl Record + Square Floral Album Sleeve */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-6 flex items-center justify-center lg:justify-end"
            >
              <Link href="/services" className="group relative flex items-center pl-14 sm:pl-20">
                {/* Spinning Black Grooved Vinyl Record peeking out left */}
                <div className="absolute left-0 sm:left-2 w-36 h-36 sm:w-52 sm:h-52 transition-transform duration-500 ease-out group-hover:-translate-x-5">
                  <div
                    className="w-full h-full rounded-full animate-[spin_10s_linear_infinite] shadow-2xl flex items-center justify-center border border-white/10"
                    style={{
                      background:
                        "repeating-radial-gradient(circle at center, #0d0d0d 0px, #0d0d0d 3px, #1e1e1e 4px, #101010 5px)",
                    }}
                  >
                    {/* Specular light reflection arc */}
                    <div
                      className="absolute inset-0 rounded-full pointer-events-none opacity-35"
                      style={{
                        background:
                          "conic-gradient(from 40deg, transparent 0deg, rgba(255,255,255,0.22) 28deg, transparent 64deg, transparent 200deg, rgba(255,255,255,0.16) 230deg, transparent 265deg)",
                      }}
                    />
                    {/* Hot Pink Center Record Label */}
                    <div className="relative w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-[#FF2E8A] border-[3px] border-[#0B1E1A] flex items-center justify-center shadow-inner">
                      <span className="text-[7px] sm:text-[8px] font-engraved font-bold uppercase tracking-[0.16em] text-white">
                        Flora
                      </span>
                      <span className="absolute w-2.5 h-2.5 rounded-full bg-[#12302A] border border-black" />
                    </div>
                  </div>
                </div>

                {/* Foreground Square Botanical Sleeve (un-watermarked mandap architecture) */}
                <div className="twf-gold-rim relative z-10 w-44 h-44 sm:w-60 sm:h-60 rounded-[16px] overflow-hidden bg-[#000000] shadow-[0_24px_48px_rgba(0,0,0,0.28)] flex items-center justify-center">
                  <Image
                    src="/images/services/pinterest-styling.jpg"
                    alt={`${cms.site.name} Floral Mandap Scenography`}
                    fill
                    sizes="260px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/35" />
                  <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#FAF6F0]/95 backdrop-blur-sm border border-[#E0D6C8] flex items-center justify-center p-3 shadow-lg">
                    <div className="relative w-20 h-12 sm:w-24 sm:h-14">
                      <Image
                        src="/images/logo-transparent.png"
                        alt={cms.site.name}
                        fill
                        unoptimized
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Balanced Artwork Cards Grid with Hover Play Reveal */}
          <div
            className={
              isOddSeven
                ? "flex flex-wrap justify-center gap-4 sm:gap-6 items-start"
                : `grid ${gridColsClass} gap-4 sm:gap-6 items-start`
            }
          >
            {servicesList.map((service, idx) => (
              <motion.div
                key={service.id}
                className={
                  isOddSeven
                    ? "w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
                    : undefined
                }
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <Link
                  href={`/services#${service.id}`}
                  className="group flex flex-col items-center text-center space-y-2.5"
                >
                  <div className="twf-gold-rim-light relative aspect-square w-full rounded-[16px] sm:rounded-[18px] overflow-hidden bg-[#F2F2F2]">
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center">
                      <span className="w-11 h-11 rounded-full bg-white/85 backdrop-blur-sm text-[#000000] flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-lg">
                        <Play size={16} className="fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1 px-1">
                    <h3 className="font-editorial font-bold text-[14px] sm:text-[15.5px] leading-snug text-[#FFFFFF] group-hover:text-[#FF2E8A] transition-colors line-clamp-2">
                      {service.title}
                    </h3>
                    <p className="font-body-lato font-normal text-[11.5px] sm:text-[12px] leading-relaxed text-[#B8C9B3] line-clamp-2">
                      {service.tagline}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};
