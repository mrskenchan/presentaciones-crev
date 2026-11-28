"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, useSpring } from "framer-motion";
import type { SlideTheme } from "@/types/deck";

interface ReactiveLedgerBgProps {
  theme: SlideTheme;
}

interface Palette {
  gridFine: string;
  gridMajor: string;
  marginRule: string;
  flowPrimary: string;
  flowSecondary: string;
  flowBronze: string;
  tickMark: string;
}

const LIGHT_PALETTE: Palette = {
  gridFine: "rgba(182, 172, 152, 0.24)",
  gridMajor: "rgba(155, 144, 124, 0.30)",
  marginRule: "rgba(200, 62, 43, 0.16)",
  flowPrimary: "rgba(15, 122, 77, 0.20)",
  flowSecondary: "rgba(15, 122, 77, 0.10)",
  flowBronze: "rgba(185, 130, 36, 0.18)",
  tickMark: "rgba(20, 24, 23, 0.18)",
};

const DARK_PALETTE: Palette = {
  gridFine: "rgba(246, 242, 233, 0.055)",
  gridMajor: "rgba(246, 242, 233, 0.095)",
  marginRule: "rgba(185, 130, 36, 0.22)",
  flowPrimary: "rgba(15, 122, 77, 0.42)",
  flowSecondary: "rgba(246, 242, 233, 0.10)",
  flowBronze: "rgba(185, 130, 36, 0.28)",
  tickMark: "rgba(185, 130, 36, 0.30)",
};

export function ReactiveLedgerBg({ theme }: ReactiveLedgerBgProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<SlideTheme>(theme);

  // Coordenadas normalizadas (-1 a 1) y absolutas suavizadas con física de resorte
  const rawNormX = useMotionValue(0);
  const rawNormY = useMotionValue(0);
  const rawClientX = useMotionValue(0);
  const rawClientY = useMotionValue(0);

  const springNormX = useSpring(rawNormX, { stiffness: 65, damping: 24, mass: 0.85 });
  const springNormY = useSpring(rawNormY, { stiffness: 65, damping: 24, mass: 0.85 });
  const springClientX = useSpring(rawClientX, { stiffness: 90, damping: 26, mass: 0.7 });
  const springClientY = useSpring(rawClientY, { stiffness: 90, damping: 26, mass: 0.7 });

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    rawClientX.set(width * 0.5);
    rawClientY.set(height * 0.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(width, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(height, 1)) * 2 - 1;
      rawNormX.set(nx);
      rawNormY.set(ny);
      rawClientX.set(e.clientX);
      rawClientY.set(e.clientY);
    };

    const handlePointerLeave = () => {
      rawNormX.set(0);
      rawNormY.set(0);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    let rafId = 0;
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      const palette = themeRef.current === "dark" ? DARK_PALETTE : LIGHT_PALETTE;

      const nx = springNormX.get();
      const ny = springNormY.get();
      const px = springClientX.get();
      const py = springClientY.get();

      ctx.clearRect(0, 0, width, height);

      // 1. Cuadrícula de libro contable con paralaje muy sutil
      const rowStep = 44;
      const colStep = 88;
      const shiftX = -nx * 7;
      const shiftY = -ny * 5;

      ctx.lineWidth = 1;

      // Líneas horizontales (renglones de libro contable)
      ctx.strokeStyle = palette.gridFine;
      ctx.beginPath();
      const startY = ((shiftY % rowStep) + rowStep) % rowStep;
      for (let y = startY; y < height; y += rowStep) {
        const crispY = Math.round(y) + 0.5;
        ctx.moveTo(0, crispY);
        ctx.lineTo(width, crispY);
      }
      ctx.stroke();

      // Columnas verticales (columnas de debe / haber / saldo)
      ctx.strokeStyle = palette.gridMajor;
      ctx.beginPath();
      const startX = ((shiftX % colStep) + colStep) % colStep;
      for (let x = startX; x < width; x += colStep) {
        const crispX = Math.round(x) + 0.5;
        ctx.moveTo(crispX, 0);
        ctx.lineTo(crispX, height);
      }
      ctx.stroke();

      // Doble línea de margen contable izquierdo (referencia visual de cuaderno de almacén)
      const marginX = Math.round(Math.max(56, width * 0.048) + shiftX * 0.4) + 0.5;
      ctx.strokeStyle = palette.marginRule;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(marginX, 0);
      ctx.lineTo(marginX, height);
      ctx.moveTo(marginX + 4, 0);
      ctx.lineTo(marginX + 4, height);
      ctx.stroke();

      // 2. Cruces de registro contable cerca del cursor (táctil y editorial, sin brillos)
      const radius = 190;
      ctx.strokeStyle = palette.tickMark;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = startX; x < width; x += colStep) {
        if (Math.abs(x - px) > radius) continue;
        for (let y = startY; y < height; y += rowStep) {
          const dx = x - px;
          const dy = y - py;
          const dist = Math.hypot(dx, dy);
          if (dist < radius) {
            const size = 3 + (1 - dist / radius) * 3.5;
            const cx = Math.round(x) + 0.5;
            const cy = Math.round(y) + 0.5;
            ctx.moveTo(cx - size, cy);
            ctx.lineTo(cx + size, cy);
            ctx.moveTo(cx, cy - size);
            ctx.lineTo(cx, cy + size);
          }
        }
      }
      ctx.stroke();

      // 3. Líneas de flujo financiero que reaccionan orgánicamente al mouse
      const curves = [
        {
          baseY: height * 0.72,
          amp: 24,
          freq: 0.0022,
          speed: 0.35,
          pull: 42,
          color: palette.flowPrimary,
          width: 1.5,
          dash: [] as number[],
        },
        {
          baseY: height * 0.62,
          amp: 18,
          freq: 0.0018,
          speed: 0.24,
          pull: 28,
          color: palette.flowBronze,
          width: 1.15,
          dash: [6, 6],
        },
        {
          baseY: height * 0.81,
          amp: 14,
          freq: 0.0028,
          speed: 0.42,
          pull: 20,
          color: palette.flowSecondary,
          width: 1,
          dash: [] as number[],
        },
      ];

      const segments = 48;
      for (const curve of curves) {
        ctx.save();
        ctx.strokeStyle = curve.color;
        ctx.lineWidth = curve.width;
        ctx.setLineDash(curve.dash);
        ctx.beginPath();

        for (let i = 0; i <= segments; i++) {
          const t = i / segments;
          const x = t * width;
          // Tendencia ascendente sutil de izquierda a derecha (flujo de caja protegido)
          const trend = (0.5 - t) * height * 0.09;
          const wave =
            Math.sin(x * curve.freq + elapsed * curve.speed) * curve.amp +
            Math.cos(x * curve.freq * 0.55 - elapsed * curve.speed * 0.7) * (curve.amp * 0.45);

          // Influencia local del puntero suavizado
          const distX = (x - px) / Math.max(width * 0.26, 180);
          const influence = Math.exp(-(distX * distX));
          const pointerOffset = ny * curve.pull * influence;

          const y = curve.baseY + trend + wave + pointerOffset;
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [rawNormX, rawNormY, rawClientX, rawClientY, springNormX, springNormY, springClientX, springClientY]);

  const bgClass = theme === "dark" ? "bg-[#0B1F1B]" : "bg-[#F6F2E9]";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-500 ${bgClass}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
