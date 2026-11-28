import React from "react";
import { Divider } from "./Divider";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  withDivider?: boolean;
  className?: string;
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
  withDivider = false,
  className = "",
  light = false,
}) => {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl mb-8 sm:mb-12 lg:mb-14 ${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] font-medium mb-2.5 sm:mb-3 ${
            light ? "text-[#B5A48B]" : "text-[#6E5F46]"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-[0.015em] leading-[1.15] ${
          light ? "text-[#F5F0E8]" : "text-[#1C1C1E]"
        }`}
      >
        {title}
      </h2>

      {withDivider && (
        <div className={align === "left" ? "flex justify-start" : "flex justify-center"}>
          <Divider variant="gold" className="w-16 my-4" />
        </div>
      )}

      {subtitle && (
        <p
          className={`font-sans text-sm sm:text-base font-normal leading-[1.75] mt-3 sm:mt-4 ${
            light ? "text-[#F5F0E8]/75" : "text-[#686157]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
