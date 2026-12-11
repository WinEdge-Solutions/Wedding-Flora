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
  const limit = section?.itemLimit ?? 5;
  const servicesList = cms.collections.services.slice(0, limit);
  const c = section?.content;

  return (
    <Section variant="ivory" className="pt-2 sm:pt-4">
      {/* Edge-to-Edge Scroll-Scrubbed Red Heart Thread */}
      <Divider variant="ornamental" />

      <Container>
        <div className="space-y-12 pt-4">
          {/* Top 2-Column Asymmetric Split (Intro Copy + Spinning Vinyl & Floral Sleeve) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6 space-y-4"
            >
              <p className="font-sans text-[11px] uppercase tracking-[2px] text-[#000000]">
                {c?.eyebrow || "Original Curations"}
              </p>
              <h2 className="font-display text-3xl sm:text-[36px] font-light uppercase tracking-[3px] sm:tracking-[4px] leading-[1.2] text-[#000000]">
                {c?.title ? (
                  c.title
                ) : (
                  <>
                    Creating Moments That
                    <br />
                    Makes You <span className="text-[#FF3333] font-normal">Feel.</span>
                  </>
                )}
              </h2>
              <p className="font-sans text-[13.5px] sm:text-[14px] text-[#838383] leading-[1.7] max-w-md">
                {c?.subtitle ||
                  "Wedding Flora orchestrates heritage venue procurement, botanical mandaps, acoustic production, and white-glove family hospitality across India."}
              </p>
              <div className="pt-2">
                <Link
                  href={c?.primaryCtaHref || "/services"}
                  className="wf-roll-btn px-7 py-2.5 rounded-full bg-[#000000] text-[#FAFAFA] hover:bg-[#FF3333] text-sm tracking-[0.5px] transition-colors"
                >
                  <span className="wf-roll-inner">
                    <span>
                      {c?.primaryCtaLabel || "Explore Suites"} <ArrowRight size={14} />
                    </span>
                    <span>
                      {c?.primaryCtaLabel || "Explore Suites"} <ArrowRight size={14} />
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
              <Link href="/services" className="group relative flex items-center pl-16 sm:pl-24">
                {/* Spinning Black Grooved Vinyl Record peeking out left */}
                <div className="absolute left-0 sm:left-2 w-44 h-44 sm:w-56 sm:h-56 transition-transform duration-500 ease-out group-hover:-translate-x-5">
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
                    {/* Red Center Record Label */}
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FF3333] border-[3px] border-black flex items-center justify-center shadow-inner">
                      <span className="text-[7px] sm:text-[8px] font-serif uppercase tracking-[1.5px] text-white font-semibold">
                        Flora
                      </span>
                      <span className="absolute w-2.5 h-2.5 rounded-full bg-[#FAFAFA] border border-black" />
                    </div>
                  </div>
                </div>

                {/* Foreground Square Botanical Sleeve */}
                <div className="twf-gold-rim relative z-10 w-52 h-52 sm:w-64 sm:h-64 rounded-[16px] overflow-hidden bg-[#000000] shadow-[0_24px_48px_rgba(0,0,0,0.28)] flex items-center justify-center">
                  <Image
                    src="/images/service-varmala-mandap.jpg"
                    alt={cms.site.name}
                    fill
                    sizes="260px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/45" />
                  <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-black/80 backdrop-blur-sm border border-white/25 flex flex-col items-center justify-center p-2 text-center shadow-lg">
                    <div className="relative w-10 h-10 mb-0.5">
                      <Image
                        src={cms.site.logoEmblemUrl || "/images/logo-transparent.png"}
                        alt={cms.site.name}
                        fill
                        className="object-contain brightness-0 invert"
                      />
                    </div>
                    <span className="font-script text-lg text-[#FAFAFA] leading-none">
                      {cms.site.name}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* 5-Column Square Rounded-18px Artwork Cards with Hover Play Reveal */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
            {servicesList.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <Link
                  href={`/services#${service.id}`}
                  className="group flex flex-col items-center text-center space-y-3"
                >
                  <div className="twf-gold-rim-light relative aspect-square w-full rounded-[18px] overflow-hidden bg-[#F2F2F2]">
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 50vw, 20vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center">
                      <span className="w-11 h-11 rounded-full bg-white/85 backdrop-blur-sm text-[#000000] flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-lg">
                        <Play size={16} className="fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1 px-1">
                    <h3 className="font-sans text-[12px] font-medium uppercase tracking-[1px] text-[#000000] group-hover:text-[#FF3333] transition-colors line-clamp-1">
                      {service.title}
                    </h3>
                    <p className="font-sans text-[10px] tracking-[1px] text-[#000000]/60 line-clamp-1">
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
