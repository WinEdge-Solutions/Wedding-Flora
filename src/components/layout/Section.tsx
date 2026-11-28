import React from "react";
import type { SectionBgVariant } from "@/lib/cms/types";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  variant?: SectionBgVariant;
}

const variantClasses: Record<SectionBgVariant, string> = {
  ivory: "atelier-gradient-parchment text-[#1C1C1E]",
  stationery: "atelier-gradient-stationery text-[#1C1C1E]",
  cream: "atelier-gradient-linen text-[#1C1C1E] border-y border-[#9B8B6E]/15",
  charcoal: "atelier-gradient-charcoal text-[#F5F0E8] border-y border-[#9B8B6E]/20",
};

export const Section: React.FC<SectionProps> = ({
  children,
  className = "",
  variant = "ivory",
  style,
  ...props
}) => {
  return (
    <section
      className={`w-full relative py-14 sm:py-20 lg:py-[var(--wf-section-py,5.5rem)] ${variantClasses[variant]} ${className}`}
      style={style}
      {...props}
    >
      {children}
    </section>
  );
};
