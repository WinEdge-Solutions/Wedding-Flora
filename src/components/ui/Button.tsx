import React from "react";
import Link from "next/link";

interface ButtonBaseProps {
  children: React.ReactNode;
  variant?: "primary" | "outline" | "text";
  size?: "sm" | "md" | "lg";
  className?: string;
  fullWidth?: boolean;
}

type ButtonAsButton = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
  href,
  ...rest
}) => {
  const baseClasses =
    "relative inline-flex items-center justify-center font-sans tracking-[0.18em] uppercase text-[11px] font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#9B8B6E] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-[2px]";

  const variantClasses = {
    primary:
      "bg-[#1C1C1E] text-[#F5F0E8] border border-[#1C1C1E] hover:bg-[#2C2C2C] hover:-translate-y-0.5 active:translate-y-0",
    outline:
      "bg-transparent text-[#1C1C1E] border border-[#1C1C1E]/30 hover:bg-[#1C1C1E] hover:text-[#F5F0E8] hover:border-[#1C1C1E] hover:-translate-y-0.5 active:translate-y-0",
    text:
      "bg-transparent text-[#1C1C1E] hover:text-[#6E5F46] underline underline-offset-8 decoration-[#9B8B6E]/60 p-0 border-0",
  };

  const sizeClasses = {
    sm: "px-5 py-2.5 min-h-[40px]",
    md: "px-7 py-3.5 min-h-[44px]",
    lg: "px-9 py-4 min-h-[50px] text-xs",
  };

  const widthClass = fullWidth ? "w-full" : "";
  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${variant !== "text" ? sizeClasses[size] : ""} ${widthClass} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={combinedClasses}
        {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      className={combinedClasses}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
};
