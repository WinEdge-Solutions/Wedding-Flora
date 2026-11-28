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
    <div className={`max-w-3xl mb-8 sm:mb-10 ${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`font-serif text-[11px] sm:text-[12px] uppercase tracking-[2px] font-normal mb-2 ${
            light ? "text-[#FAFAFA]/80" : "text-[#000000]"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`font-display text-2xl sm:text-[34px] font-light uppercase tracking-[3px] sm:tracking-[4px] leading-[1.2] ${
          light ? "text-[#FAFAFA]" : "text-[#000000]"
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
          className={`font-sans text-xs sm:text-[14px] font-normal leading-[1.65] mt-2.5 tracking-[0.5px] ${
            light ? "text-[#FAFAFA]/70" : "text-[#838383]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
