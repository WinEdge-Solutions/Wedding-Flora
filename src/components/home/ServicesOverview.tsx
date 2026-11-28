"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Divider } from "@/components/ui/Divider";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";
import { ArrowRight } from "lucide-react";

export const ServicesOverview: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const cms = useCms();
  const limit = section?.itemLimit ?? 5;
  const servicesList = cms.collections.services.slice(0, limit);
  const c = section?.content;

  return (
    <Section variant="ivory" className="pt-4 sm:pt-8">
      <Container>
        {/* Minimalist Red SVG Heart-Line Divider matching TWF Original Compositions */}
        <Divider variant="ornamental" />

        <div className="space-y-12 pt-4">
          {/* Top 2-Column Asymmetric Split (Intro Copy + Square Emblem Visual) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-serif text-[15px] uppercase tracking-[1px] text-[#000000]">
                {c?.eyebrow || "Wedding Flora Atelier"}
              </p>
              <h2 className="font-display text-3xl sm:text-[34px] font-light uppercase tracking-[3px] sm:tracking-[4px] leading-[1.2] text-[#000000]">
                {c?.title || "Designing Celebrations That Make You Feel."}
              </h2>
              <p className="font-sans text-[14px] text-[#838383] leading-[1.7] max-w-xl">
                {c?.subtitle ||
                  "Wedding Flora orchestrates heritage venue procurement, architectural floral scenography, artist hospitality, and white-glove family logistics across India."}
              </p>
              <div className="pt-2">
                <Link
                  href={c?.primaryCtaHref || "/services"}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#000000] text-[#FAFAFA] hover:bg-[#FF3333] text-sm tracking-[0.5px] transition-colors"
                >
                  <span>{c?.primaryCtaLabel || "Explore Suites"}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Right Signature Sleeve + Vinyl Crest Inspiration */}
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
              <div className="relative flex items-center">
                {/* Sliding dark disc motif behind artwork card */}
                <div className="hidden sm:flex w-44 h-44 rounded-full bg-[#000000] border border-white/15 -mr-20 items-center justify-center shadow-lg">
                  <div className="w-16 h-16 rounded-full bg-[#FF3333]/90 border-4 border-black flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-black" />
                  </div>
                </div>
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-[20px] overflow-hidden bg-[#000000] shadow-xl p-6 flex flex-col items-center justify-center text-center">
                  <div className="relative w-20 h-20 mb-3">
                    <Image
                      src={cms.site.logoEmblemUrl || "/images/logo-emblem.png"}
                      alt={cms.site.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="font-script text-3xl text-[#FF3333]">
                    {cms.site.name}
                  </span>
                  <span className="font-serif text-[10px] uppercase tracking-[2px] text-white/75 mt-1">
                    Curated Design House
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 5-Column Square Rounded-20px Artwork Cards (TWF Music Grid Orientation) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
            {servicesList.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group flex flex-col items-center text-center space-y-3"
              >
                <div className="relative aspect-square w-full rounded-[20px] overflow-hidden bg-[#F2F2F2]">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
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
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};
