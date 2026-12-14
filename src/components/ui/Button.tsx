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
    "relative inline-flex items-center justify-center font-sans tracking-[0.4px] text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2E8A] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-full";

  const variantClasses = {
    primary:
      "bg-[#FF2E8A] text-[#FFFFFF] border border-[#FF2E8A] hover:bg-[#DDE6DA] hover:text-[#12302A] hover:border-[#DDE6DA]",
    outline:
      "bg-transparent text-[#DDE6DA] border border-[#DDE6DA]/40 hover:border-[#DDE6DA] hover:bg-[#DDE6DA] hover:text-[#12302A]",
    text:
      "bg-transparent text-[#DDE6DA] hover:text-[#FF2E8A] underline underline-offset-4 p-0 border-0 rounded-none",
  };

  const sizeClasses = {
    sm: "px-5 py-2 min-h-[36px] text-xs",
    md: "px-6 py-2.5 min-h-[42px]",
    lg: "px-8 py-3 min-h-[46px]",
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
