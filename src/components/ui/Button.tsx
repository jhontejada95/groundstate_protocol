"use client";

import { ReactNode } from "react";
import { ArrowRight, Download, Mail, ArrowUpRight } from "lucide-react";

type Variant = "primary" | "ghost" | "ghost-dark" | "subtle";
type IconType = "arrow" | "arrow-up-right" | "download" | "mail" | "none";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  icon?: IconType;
  href?: string;
  className?: string;
  onClick?: () => void;
  size?: "sm" | "md";
}

const icons = {
  arrow: ArrowRight,
  "arrow-up-right": ArrowUpRight,
  download: Download,
  mail: Mail,
  none: null,
};

export default function Button({
  children,
  variant = "primary",
  icon = "none",
  href,
  className = "",
  onClick,
  size = "md",
}: ButtonProps) {
  const Icon = icons[icon];

  const sizing =
    size === "sm"
      ? "px-5 py-2.5 text-[0.78rem]"
      : "px-7 py-3.5 text-[0.875rem]";

  const base =
    `group inline-flex items-center gap-2.5 rounded-full font-medium tracking-[-0.005em] transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--verification-lime)] ${sizing}`;

  const variants: Record<Variant, string> = {
    primary:
      "bg-[var(--verification-lime)] text-[var(--ground-black)] hover:brightness-105 shadow-[0_8px_24px_-12px_rgba(184,255,92,0.5)] hover:shadow-[0_12px_32px_-12px_rgba(184,255,92,0.7)] hover:-translate-y-0.5",
    ghost:
      "border border-[var(--cloud-white)]/20 text-[var(--cloud-white)] hover:bg-[var(--cloud-white)]/5 hover:border-[var(--cloud-white)]/40 backdrop-blur-sm",
    "ghost-dark":
      "border border-[var(--ground-black)]/15 text-[var(--ground-black)] hover:bg-[var(--ground-black)]/5 hover:border-[var(--ground-black)]/30",
    subtle:
      "bg-[var(--bg-card-elevated)] text-[var(--text-primary)] border border-[var(--border-default)] hover:border-[var(--border-strong)]",
  };

  const cls = `${base} ${variants[variant]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {Icon && (
        <Icon
          size={size === "sm" ? 14 : 15}
          strokeWidth={2}
          className="transition-transform duration-300 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
