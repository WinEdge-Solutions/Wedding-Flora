"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

interface DividerProps {
  className?: string;
  variant?: "gold" | "ornamental";
}

// Graceful TWF-style curved loop + hand-drawn red heart path across full width
const HEART_THREAD_PATH =
  "M -20 92 C 110 92, 220 72, 295 66 C 345 62, 372 48, 362 34 C 350 18, 326 30, 336 52 C 348 76, 420 82, 515 74 C 578 68, 616 74, 646 82 C 668 88, 686 96, 694 106 C 699 95, 720 68, 726 44 C 733 18, 706 6, 684 20 C 666 32, 672 52, 678 58 C 662 42, 638 30, 620 44 C 600 60, 618 90, 678 106 C 728 118, 770 86, 865 78 C 990 68, 1100 84, 1220 80";

export const Divider: React.FC<DividerProps> = ({
  className = "",
  variant = "gold",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 92%", "end 36%"],
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  if (variant === "gold") {
    return <hr className={`border-t border-[#DDE6DA]/20 my-6 ${className}`} />;
  }

  return (
    <div
      ref={containerRef}
      className={`w-full overflow-hidden flex items-center justify-center my-1.5 sm:my-3 ${className}`}
      role="separator"
      aria-orientation="horizontal"
    >
      <svg
        viewBox="0 0 1200 130"
        className="w-full h-11 sm:h-14 overflow-visible"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d={HEART_THREAD_PATH}
          stroke="#FF2E8A"
          strokeOpacity={0.18}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <motion.path
          d={HEART_THREAD_PATH}
          stroke="#FF2E8A"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength }}
        />
      </svg>
    </div>
  );
};
