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
    <div className="max-w-3xl mx-auto space-y-10">
      <div className="text-center space-y-2.5">
        <p className="text-[10.5px] font-medium uppercase tracking-[0.28em] text-[#6E5F46]">
          {c?.eyebrow || "Guidance & Timelines"}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#1C1C1E]">
          {c?.title || "Frequently Asked Questions"}
        </h2>
        <p className="text-sm text-[#686157] leading-[1.75]">
          {c?.subtitle ||
            "Notes on our planning approach, ceremony curation, and multi-day destination logistics."}
        </p>
      </div>

      <div className="divide-y divide-[#9B8B6E]/25 border-y border-[#9B8B6E]/25">
        {ritualsFaqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={index} className="overflow-hidden">
              <button
                type="button"
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between py-5 text-left text-base sm:text-lg font-serif font-normal text-[#1C1C1E] hover:text-[#6E5F46] transition-colors gap-4"
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#9B8B6E] shrink-0 transition-transform duration-300 ${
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
                    <div className="pb-5 text-xs sm:text-sm text-[#686157] font-sans leading-relaxed">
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
