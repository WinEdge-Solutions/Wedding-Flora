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
      <div className="text-center space-y-2">
        <p className="font-serif text-[11px] uppercase tracking-[2px] text-[#8B8171]">
          {c?.eyebrow || "Guidance & Timelines"}
        </p>
        <h2 className="font-display text-2xl sm:text-[34px] font-light uppercase tracking-[3px] text-[#000000]">
          {c?.title || "Frequently Asked Questions"}
        </h2>
        <p className="text-xs sm:text-sm text-[#838383]">
          {c?.subtitle || "Notes on our planning approach, ceremony curation, and destination timelines."}
        </p>
      </div>

      <div className="space-y-3">
        {ritualsFaqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="rounded-[16px] bg-[#F2F2F2] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-serif font-normal text-[#000000] hover:text-[#FF3333] transition-colors gap-4"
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
                    <div className="px-5 pb-5 text-xs sm:text-sm text-[#838383] font-sans leading-relaxed">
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
