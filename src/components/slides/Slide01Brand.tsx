"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  ChevronDown,
  ShieldCheck,
  TrendingDown,
  Wallet,
  X,
} from "lucide-react";
import {
  AnimatedBorderTrigger,
  AnimatedInfoIcon,
} from "@/components/AnimatedBorderTrigger";
import { InfoTooltip } from "@/components/InfoTooltip";
import { BRAND_DATA } from "@/data/pitchData";
import type { SlideProps } from "@/types/deck";

const KPI_CARDS = [
  {
    id: "kpi-cuaderno",
    beatRequired: 2,
    figure: "81%",
    label: "opera en cuaderno de papel",
    accent: "loss" as const,
    icon: BookOpen,
    tooltipTitle: "Operación manual en el comercio de barrio",
    tooltipDescription:
      "8 de cada 10 almacenes en Chile aún llevan ventas, inventario y fiados con lápiz y papel, sin trazabilidad diaria de caja.",
    source: BRAND_DATA.sloganProofs[0].source,
  },
  {
    id: "kpi-fuga",
    beatRequired: 3,
    figure: "-$250.000/mes",
    label: "se fugan en pérdidas invisibles",
    accent: "loss" as const,
    icon: TrendingDown,
    tooltipTitle: "3% a 5% de fuga mensual sobre la venta",
    tooltipDescription:
      "En un almacén promedio que vende $5.000.000/mes, las mermas, vencimientos, robo hormiga y fiados sin cobrar fugan entre $150.000 y $250.000 cada mes.",
    source: BRAND_DATA.sloganProofs[1].source,
  },
  {
    id: "kpi-escudo",
    beatRequired: 4,
    figure: "<$1.000/día",
    label: "cuesta frenarlo con TuAlmacen.cl",
    accent: "brand" as const,
    icon: Wallet,
    tooltipTitle: "$29.900/mes para blindar tu caja desde el día 1",
    tooltipDescription:
      "Cuesta menos de mil pesos diarios y se paga solo recuperando una fracción mínima del margen que hoy se escapa.",
    source: BRAND_DATA.sloganProofs[2].source,
  },
] as const;

export function Slide01Brand({ beat }: SlideProps) {
  const [showPromise, setShowPromise] = useState(false);
  const promiseContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showPromise) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        promiseContainerRef.current &&
        !promiseContainerRef.current.contains(event.target as Node)
      ) {
        setShowPromise(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setShowPromise(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [showPromise]);

  return (
    <div className="flex h-full w-full flex-col overflow-visible">
      <div className="flex flex-1 flex-col justify-start gap-6 overflow-visible lg:justify-center">
        {/* Encabezado superior con sello de marca */}
        <div className="flex items-center justify-between border-b border-[#20443B] pb-4">
          <div className="inline-flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#0F7A4D] bg-[#0F7A4D]/25">
              <ShieldCheck className="h-5 w-5 text-[#F6F2E9]" />
            </div>
            <span className="font-ledger text-sm font-semibold uppercase tracking-[0.14em] text-[#E8C57B]">
              TUALMACEN.CL · TARAPACÁ, CHILE
            </span>
          </div>

          <span className="font-ledger hidden rounded border border-[#254E44] bg-[#122C26] px-3 py-1 text-xs font-semibold tracking-wider text-[#D6E2DD] sm:inline-block">
            CONCEPTO COMERCIAL
          </span>
        </div>

        {/* Composición editorial asimétrica */}
        <div className="grid grid-cols-1 items-center gap-8 overflow-visible lg:grid-cols-12 lg:gap-10">
          {/* Columna izquierda (7 cols): Autoridad de marca + Slogan + Promesa flotante */}
          <div className="relative space-y-6 overflow-visible lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <h1 className="text-4xl font-bold leading-[1.04] tracking-tight text-[#F6F2E9] sm:text-5xl lg:text-6xl xl:text-7xl">
                {BRAND_DATA.concept}.
              </h1>

              <p className="max-w-xl text-lg font-medium leading-snug text-[#D6E2DD] sm:text-xl lg:text-2xl">
                {BRAND_DATA.slogan}
              </p>
            </motion.div>

            {/* Contenedor aislado: en lg+ flota absolute sin mover layout; en < lg usa flujo relativo seguro */}
            <div className="pt-1">
              <div
                ref={promiseContainerRef}
                className="relative inline-block w-full overflow-visible lg:w-auto"
              >
                <AnimatedBorderTrigger
                  theme="dark"
                  variant="brand"
                  rounded="full"
                  onClick={() => setShowPromise((prev) => !prev)}
                  ariaExpanded={showPromise}
                  innerClassName="px-5 py-2.5 text-sm"
                >
                  <ShieldCheck className="h-4 w-4 text-[#E8C57B]" />
                  <span>Ver promesa comercial</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#D6E2DD] transition-transform duration-200 ${
                      showPromise ? "rotate-180" : ""
                    }`}
                  />
                </AnimatedBorderTrigger>

                <AnimatePresence>
                  {showPromise && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: "top left" }}
                      className="relative z-30 mt-4 w-full max-w-[440px] rounded-xl border border-[#B98224]/55 bg-[#122C26] p-5 shadow-[0_18px_42px_rgba(4,12,10,0.62)] lg:absolute lg:top-full lg:left-0 lg:w-[min(460px,85vw)] lg:max-w-none"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-ledger text-xs font-semibold uppercase tracking-[0.14em] text-[#E8C57B]">
                            DEFINICIÓN DE CATEGORÍA
                          </p>
                          <p className="mt-1.5 text-base font-medium leading-snug text-[#F6F2E9]">
                            Servicio llave en mano de control financiero para el
                            almacén de barrio.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowPromise(false)}
                          aria-label="Cerrar promesa comercial"
                          className="rounded p-1 text-[#D6E2DD] transition-colors hover:bg-[#0B1F1B] hover:text-[#F6F2E9]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Columna derecha (5 cols): 3 KPIs de respaldo revelados por beat */}
          <div className="space-y-4 lg:col-span-5">
            {KPI_CARDS.map((kpi, idx) => {
              const Icon = kpi.icon;
              const isRevealed = beat >= kpi.beatRequired;
              const isLoss = kpi.accent === "loss";

              return (
                <motion.div
                  key={kpi.id}
                  initial={false}
                  animate={{
                    opacity: isRevealed ? 1 : 0.14,
                    x: isRevealed ? 0 : 18,
                  }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                >
                  <InfoTooltip
                    theme="dark"
                    align="right"
                    position={idx === 0 ? "bottom" : "top"}
                    badge={isLoss ? "DATO DE RIESGO" : "ESCUDO DIARIO"}
                    title={kpi.tooltipTitle}
                    description={kpi.tooltipDescription}
                    source={kpi.source}
                    className="w-full"
                  >
                    <div
                      className={`flex w-full items-center justify-between gap-4 rounded-xl border px-6 py-5 text-left transition-colors ${
                        isLoss
                          ? "border-[#254E44] bg-[#122C26] hover:border-[#C83E2B]"
                          : "border-[#0F7A4D] bg-[#0F7A4D]/20 hover:border-[#B98224]"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${
                            isLoss
                              ? "border-[#C83E2B]/50 bg-[#C83E2B]/20 text-[#F28E80]"
                              : "border-[#0F7A4D] bg-[#0F7A4D]/35 text-[#7CE0B1]"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p
                            className={`font-ledger text-2xl font-bold tracking-tight sm:text-[28px] ${
                              isLoss ? "text-[#F6F2E9]" : "text-[#7CE0B1]"
                            }`}
                          >
                            {kpi.figure}
                          </p>
                          <p className="mt-0.5 text-[15px] font-medium leading-snug text-[#D6E2DD] sm:text-base">
                            {kpi.label}
                          </p>
                        </div>
                      </div>

                      <AnimatedInfoIcon
                        theme="dark"
                        variant={isLoss ? "alert" : "brand"}
                        as="span"
                      />
                    </div>
                  </InfoTooltip>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Pie minimalista con el equipo de gestión */}
      <div className="mt-4 flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-[#20443B] pt-3.5 text-xs font-medium text-[#D6E2DD] md:text-[13px]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-ledger text-xs font-semibold uppercase tracking-[0.14em] text-[#E8C57B]">
            EQUIPO
          </span>
          <span className="text-[#356358]">|</span>
          <span className="text-[#F6F2E9]">
            {BRAND_DATA.team.join(" · ")}
          </span>
        </div>

        <span className="font-ledger text-xs font-medium text-[#D6E2DD] md:text-[13px]">
          {BRAND_DATA.launchTerritory}
        </span>
      </div>
    </div>
  );
}
