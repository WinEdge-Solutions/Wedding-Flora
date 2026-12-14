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
    <div className="space-y-8 sm:space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#B8C9B3]">
          {c?.eyebrow || "How We Work"}
        </p>
        <h2 className="font-editorial font-bold text-2xl sm:text-4xl text-[#FFFFFF] leading-tight">
          {c?.title || "Six Calm Steps to Wedding Day"}
        </h2>
        <p className="font-body-lato font-normal text-[13.5px] sm:text-sm text-[#DDE6DA] leading-relaxed">
          {c?.subtitle ||
            "Great celebrations feel effortless when every milestone follows a clear plan. Here is how we take you from your first hello to a joyful, stress-free wedding week."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        {planningProcessSteps.map((step, index) => {
          const isFinale =
            index === planningProcessSteps.length - 1 &&
            planningProcessSteps.length % 2 === 1;

          return (
            <article
              key={step.stepNumber}
              className={`twf-gold-rim-light flex flex-col sm:flex-row rounded-[18px] bg-[#DDE6DA] border border-[#BFCDBE] p-3.5 sm:p-4 gap-4 shadow-[0_8px_22px_rgba(0,0,0,0.12)] ${
                isFinale ? "lg:col-span-2 items-center" : ""
              }`}
            >
              {/* Compact Portrait Frame */}
              <div
                className={`shrink-0 ${
                  isFinale ? "sm:w-[240px] md:w-[270px]" : "sm:w-[165px] md:w-[185px]"
                }`}
              >
                <div className="relative aspect-[4/3] sm:aspect-[3/4] w-full rounded-[12px] overflow-hidden bg-[#12302A] group">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    unoptimized
                    sizes={isFinale ? "(max-width: 1024px) 100vw, 270px" : "(max-width: 1024px) 100vw, 185px"}
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#0B1E1A]/85 backdrop-blur-md text-[9.5px] font-engraved font-bold uppercase tracking-[0.16em] text-[#DDE6DA]">
                    Step {step.stepNumber} / 0{planningProcessSteps.length}
                  </div>
                </div>
                <p className="font-editorial font-semibold italic text-[11px] text-[#1B423A] mt-1.5 pl-0.5 leading-snug">
                  {step.tagline}
                </p>
              </div>

              {/* Bold Plain-English Copy & Compact Deliverables */}
              <div className="flex-1 flex flex-col justify-between space-y-2.5 min-w-0">
                <div className="space-y-1.5">
                  <div>
                    <span className="inline-block font-engraved font-bold text-[9.5px] uppercase tracking-[0.18em] text-[#FF2E8A]">
                      Stage {step.stepNumber} · {step.subtitle}
                    </span>
                    <h3 className="font-editorial font-bold text-xl sm:text-[22px] text-[#12302A] leading-tight">
                      {step.title}
                    </h3>
                  </div>

                  <p className="font-body-lato font-normal text-[12.5px] sm:text-[13px] text-[#183932] leading-snug">
                    {step.description}
                  </p>

                  <ul
                    className={`pt-2 border-t border-[#12302A]/15 ${
                      isFinale
                        ? "grid grid-cols-1 sm:grid-cols-3 gap-2"
                        : "space-y-1"
                    }`}
                  >
                    {step.keyPoints.map((point, idx) => (
                      <li
                        key={idx}
                        className="font-body-lato font-bold flex items-start gap-2 text-[11.5px] text-[#12302A] leading-snug"
                      >
                        <Check className="w-3.5 h-3.5 text-[#FF2E8A] stroke-[2.5] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-3 py-2 rounded-[10px] bg-[#FFFFFF]/75 border border-[#BFCDBE]">
                  <span className="font-engraved font-bold text-[9px] uppercase tracking-[0.18em] text-[#1B423A] mr-1.5">
                    You Receive:
                  </span>
                  <span className="font-editorial font-bold italic text-[13px] sm:text-sm text-[#12302A]">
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
