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
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className="space-y-8 sm:space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#736755]">
          {c?.eyebrow || "Indian Wedding Ceremonies"}
        </p>
        <h2 className="font-editorial font-bold text-2xl sm:text-4xl text-[#000000] leading-tight">
          {c?.title || "Sacred Ceremonies We Curate"}
        </h2>
        <p className="font-body-lato font-normal text-[13.5px] sm:text-sm text-[#262626] leading-relaxed">
          {c?.subtitle ||
            "Every ritual carries family memories and warm emotion. We stage each ceremony with natural floral beauty, respectful timing, and zero stress."}
        </p>
      </div>

      <div className={`grid ${gridColsClass} gap-4 sm:gap-5`}>
        {sacredRitualsList.map((ritual, idx) => (
          <article
            key={ritual.id}
            className="twf-gold-rim-light group flex flex-col justify-between space-y-3 rounded-[16px] bg-[#FFFFFF] border border-[#E5E5E5] p-3.5 shadow-[0_4px_16px_rgba(0,0,0,0.03)]"
          >
            <div className="space-y-2.5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-[#F2F2F2]">
                <Image
                  src={ritual.image}
                  alt={`${ritual.title} — Indian Wedding Ceremony Decor`}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md text-[9.5px] font-engraved font-bold uppercase tracking-[0.16em] text-[#F8E5C1]">
                  0{idx + 1}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-engraved font-bold text-[9.5px] uppercase tracking-[0.18em] text-[#FF3333]">
                    Ceremony 0{idx + 1}
                  </span>
                  <span className="font-script text-[17px] text-[#6E6352] font-bold">
                    {ritual.hindiTitle}
                  </span>
                </div>

                <h3 className="font-editorial font-bold text-lg sm:text-[19px] text-[#000000] group-hover:text-[#FF3333] transition-colors leading-snug">
                  {ritual.title}
                </h3>

                <p className="font-editorial font-semibold italic text-[12px] text-[#6E6352] leading-snug">
                  &ldquo;{ritual.significance}&rdquo;
                </p>

                <p className="font-body-lato font-normal text-[12px] text-[#262626] leading-snug">
                  {ritual.description}
                </p>

                <div className="space-y-0.5 pt-2 border-t border-[#EAEAEA] text-[11px] font-body-lato text-[#262626]">
                  <p>
                    <span className="font-bold text-[#000000]">Decor: </span>
                    {ritual.decorVibe}
                  </p>
                  <p>
                    <span className="font-bold text-[#000000]">Timing: </span>
                    {ritual.duration}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <Link
                href={`/contact?package=custom-bespoke&ritual=${ritual.id}`}
                className="font-engraved font-bold inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.15em] text-[#000000] hover:text-[#FF3333] transition-colors"
              >
                <span>Plan This Ceremony</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
