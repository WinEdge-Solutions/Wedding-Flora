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
    <div className={`max-w-3xl mb-6 sm:mb-8 ${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className={`font-engraved font-bold text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] mb-1.5 ${
            light ? "text-[#F8E5C1]" : "text-[#736755]"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`font-editorial font-bold text-2xl sm:text-4xl leading-tight tracking-tight ${
          light ? "text-[#FAFAFA]" : "text-[#000000]"
        }`}
      >
        {title}
      </h2>

      {withDivider && (
        <div className={align === "left" ? "flex justify-start" : "flex justify-center"}>
          <Divider variant="gold" className="w-16 my-3" />
        </div>
      )}

      {subtitle && (
        <p
          className={`font-body-lato font-normal text-xs sm:text-[14.5px] leading-relaxed mt-2 ${
            light ? "text-[#E5E5E5]" : "text-[#262626]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
