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
        <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#8B8171] font-medium">
          {c?.eyebrow || "Methodology"}
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light uppercase tracking-[3px] text-[#000000] leading-tight">
          {c?.title || "Seven Considered Stages"}
        </h2>
        <p className="font-sans text-sm sm:text-base text-[#838383] font-normal leading-[1.75]">
          {c?.subtitle ||
            "From initial private consultation to live celebration showtime, our structured process brings calm precision to multi-day gatherings."}
        </p>
      </div>

      <div className="space-y-12 sm:space-y-16">
        {planningProcessSteps.map((step, index) => {
          const isEven = index % 2 === 1;

          return (
            <div
              key={step.stepNumber}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-[20px] bg-[#F2F2F2] p-6 sm:p-10"
            >
              <div className={`lg:col-span-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden bg-[#000000] group">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#838383] mt-3 pl-1">
                  {step.tagline}
                </p>
              </div>

              <div className={`lg:col-span-6 space-y-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-sans uppercase tracking-[0.22em] text-[#FF3333] font-medium">
                    Stage 0{step.stepNumber} · {step.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light uppercase tracking-[2px] text-[#000000] leading-snug">
                    {step.title}
                  </h3>
                </div>

                <p className="font-sans text-sm sm:text-base text-[#838383] leading-relaxed">
                  {step.description}
                </p>

                <ul className="space-y-2 pt-3 border-t border-[#E0E0E0]">
                  {step.keyPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#000000]/80 leading-snug pt-1"
                    >
                      <span className="text-[#FF3333] font-bold shrink-0">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 text-xs">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8B8171] block mb-1">
                    Deliverable
                  </span>
                  <span className="font-serif text-base text-[#000000] italic">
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
