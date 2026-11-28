"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Info } from "lucide-react";
import type { SlideTheme } from "@/types/deck";

export type AnimatedBorderVariant = "brand" | "alert";

export interface AnimatedBorderTriggerProps {
  children: ReactNode;
  /** Paleta editorial del borde animado: "brand" (verde/bronce) o "alert" (terracota/bronce) */
  variant?: AnimatedBorderVariant;
  /** Coherencia con el fondo del slide: "#FFFFFF" en claros, "#102B25" en oscuros */
  theme?: SlideTheme;
  /** Forma del contenedor */
  rounded?: "full" | "lg" | "md";
  /** Renderiza como botón nativo o como span (ideal cuando vive dentro de InfoTooltip) */
  as?: "button" | "span";
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  type?: "button" | "submit" | "reset";
  title?: string;
  ariaLabel?: string;
  ariaExpanded?: boolean;
  className?: string;
  innerClassName?: string;
}

const ROUNDED_MAP = {
  full: { outer: "rounded-full", inner: "rounded-full" },
  lg: { outer: "rounded-lg", inner: "rounded-[6px]" },
  md: { outer: "rounded-md", inner: "rounded-[4px]" },
} as const;

export function AnimatedBorderTrigger({
  children,
  variant = "brand",
  theme = "light",
  rounded = "full",
  as = "button",
  onClick,
  type = "button",
  title,
  ariaLabel,
  ariaExpanded,
  className = "",
  innerClassName = "",
}: AnimatedBorderTriggerProps) {
  const radius = ROUNDED_MAP[rounded];

  const innerFill =
    theme === "dark"
      ? "bg-[#102B25] text-[#F6F2E9]"
      : "bg-[#FFFFFF] text-[#141817]";

  const content = (
    <span
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap px-3.5 py-1.5 text-xs font-bold tracking-wide ${radius.inner} ${innerFill} ${innerClassName}`}
    >
      {children}
    </span>
  );

  if (as === "span") {
    return (
      <span
        data-variant={variant}
        data-theme={theme}
        title={title}
        className={`animated-border-shell w-fit max-w-none shrink-0 cursor-pointer select-none p-[2px] ${radius.outer} ${className}`}
      >
        {content}
      </span>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      title={title}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      data-variant={variant}
      data-theme={theme}
      className={`animated-border-shell w-fit max-w-none shrink-0 cursor-pointer select-none p-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A4D] focus-visible:ring-offset-2 ${radius.outer} ${className}`}
    >
      {content}
    </button>
  );
}

export interface AnimatedInfoIconProps {
  variant?: AnimatedBorderVariant;
  theme?: SlideTheme;
  as?: "button" | "span";
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
  ariaLabel?: string;
  title?: string;
  className?: string;
}

export function AnimatedInfoIcon({
  variant = "brand",
  theme = "light",
  as = "span",
  onClick,
  ariaLabel = "Ver información y fuente",
  title = "Ver información y fuente",
  className = "",
}: AnimatedInfoIconProps) {
  const innerFill =
    theme === "dark"
      ? "bg-[#102B25] text-[#E8C57B]"
      : variant === "alert"
        ? "bg-[#FFFFFF] text-[#C83E2B]"
        : "bg-[#FFFFFF] text-[#0F7A4D]";

  const inner = (
    <span
      className={`flex h-full w-full items-center justify-center rounded-full ${innerFill}`}
    >
      <Info className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
    </span>
  );

  if (as === "button") {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        title={title}
        data-variant={variant}
        data-theme={theme}
        className={`animated-border-shell h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full p-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A4D] focus-visible:ring-offset-2 ${className}`}
      >
        {inner}
      </button>
    );
  }

  return (
    <span
      title={title}
      data-variant={variant}
      data-theme={theme}
      className={`animated-border-shell h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full p-[2px] ${className}`}
    >
      {inner}
    </span>
  );
}
