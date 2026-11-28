"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import type { PageSectionConfig } from "@/lib/cms/types";

export const CtaBanner: React.FC<{ section?: PageSectionConfig }> = ({ section }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const c = section?.content;
  const isLeft = section?.layout === "left-aligned";

  const eyebrow = c?.eyebrow || "Private Consultations";
  const title = c?.title || "Let Us Design Your";
  const highlight = c?.titleHighlight || "Timeless";
  const suffix = c?.titleSuffix ?? "Celebration";
  const subtitle =
    c?.subtitle ||
    "We take on a small number of weddings each season so our directors remain personally present from first site visit to final farewell.";
  const primaryLabel = c?.primaryCtaLabel || "Schedule a Conversation";
  const primaryHref = c?.primaryCtaHref || "/contact";
  const secondaryLabel = c?.secondaryCtaLabel || "Explore Services";
  const secondaryHref = c?.secondaryCtaHref || "/services";

  return (
    <Section variant={section?.bgVariant ?? "cream"} className="overflow-hidden">
      <Container size="narrow">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`space-y-5 sm:space-y-6 py-4 sm:py-8 ${
            isLeft ? "text-left" : "text-center"
          }`}
        >
          <p className="font-sans text-[10.5px] uppercase tracking-[0.28em] text-[#6E5F46] font-medium">
            {eyebrow}
          </p>

          <h2 className="font-display text-3xl sm:text-5xl font-normal text-[#1C1C1E] tracking-[0.015em] leading-[1.15]">
            {title}{" "}
            {highlight && <span className="font-serif italic text-[#6E5F46]">{highlight}</span>}{" "}
            {suffix}
          </h2>

          {c?.showDivider === true && (
            <div className={`flex ${isLeft ? "justify-start" : "justify-center"}`}>
              <Divider variant="gold" className="w-16 my-2" />
            </div>
          )}

          <p
            className={`font-sans text-sm sm:text-base text-[#686157] font-normal max-w-xl leading-[1.75] ${
              isLeft ? "" : "mx-auto"
            }`}
          >
            {subtitle}
          </p>

          <div
            className={`flex flex-col sm:flex-row items-center gap-4 pt-3 ${
              isLeft ? "justify-start" : "justify-center"
            }`}
          >
            <Button href={primaryHref} variant="primary" size="lg" className="w-full sm:w-auto">
              {primaryLabel}
            </Button>
            {secondaryLabel && (
              <Button href={secondaryHref} variant="text" size="md" className="py-2">
                {secondaryLabel}
              </Button>
            )}
          </div>
        </motion.div>
      </Container>
    </Section>
  );
};
