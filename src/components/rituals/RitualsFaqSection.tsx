"use client";

import React, { useState } from "react";
import { useCms } from "@/components/cms/CmsProvider";
import type { PageSectionConfig } from "@/lib/cms/types";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const RitualsFaqSection: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const cms = useCms();
  const ritualsFaqs = cms.collections.ritualFaqs;
  const c = section?.content;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="text-center space-y-1.5">
        <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#736755]">
          {c?.eyebrow || "Helpful Answers"}
        </p>
        <h2 className="font-editorial font-bold text-2xl sm:text-3xl text-[#000000]">
          {c?.title || "Common Wedding Planning Questions"}
        </h2>
        <p className="font-body-lato font-normal text-xs sm:text-sm text-[#262626]">
          {c?.subtitle ||
            "Quick, honest notes on timings, Vedic rituals, palace rules, and when to begin planning."}
        </p>
      </div>

      <div className="space-y-2.5">
        {ritualsFaqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="rounded-[14px] bg-[#FFFFFF] border border-[#E5E5E5] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between px-4 py-3.5 text-left text-[15px] sm:text-[17px] font-editorial font-bold text-[#000000] hover:text-[#FF3333] transition-colors gap-3"
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#FF3333] shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-3.5 text-xs sm:text-[13.5px] text-[#262626] font-body-lato font-normal leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
