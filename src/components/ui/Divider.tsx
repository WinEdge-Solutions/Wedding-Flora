import React from "react";

interface DividerProps {
  className?: string;
  variant?: "gold" | "ornamental";
}

export const Divider: React.FC<DividerProps> = ({
  className = "",
  variant = "gold",
}) => {
  if (variant === "gold") {
    return <hr className={`border-t border-[#9B8B6E]/25 my-8 ${className}`} />;
  }

  return (
    <div
      className={`flex items-center justify-center gap-3 my-6 text-[#9B8B6E]/60 ${className}`}
      role="separator"
      aria-orientation="horizontal"
    >
      <div className="w-10 sm:w-16 h-px bg-[#9B8B6E]/30" />
      <span className="w-1 h-1 rotate-45 bg-[#9B8B6E]/60" />
      <div className="w-10 sm:w-16 h-px bg-[#9B8B6E]/30" />
    </div>
  );
};
