import React from "react";
import type { SectionBgVariant } from "@/lib/cms/types";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  variant?: SectionBgVariant;
}

const variantClasses: Record<SectionBgVariant, string> = {
  ivory: "bg-[#FAFAFA] text-[#000000]",
  stationery: "bg-[#FFFFFF] text-[#000000]",
  cream: "bg-[#F2F2F2] text-[#000000]",
  charcoal: "bg-[#000000] text-[#FAFAFA]",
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
      className={`w-full relative py-10 sm:py-14 lg:py-[var(--wf-section-py,4.5rem)] ${variantClasses[variant]} ${className}`}
      style={style}
      {...props}
    >
      {children}
    </section>
  );
};
