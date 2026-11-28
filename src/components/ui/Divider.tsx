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
    return <hr className={`border-t border-[#E0E0E0] my-6 ${className}`} />;
  }

  return (
    <div
      className={`w-full flex items-center justify-center my-6 sm:my-10 ${className}`}
      role="separator"
      aria-orientation="horizontal"
    >
      <svg
        viewBox="0 0 800 32"
        className="w-full max-w-2xl h-6 overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 18 H372 C382 18 386 6 393 6 C398 6 400 12 400 15 C400 12 402 6 407 6 C414 6 418 18 400 26 C388 21 391 18 428 18 H800"
          stroke="#FF3333"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
