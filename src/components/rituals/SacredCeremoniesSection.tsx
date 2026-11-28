"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";
import { ArrowRight } from "lucide-react";

export const SacredCeremoniesSection: React.FC<{ section?: PageSectionConfig }> = ({
  section,
}) => {
  const cms = useCms();
  const sacredRitualsList = cms.collections.sacredRituals;
  const c = section?.content;
  const cols =
    section?.columns ?? (section?.layout === "grid-2" ? 2 : section?.layout === "grid-3" ? 3 : 4);
  const gridColsClass =
    cols === 2
      ? "grid-cols-1 md:grid-cols-2"
      : cols === 3
        ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4";

  return (
    <div className="space-y-12 sm:space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#8B8171] font-medium">
          {c?.eyebrow || "Cultural & Vedic Curation"}
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light uppercase tracking-[3px] text-[#000000] leading-tight">
          {c?.title || "Sacred Ceremonies We Curate"}
        </h2>
        <p className="font-sans text-sm sm:text-base text-[#838383] leading-[1.75]">
          {c?.subtitle ||
            "Each ceremony holds generations of sentiment. We stage and orchestrate every gathering with authenticity, poise, and spatial harmony."}
        </p>
      </div>

      <div className={`grid ${gridColsClass} gap-6 sm:gap-8`}>
        {sacredRitualsList.map((ritual, idx) => (
          <div
            key={ritual.id}
            className="group flex flex-col justify-between space-y-5 rounded-[20px] bg-[#F2F2F2] p-5 transition-colors hover:bg-[#EAEAEA]"
          >
            <div className="space-y-4">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#000000]">
                <Image
                  src={ritual.image}
                  alt={`${ritual.title} - Indian Wedding Ceremony`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#FF3333] font-medium">
                  <span>Ceremony 0{idx + 1}</span>
                  <span className="font-script text-sm normal-case tracking-normal text-[#8B8171]">
                    {ritual.hindiTitle}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-light uppercase tracking-[1px] text-[#000000] group-hover:text-[#FF3333] transition-colors leading-snug">
                  {ritual.title}
                </h3>

                <p className="text-xs font-serif italic text-[#8B8171]">
                  &ldquo;{ritual.significance}&rdquo;
                </p>

                <p className="text-xs sm:text-sm text-[#838383] line-clamp-3 leading-relaxed">
                  {ritual.description}
                </p>

                <div className="space-y-1 pt-2 border-t border-[#E0E0E0] text-xs text-[#838383]">
                  <p className="line-clamp-1">
                    <span className="text-[#000000] font-medium">Mood:</span> {ritual.decorVibe}
                  </p>
                  <p>
                    <span className="text-[#000000] font-medium">Duration:</span> {ritual.duration}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <Link
                href={`/contact?package=custom-bespoke&ritual=${ritual.id}`}
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-medium text-[#000000] hover:text-[#FF3333] transition-colors"
              >
                <span>Curate This Gathering</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
