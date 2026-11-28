"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  CheckCircle2,
  Handshake,
  ShieldCheck,
  Smartphone,
  XCircle,
  Zap,
} from "lucide-react";
import { AnimatedBorderTrigger } from "@/components/AnimatedBorderTrigger";
import type { SlideProps } from "@/types/deck";

type CardViewMode = "benefit" | "compare";

const GUARANTEES = [
  {
    id: "zero-hardware",
    number: "01",
    badge: "GARANTÍA DE INVERSIÓN",
    title: "$0 en equipos nuevos",
    headlineFigure: "$0 CLP inicial",
    benefitSummary:
      "Funciona en el celular, tablet o computador que el local ya tiene. Adiós a la barrera de $2.000.000.",
    beforeTitle: "En el cuaderno o POS tradicional",
    beforeText:
      "O te quedas a ciegas en papel, o te exigen ~$2.000.000 en máquinas antes de vender el primer peso.",
    afterTitle: "Con TuAlmacen.cl",
    afterText:
      "Aprovechas la pantalla que ya está en tu mostrador y guardas tu capital para comprar mercadería.",
    icon: Smartphone,
    secondaryIcon: null,
  },
  {
    id: "never-stops",
    number: "02",
    badge: "GARANTÍA DE CONTINUIDAD",
    title: "La caja nunca se detiene",
    headlineFigure: "100% operativa",
    benefitSummary:
      "El negocio sigue atendiendo y cobrando normalmente incluso si se corta internet en hora punta. Cero filas detenidas, cero abandono.",
    beforeTitle: "Cuando falla la señal en el barrio",
    beforeText:
      "Se traba el cobro, la fila se impacienta, vuelves a anotar en un papel suelto y al cierre la caja no cuadra.",
    afterTitle: "Con TuAlmacen.cl",
    afterText:
      "Cobras a velocidad normal pase lo que pase afuera. Cada venta queda registrada sin perder ni un peso.",
    icon: ShieldCheck,
    secondaryIcon: Zap,
  },
  {
    id: "concierge",
    number: "03",
    badge: "GARANTÍA HUMANA",
    title: "Servicio Llave en Mano (Concierge)",
    headlineFigure: "Listo el Día 1",
    benefitSummary:
      "El almacenero no digita cientos de productos. Nuestro equipo carga todo su inventario inicial por él para que venda ordenado desde el Día 1, con soporte humano local (no call-center).",
    beforeTitle: "Sistemas de autoservicio",
    beforeText:
      "Te dejan solo frente a una pantalla vacía con 30 días de configuración manual y mesas de ayuda remotas.",
    afterTitle: "Con TuAlmacen.cl",
    afterText:
      "Nuestro equipo en Tarapacá carga tu negocio completo y te acompaña cara a cara sobre el mostrador.",
    icon: Handshake,
    secondaryIcon: null,
  },
] as const;

export function Slide05HowItWorks({ beat }: SlideProps) {
  const [viewMode, setViewMode] = useState<CardViewMode>("benefit");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex flex-1 flex-col justify-start gap-5 lg:justify-center lg:gap-6">
        {/* Encabezado + Toggle superior interactivo */}
        <div className="flex flex-col gap-3 border-b border-[#DDD6C7] pb-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-ledger text-sm font-semibold uppercase tracking-[0.14em] text-[#0F7A4D]">
              05 / CÓMO PROTEGE TU NEGOCIO SIN COMPLICACIONES
            </p>
            <h2 className="mt-1 text-2xl font-bold leading-[1.12] tracking-tight text-[#141817] sm:text-3xl lg:text-4xl xl:text-[38px]">
              Del cuaderno al control total en 1 día, con tres garantías sin
              letra chica.
            </h2>
          </div>

          {/* Toggle Modo Beneficio vs Comparar con el Cuaderno */}
          <div
            role="tablist"
            aria-label="Modo de visualización de garantías"
            className="inline-flex rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "benefit"}
              onClick={() => setViewMode("benefit")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                viewMode === "benefit"
                  ? "bg-[#0F7A4D] text-[#F6F2E9]"
                  : "text-[#2E3835] hover:text-[#141817]"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Modo Beneficio</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "compare"}
              onClick={() => setViewMode("compare")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors sm:text-sm ${
                viewMode === "compare"
                  ? "bg-[#141817] text-[#F6F2E9]"
                  : "text-[#2E3835] hover:text-[#141817]"
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>Comparar con el Cuaderno</span>
            </button>
          </div>
        </div>

        {/* 3 Tarjetas verticales grandes con revelación por beats */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
          {GUARANTEES.map((item, idx) => {
            const Icon = item.icon;
            const SecondaryIcon = item.secondaryIcon;
            const isRevealed = beat >= idx + 1;
            const isCardComparing =
              viewMode === "compare" || expandedId === item.id;

            return (
              <motion.div
                key={item.id}
                layout
                initial={false}
                animate={{
                  opacity: isRevealed ? 1 : 0.14,
                  y: isRevealed ? 0 : 16,
                }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setExpandedId(item.id)}
                onMouseLeave={() => setExpandedId(null)}
                onClick={() =>
                  setExpandedId((prev) => (prev === item.id ? null : item.id))
                }
                className={`group flex cursor-pointer flex-col justify-between rounded-xl border p-6 transition-colors ${
                  isCardComparing
                    ? "border-[#0F7A4D] bg-[#FFFFFF] shadow-[0_12px_28px_rgba(20,24,23,0.10)]"
                    : "border-[#DDD6C7] bg-[#FFFFFF] hover:border-[#0F7A4D]"
                }`}
              >
                {/* Parte superior: ícono + sello + titular */}
                <div>
                  <div className="flex items-center justify-between">
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#0F7A4D]/35 bg-[#0F7A4D]/12 text-[#0F7A4D]">
                      <Icon className="h-6 w-6" />
                      {SecondaryIcon && (
                        <SecondaryIcon className="absolute -right-1.5 -bottom-1.5 h-5 w-5 rounded-full border border-[#F6F2E9] bg-[#B98224] p-0.5 text-[#F6F2E9]" />
                      )}
                    </div>
                    <span className="font-ledger rounded border border-[#DDD6C7] bg-[#F6F2E9] px-2.5 py-1 text-xs font-bold text-[#2E3835]">
                      GARANTÍA {item.number}
                    </span>
                  </div>

                  <p className="font-ledger mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#B98224]">
                    {item.badge}
                  </p>
                  <h3 className="mt-1 text-xl font-bold leading-snug text-[#141817]">
                    {item.title}
                  </h3>

                  {/* Cuerpo con transición suave entre Beneficio y Antes vs Con TuAlmacen.cl */}
                  <div className="mt-3.5 min-h-[165px]">
                    <AnimatePresence mode="wait">
                      {!isCardComparing ? (
                        <motion.div
                          key="benefit-body"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18 }}
                        >
                          <p className="text-[15px] font-medium leading-snug text-[#2E3835] sm:text-base">
                            {item.benefitSummary}
                          </p>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="compare-body"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18 }}
                          className="space-y-2.5"
                        >
                          <div className="rounded-lg border border-[#C83E2B]/30 bg-[#C83E2B]/10 p-3">
                            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C83E2B]">
                              <XCircle className="h-4 w-4 shrink-0" />
                              <span>Antes: {item.beforeTitle}</span>
                            </p>
                            <p className="mt-1 text-sm font-medium leading-snug text-[#2E3835]">
                              {item.beforeText}
                            </p>
                          </div>

                          <div className="rounded-lg border border-[#0F7A4D]/35 bg-[#0F7A4D]/10 p-3">
                            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F7A4D]">
                              <CheckCircle2 className="h-4 w-4 shrink-0" />
                              <span>{item.afterTitle}</span>
                            </p>
                            <p className="mt-1 text-sm font-semibold leading-snug text-[#141817]">
                              {item.afterText}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Remate inferior de tarjeta con trigger animado */}
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E9E3D6] pt-3.5">
                  <span className="font-ledger text-base font-bold text-[#0F7A4D]">
                    {item.headlineFigure}
                  </span>
                  <AnimatedBorderTrigger
                    as="span"
                    theme="light"
                    variant="brand"
                    rounded="full"
                    innerClassName="px-3 py-1 text-[11px]"
                  >
                    <span className="font-ledger font-bold text-[#0F7A4D]">
                      {isCardComparing ? "ANTES VS. HOY" : "COMPARAR +"}
                    </span>
                  </AnimatedBorderTrigger>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Pie discreto */}
      <div className="mt-4 flex shrink-0 items-center justify-between border-t border-[#DDD6C7] pt-3 text-xs font-medium text-[#384541] md:text-[13px]">
        <span>
          TuAlmacen.cl · Servicio llave en mano para el almacén de barrio
        </span>
        <span className="font-ledger">
          SIN LETRA CHICA · SOPORTE LOCAL EN TARAPACÁ
        </span>
      </div>
    </div>
  );
}
