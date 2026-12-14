"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import type { PageSectionConfig } from "@/lib/cms/types";
import { ArrowRight } from "lucide-react";

export const CtaBanner: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const c = section?.content;
  const eyebrow = c?.eyebrow || "Free Initial Wedding Consultation • 2026–2027 Dates Open";
  const title = c?.title || "Let's Plan Your Dream";
  const highlight = c?.titleHighlight || "Wedding";
  const subtitle =
    c?.subtitle ||
    "Tell us your preferred wedding month, favorite cities in Rajasthan or Goa, and guest count. We'll share honest palace options and a clear budget plan.";
  const primaryLabel = c?.primaryCtaLabel || "Get a Free Quote";
  const primaryHref = c?.primaryCtaHref || "/contact";
  const secondaryLabel = c?.secondaryCtaLabel || "Explore All Services";
  const secondaryHref = c?.secondaryCtaHref || "/services";

  return (
    <Section variant="ivory" className="!py-4 sm:!py-6">
      <Container>
        <div className="twf-gold-rim-light rounded-[18px] bg-[#DDE6DA] border border-[#BFCDBE] px-5 py-7 sm:p-10 text-center space-y-3">
          <p className="font-engraved font-bold text-[10.5px] uppercase tracking-[0.22em] text-[#1B423A]">
            {eyebrow}
          </p>
          <h2 className="font-editorial font-bold text-2xl sm:text-4xl text-[#12302A] leading-tight">
            {title} {highlight && <span className="italic font-bold text-[#FF2E8A]">{highlight}</span>}
          </h2>
          <p className="font-body-lato font-normal text-xs sm:text-sm text-[#183932] max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href={primaryHref}
              className="wf-roll-btn px-7 py-2.5 rounded-full bg-[#FF2E8A] text-[#FFFFFF] font-engraved font-bold text-[11px] uppercase tracking-[0.14em] hover:bg-[#12302A] hover:text-[#DDE6DA] transition-colors"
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
                className="px-7 py-2.5 rounded-full border border-[#12302A]/35 text-[#12302A] hover:border-[#12302A] hover:bg-[#12302A] hover:text-[#DDE6DA] font-engraved font-bold text-[11px] uppercase tracking-[0.14em] transition-colors"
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
