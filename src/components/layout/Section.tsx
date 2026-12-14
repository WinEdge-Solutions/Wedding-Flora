import React from "react";
import type { SectionBgVariant } from "@/lib/cms/types";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  variant?: SectionBgVariant;
}

const variantClasses: Record<SectionBgVariant, string> = {
  ivory: "bg-[#12302A] text-[#DDE6DA]",
  stationery: "bg-[#12302A] text-[#DDE6DA]",
  cream: "bg-[#0E2621] text-[#DDE6DA]",
  charcoal: "bg-[#091A16] text-[#DDE6DA]",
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
      className={`w-full relative py-8 sm:py-10 lg:py-[var(--wf-section-py,2.75rem)] ${variantClasses[variant]} ${className}`}
      style={style}
      {...props}
    >
      {children}
    </section>
  );
};
