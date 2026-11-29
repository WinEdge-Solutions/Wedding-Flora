"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import type { PageSectionConfig } from "@/lib/cms/types";
import { ArrowRight } from "lucide-react";

export const CtaBanner: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const c = section?.content;
  const eyebrow = c?.eyebrow || "Private Commissions • Limited Each Season";
  const title = c?.title || "We'd Love To Hear Your";
  const highlight = c?.titleHighlight || "Story";
  const subtitle =
    c?.subtitle ||
    "Tell us about your preferred season, family traditions, and dream venues to schedule a personal consultation.";
  const primaryLabel = c?.primaryCtaLabel || "Enquire Now";
  const primaryHref = c?.primaryCtaHref || "/contact";
  const secondaryLabel = c?.secondaryCtaLabel || "View Services";
  const secondaryHref = c?.secondaryCtaHref || "/services";

  return (
    <Section variant="ivory" className="py-6 sm:py-10">
      <Container>
        <div className="twf-gold-rim-light rounded-[20px] bg-[#F2F2F2] px-6 py-10 sm:p-14 text-center space-y-4">
          <p className="font-serif text-[11px] uppercase tracking-[2px] text-[#8B8171]">
            {eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-[34px] font-light uppercase tracking-[3px] text-[#000000]">
            {title} {highlight && <span className="text-[#FF3333]">{highlight}</span>}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#838383] max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href={primaryHref}
              className="wf-roll-btn px-7 py-2.5 rounded-full bg-[#FF3333] text-[#FAFAFA] text-sm tracking-[0.5px] hover:bg-[#e62929] transition-colors"
            >
              <span className="wf-roll-inner">
                <span>
                  {primaryLabel} <ArrowRight size={14} />
                </span>
                <span>
                  {primaryLabel} <ArrowRight size={14} />
                </span>
              </span>
            </Link>
            {secondaryLabel && (
              <Link
                href={secondaryHref}
                className="px-7 py-2.5 rounded-full border border-[#E0E0E0] text-[#000000] hover:border-[#000000] text-sm tracking-[0.5px] transition-colors"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
};
