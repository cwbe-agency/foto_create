"use client";

import clsx from "clsx";
import React from "react";

type ButtonProps = {
  href?: string;
  variant?: "solid" | "outline";
  fill?: "ivory" | "charcoal" | "ink" | "gold" | string;

  textColor?: string;
  hoverTextColor?: string;

  bgColor?: string;
  hoverBgColor?: string;

  className?: string;
  children: React.ReactNode;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export default function Button({
  href,
  variant = "outline",
  fill = "charcoal",

  textColor = "text-ivory",
  hoverTextColor = "hover:text-charcoal",

  bgColor,
  hoverBgColor,

  className,
  children,
  ...props
}: ButtonProps) {
  const fillMap: Record<string, string> = {
    ivory: "var(--ivory)",
    charcoal: "var(--charcoal)",
    ink: "var(--ink)",
    gold: "var(--gold)",
  };

  const fillValue = fillMap[fill] ?? fill;

  const baseClasses =
    "group relative inline-flex items-center justify-center overflow-hidden transition-all duration-500 px-8 py-4 tracking-[0.28em] uppercase text-[0.72rem] font-medium";

  const variantClasses =
    variant === "solid"
      ? clsx(
          bgColor ?? "bg-ivory",
          textColor
        )
      : clsx(
          "border border-ivory bg-transparent",
          textColor
        );

  const hoverClasses = clsx(
    hoverTextColor,
    hoverBgColor
  );

  const classes = clsx(
    baseClasses,
    variantClasses,
    hoverClasses,
    className
  );

  const content = (
    <>
      <span className="relative z-10">
        {children}
      </span>

      <span
        className="absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0"
        style={{
          backgroundColor: fillValue,
          zIndex: 0,
        }}
      />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={classes}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}