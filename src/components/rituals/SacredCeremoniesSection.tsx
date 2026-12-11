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
        <p className="font-engraved text-[11px] uppercase tracking-[0.26em] text-[#8B8171]">
          {c?.eyebrow || "Indian Wedding Ceremonies"}
        </p>
        <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#000000] leading-tight">
          {c?.title || "Sacred Ceremonies We Curate"}
        </h2>
        <p className="font-body-lato text-sm sm:text-base text-[#525252] leading-[1.8] font-light">
          {c?.subtitle ||
            "Every ritual carries family memories and warm emotion. We stage each ceremony with natural floral beauty, respectful timing, and zero stress."}
        </p>
      </div>

      <div className={`grid ${gridColsClass} gap-6 sm:gap-8`}>
        {sacredRitualsList.map((ritual, idx) => (
          <article
            key={ritual.id}
            className="twf-gold-rim-light group flex flex-col justify-between space-y-5 rounded-[20px] bg-[#FFFFFF] border border-[#EAEAEA] p-5 sm:p-6 shadow-[0_8px_24px_rgba(0,0,0,0.03)]"
          >
            <div className="space-y-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-[#F2F2F2]">
                <Image
                  src={ritual.image}
                  alt={`${ritual.title} — Indian Wedding Ceremony Decor`}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-engraved uppercase tracking-[0.18em] text-[#F8E5C1]">
                  0{idx + 1}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[10px]">
                  <span className="font-engraved uppercase tracking-[0.22em] text-[#FF3333]">
                    Ceremony 0{idx + 1}
                  </span>
                  <span className="font-script text-base text-[#8B8171]">
                    {ritual.hindiTitle}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl sm:text-[26px] font-normal text-[#000000] group-hover:text-[#FF3333] transition-colors leading-snug">
                  {ritual.title}
                </h3>

                <p className="font-editorial italic text-xs sm:text-sm text-[#8B8171]">
                  &ldquo;{ritual.significance}&rdquo;
                </p>

                <p className="font-body-lato text-xs sm:text-[13.5px] text-[#404040] leading-relaxed font-light">
                  {ritual.description}
                </p>

                <div className="space-y-1 pt-3 border-t border-[#EAEAEA] text-xs font-body-lato text-[#555555]">
                  <p>
                    <span className="font-engraved text-[10px] uppercase tracking-[0.14em] text-[#000000]">
                      Decor Feel:{" "}
                    </span>
                    {ritual.decorVibe}
                  </p>
                  <p>
                    <span className="font-engraved text-[10px] uppercase tracking-[0.14em] text-[#000000]">
                      Usual Timing:{" "}
                    </span>
                    {ritual.duration}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <Link
                href={`/contact?package=custom-bespoke&ritual=${ritual.id}`}
                className="font-engraved inline-flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.18em] font-medium text-[#000000] hover:text-[#FF3333] transition-colors"
              >
                <span>Plan This Ceremony</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
