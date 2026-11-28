"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AnimatedInfoIcon,
  type AnimatedBorderVariant,
} from "@/components/AnimatedBorderTrigger";
import type { SlideTheme } from "@/types/deck";

export interface InfoTooltipProps {
  children: React.ReactNode;
  /** Título breve de la nota comercial o dato */
  title?: string;
  /** Explicación comercial clara sin jerga técnica */
  description: string;
  /** Fuente real o respaldo de cálculo (se renderiza en Chivo Mono tabular-nums) */
  source?: string;
  /** Etiqueta superior opcional (ej. "FUENTE", "CÁLCULO DE CAJA") */
  badge?: string;
  /** Tema visual para contraste sobre fondo claro (#F6F2E9) u oscuro (#0B1F1B) */
  theme?: SlideTheme;
  /** Posición vertical de la tarjeta flotante */
  position?: "top" | "bottom";
  /** Alineación horizontal respecto al elemento envuelto */
  align?: "left" | "center" | "right";
  /** Muestra el botón circular (i) con borde gradiente animado junto al contenido */
  showIndicator?: boolean;
  /** Variante cromática del indicador animado ("brand" o "alert") */
  indicatorVariant?: AnimatedBorderVariant;
  className?: string;
}

export function InfoTooltip({
  children,
  title,
  description,
  source,
  badge,
  theme = "light",
  position = "top",
  align = "center",
  showIndicator = false,
  indicatorVariant = "brand",
  className = "",
}: InfoTooltipProps) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const tooltipId = useId();

  const isOpen = hovered || pinned;

  useEffect(() => {
    if (!pinned) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setPinned(false);
        setHovered(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPinned(false);
        setHovered(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [pinned]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setHovered(true);
  };

  const handleMouseLeave = () => {
    if (pinned) return;
    closeTimeoutRef.current = window.setTimeout(() => {
      setHovered(false);
    }, 120);
  };

  const handleTogglePin = (event: React.MouseEvent | React.KeyboardEvent) => {
    event.stopPropagation();
    setPinned((prev) => !prev);
  };

  const positionClasses =
    position === "top" ? "bottom-full mb-2.5" : "top-full mt-2.5";

  const alignClasses =
    align === "left"
      ? "left-0"
      : align === "right"
        ? "right-0"
        : "left-1/2 -translate-x-1/2";

  const cardSurface =
    theme === "dark"
      ? "bg-[#102B25] border-[#326B5D] text-[#F6F2E9] shadow-[0_18px_42px_rgba(2,10,8,0.68)]"
      : "bg-[#FFFFFF] border-[#BDB4A2] text-[#141817] shadow-[0_18px_40px_rgba(20,24,23,0.18)]";

  const secondaryText =
    theme === "dark" ? "text-[#F6F2E9]" : "text-[#141817]";

  const dividerColor =
    theme === "dark" ? "border-[#254E44]" : "border-[#DDD6C7]";

  const badgeColor =
    theme === "dark"
      ? "text-[#E8C57B] bg-[#B98224]/20 border-[#B98224]/45"
      : "text-[#0F7A4D] bg-[#0F7A4D]/12 border-[#0F7A4D]/35";

  return (
    <span
      ref={containerRef}
      className={`relative inline-flex items-center align-baseline ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span
        role="button"
        tabIndex={0}
        aria-describedby={isOpen ? tooltipId : undefined}
        aria-expanded={isOpen}
        onClick={handleTogglePin}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleTogglePin(e);
          }
        }}
        className="inline-flex cursor-pointer items-center gap-2 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A4D] focus-visible:ring-offset-2"
      >
        {children}
        {showIndicator && (
          <AnimatedInfoIcon
            theme={theme}
            variant={indicatorVariant}
            as="span"
          />
        )}
      </span>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={tooltipId}
            role="tooltip"
            initial={{ opacity: 0, y: position === "top" ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: position === "top" ? 4 : -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`absolute z-50 w-80 sm:w-96 rounded-xl border-2 p-4.5 text-left ${positionClasses} ${alignClasses} ${cardSurface}`}
          >
            {(badge || title) && (
              <div className="mb-2 flex items-start justify-between gap-2.5">
                {title && (
                  <p className="text-sm font-bold leading-snug tracking-tight">
                    {title}
                  </p>
                )}
                {badge && (
                  <span
                    className={`font-ledger shrink-0 rounded border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${badgeColor}`}
                  >
                    {badge}
                  </span>
                )}
              </div>
            )}

            <p className={`text-sm font-medium leading-relaxed ${secondaryText}`}>
              {description}
            </p>

            {source && (
              <div className={`mt-3 border-t pt-2.5 ${dividerColor}`}>
                <p
                  className={`font-ledger text-xs font-medium leading-snug tracking-tight ${
                    theme === "dark" ? "text-[#D6E2DD]" : "text-[#2E3835]"
                  }`}
                >
                  Fuente: {source}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
