"use client";

import React from "react";
import Image from "next/image";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";

export const PlanningProcessSection: React.FC<{ section?: PageSectionConfig }> = ({
  section,
}) => {
  const cms = useCms();
  const planningProcessSteps = cms.collections.processSteps;
  const c = section?.content;

  return (
    <div className="space-y-16 sm:space-y-24">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <p className="font-sans text-[10.5px] uppercase tracking-[0.28em] text-[#6E5F46] font-medium">
          {c?.eyebrow || "Methodology"}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1C1C1E] leading-tight">
          {c?.title || "Seven Considered Stages"}
        </h2>
        <p className="font-sans text-sm sm:text-base text-[#686157] font-normal leading-[1.75]">
          {c?.subtitle ||
            "From initial private consultation to live celebration showtime, our structured process brings calm precision to multi-day gatherings."}
        </p>
      </div>

      <div className="space-y-16 sm:space-y-24">
        {planningProcessSteps.map((step, index) => {
          const isEven = index % 2 === 1;

          return (
            <div
              key={step.stepNumber}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center border-t border-[#9B8B6E]/20 pt-12 first:border-t-0 first:pt-0"
            >
              <div className={`lg:col-span-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                <div className="relative aspect-[4/3] rounded-[2px] overflow-hidden bg-[#EDE8DF] group">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#686157] mt-2.5">
                  {step.tagline}
                </p>
              </div>

              <div className={`lg:col-span-6 space-y-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                <div className="space-y-1.5">
                  <span className="text-[10.5px] font-sans uppercase tracking-[0.26em] text-[#6E5F46] font-medium block">
                    Stage 0{step.stepNumber} · {step.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#1C1C1E] leading-snug">
                    {step.title}
                  </h3>
                </div>

                <p className="font-sans text-sm sm:text-base text-[#686157] leading-relaxed">
                  {step.description}
                </p>

                <ul className="space-y-2 pt-1 border-t border-[#9B8B6E]/15">
                  {step.keyPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2C2C2C] leading-snug pt-2"
                    >
                      <span className="text-[#9B8B6E] shrink-0">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 text-xs">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#686157] block">
                    Deliverable
                  </span>
                  <span className="font-serif text-base text-[#1C1C1E] italic">
                    {step.deliverable}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
