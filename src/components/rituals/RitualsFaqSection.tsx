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
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-2.5">
        <p className="font-engraved text-[11px] uppercase tracking-[0.24em] text-[#8B8171]">
          {c?.eyebrow || "Helpful Answers"}
        </p>
        <h2 className="font-editorial text-3xl sm:text-4xl font-normal text-[#000000]">
          {c?.title || "Common Wedding Planning Questions"}
        </h2>
        <p className="font-body-lato text-xs sm:text-sm text-[#525252] font-light">
          {c?.subtitle ||
            "Quick, honest notes on timings, Vedic rituals, palace rules, and when to begin planning."}
        </p>
      </div>

      <div className="space-y-3">
        {ritualsFaqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="rounded-[16px] bg-[#FFFFFF] border border-[#EAEAEA] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-5 text-left text-base sm:text-lg font-editorial font-normal text-[#000000] hover:text-[#FF3333] transition-colors gap-4"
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
                    <div className="px-5 pb-5 text-xs sm:text-[14px] text-[#525252] font-body-lato font-light leading-[1.75]">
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
