"use client";

import React from "react";
import Image from "next/image";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";
import { Check } from "lucide-react";

export const PlanningProcessSection: React.FC<{ section?: PageSectionConfig }> = ({
  section,
}) => {
  const cms = useCms();
  const planningProcessSteps = cms.collections.processSteps;
  const c = section?.content;

  return (
    <div className="space-y-14 sm:space-y-20">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <p className="font-engraved text-[11px] uppercase tracking-[0.26em] text-[#8B8171]">
          {c?.eyebrow || "How We Work"}
        </p>
        <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#000000] leading-tight">
          {c?.title || "Seven Calm Steps to Wedding Day"}
        </h2>
        <p className="font-body-lato text-sm sm:text-base text-[#525252] font-light leading-[1.8]">
          {c?.subtitle ||
            "Great celebrations feel effortless when every milestone follows a clear plan. Here is how we take you from your first hello to a joyful, stress-free wedding week."}
        </p>
      </div>

      <div className="space-y-10 sm:space-y-14">
        {planningProcessSteps.map((step, index) => {
          const isEven = index % 2 === 1;

          return (
            <article
              key={step.stepNumber}
              className="twf-gold-rim-light grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-[20px] bg-[#FFFFFF] border border-[#EAEAEA] p-5 sm:p-8 lg:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
            >
              {/* Pinterest Portrait Image Frame */}
              <div className={`lg:col-span-5 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                <div className="relative aspect-[4/5] w-full rounded-[16px] overflow-hidden bg-[#F2F2F2] group">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 px-3.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-engraved uppercase tracking-[0.18em] text-[#F8E5C1]">
                    Step {step.stepNumber} / 0{planningProcessSteps.length}
                  </div>
                </div>
                <p className="font-editorial italic text-xs sm:text-[13px] text-[#8B8171] mt-3 pl-1">
                  {step.tagline}
                </p>
              </div>

              {/* Clean Plain-English Story & Deliverables */}
              <div className={`lg:col-span-7 space-y-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                <div className="space-y-1.5">
                  <span className="inline-block font-engraved text-[10.5px] uppercase tracking-[0.22em] text-[#FF3333]">
                    Stage {step.stepNumber} · {step.subtitle}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-4xl font-normal text-[#000000] leading-[1.15]">
                    {step.title}
                  </h3>
                </div>

                <p className="font-body-lato text-sm sm:text-[15px] text-[#404040] leading-[1.8] font-light">
                  {step.description}
                </p>

                <ul className="space-y-2 pt-3 border-t border-[#EAEAEA]">
                  {step.keyPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="font-body-lato flex items-start gap-2.5 text-xs sm:text-[13.5px] text-[#1A1A1A] leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-[#FF3333] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 px-4 py-3 rounded-[14px] bg-[#FAF6F0] border border-[#EAE2D6]">
                  <span className="font-engraved text-[9.5px] uppercase tracking-[0.2em] text-[#8B8171] block mb-0.5">
                    What You Receive
                  </span>
                  <span className="font-editorial italic text-base sm:text-lg text-[#000000]">
                    {step.deliverable}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
