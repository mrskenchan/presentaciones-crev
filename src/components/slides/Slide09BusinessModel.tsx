"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeDollarSign,
  BriefcaseBusiness,
  LayoutGrid,
  Repeat,
  Scale,
  ShieldAlert,
  TrendingUp,
  UserCheck,
  X,
} from "lucide-react";
import {
  AnimatedBorderTrigger,
  AnimatedInfoIcon,
} from "@/components/AnimatedBorderTrigger";
import { InfoTooltip } from "@/components/InfoTooltip";
import { UNIT_ECONOMICS_DATA } from "@/data/pitchData";
import type { SlideProps } from "@/types/deck";

const STANDARD_FEE = UNIT_ECONOMICS_DATA.standardPlan.monthlyClp; // 29_900
const OPEX_BASE = UNIT_ECONOMICS_DATA.opexBase.monthlyClp; // 205_000
const REGIONAL_GOAL_STORES = UNIT_ECONOMICS_DATA.tarapacaGoal100.targetStores; // 100

const SCALE_PRESETS = [
  { id: "be", stores: 7, label: "7 locales", tag: "Equilibrio" },
  { id: "pilot", stores: 20, label: "20 locales", tag: "Piloto Validado" },
  { id: "goal", stores: 100, label: "100 locales", tag: "Meta Tarapacá" },
] as const;

const UNIT_CARDS = [
  {
    id: "client-value",
    beatRequired: 1,
    title: "Cara al Cliente (Valor)",
    figure: "$29.900/mes",
    summary: "Anclado al rescate financiero, no competimos por precio.",
    tooltipTitle: "Menos de $1.000 al día frente a $150k–$250k de fuga",
    tooltipDescription:
      "El almacenero compara $29.900 contra el dinero que hoy pierde cada mes en merma y descuadres, no contra software de oficina.",
    source: "Estructura comercial TuAlmacen.cl",
    icon: BadgeDollarSign,
    tone: "brand" as const,
  },
  {
    id: "company-opex",
    beatRequired: 1,
    title: "Cara a la Empresa (Eficiencia)",
    figure: "7 a 8 locales",
    summary:
      "Costo fijo ultra liviano (~$205.000/mes OPEX) para punto de equilibrio.",
    tooltipTitle: "Estructura liviana sin stock de equipos",
    tooltipDescription:
      "Al operar sin comprar ni despachar hardware, el gasto fijo mensual se mantiene cerca de $205.000 CLP y el negocio se autofinancia muy rápido.",
    source: "Presupuesto operativo base TuAlmacen.cl",
    icon: Scale,
    tone: "neutral" as const,
  },
  {
    id: "cac-payback",
    beatRequired: 2,
    title: "CAC Recuperado al Mes 1",
    figure: "100% 1ra cuota",
    summary:
      "La primera cuota ($29.900) paga al vendedor en terreno sin ahogar la caja.",
    tooltipTitle: "Fuerza comercial 100% variable y sana",
    tooltipDescription:
      "Sin sueldos fijos ociosos: cada cierre financia su propia adquisición desde el primer mes cobrado.",
    source: "Política comercial de comisiones TuAlmacen.cl",
    icon: UserCheck,
    tone: "bronze" as const,
  },
  {
    id: "ltv-24",
    beatRequired: 2,
    title: "LTV (24 meses)",
    figure: "~$717.000 CLP",
    summary:
      "Por local retenido; justifica con creces el Onboarding Concierge del mes 1.",
    tooltipTitle: "Relación LTV / CAC de 24x",
    tooltipDescription:
      "Acompañar al dueño en el arranque asegura hábito diario y permanencia de 24 meses con margen bruto superior al 90%.",
    source: "Proyección financiera unitaria (24 meses × $29.900)",
    icon: Repeat,
    tone: "brand" as const,
  },
] as const;

const CANVAS_BLOCKS = [
  {
    code: "01",
    title: "Socios Clave",
    highlight: false,
    text: "Contadores de barrio, Distribuidores Mayoristas (ZOFRI y locales), Sindicatos y Agrupaciones de Comerciantes.",
  },
  {
    code: "02",
    title: "Actividades Clave",
    highlight: true,
    text: "Demos in-situ de 5 min, Onboarding Concierge (carga inicial del catálogo) y Customer Success en primeros 14 días.",
  },
  {
    code: "03",
    title: "Recursos Clave",
    highlight: true,
    text: "Equipo humano local en Tarapacá, plataforma operativa sin internet y reputación vecinal validada.",
  },
  {
    code: "04",
    title: "Propuesta de Valor",
    highlight: false,
    text: "Tu Caja Protegida: frena fugas de $150k–$250k/mes con $0 hardware, operación siempre activa y llave en mano.",
  },
  {
    code: "05",
    title: "Relación con Clientes",
    highlight: false,
    text: "Trato humano local (no call-center), acompañamiento presencial en arranque y cocreación continua.",
  },
  {
    code: "06",
    title: "Canales",
    highlight: false,
    text: "Redes de Confianza (leads cálidos recomendados), demostración presencial en el mesón y boca a boca vecinal.",
  },
  {
    code: "07",
    title: "Segmentos de Clientes",
    highlight: false,
    text: "Almacenes de barrio, minimarkets, provisiones y panaderías (146.000 locales en Chile; piloto en Tarapacá).",
  },
  {
    code: "08",
    title: "Estructura de Costos",
    highlight: false,
    text: "OPEX base liviano (~$205.000/mes) y CAC 100% variable (1ra cuota al vendedor, recuperado al Mes 1).",
  },
  {
    code: "09",
    title: "Fuentes de Ingresos",
    highlight: false,
    text: "Suscripción mensual recurrente vía Webpay/Flow: $29.900/mes estándar ($14.990 Pioneros primeros 10–20 locales).",
  },
] as const;

const RISK_MITIGATIONS = [
  {
    code: "01",
    risk: "Abandono en hora punta (Churn)",
    mitigation:
      "Caja operativa sin internet + carga inicial hecha por el equipo (Onboarding Concierge) para cero fricción desde el Día 1.",
  },
  {
    code: "02",
    risk: "Desconfianza inicial",
    mitigation:
      "Entrada recomendada vía Contadores, ZOFRI y Sindicatos + 14 días gratis sobre su propio negocio antes de pagar.",
  },
  {
    code: "03",
    risk: "Caja al crecer en terreno",
    mitigation:
      "CAC cubierto con la 1ra cuota ($29.900): fuerza comercial autofinanciada al Mes 1 sin sueldos fijos ociosos.",
  },
] as const;

function formatClp(value: number): string {
  const sign = value < 0 ? "-" : "";
  return `${sign}$${Math.abs(Math.round(value)).toLocaleString("es-CL")}`;
}

export function Slide09BusinessModel({ beat }: SlideProps) {
  const [activeStores, setActiveStores] = useState<number>(100);
  const [activeModal, setActiveModal] = useState<"canvas" | "risks" | null>(
    null
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setActiveModal(null);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [activeModal]);

  const mrr = activeStores * STANDARD_FEE;
  const netProfit = mrr - OPEX_BASE;
  const isProfitable = netProfit >= 0;
  const isAtGoal = activeStores >= REGIONAL_GOAL_STORES;
  const progressPct = Math.min(100, (activeStores / REGIONAL_GOAL_STORES) * 100);

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex flex-1 flex-col justify-start gap-5 lg:justify-center">
        {/* Encabezado */}
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#DDD6C7] pb-3.5">
          <div className="max-w-3xl">
            <p className="font-ledger text-sm font-semibold uppercase tracking-[0.14em] text-[#0F7A4D]">
              09 / MODELO DE NEGOCIO Y UNIT ECONOMICS
            </p>
            <h2 className="mt-0.5 text-2xl font-bold leading-[1.12] tracking-tight text-[#141817] sm:text-3xl lg:text-[32px]">
              Un modelo comercial liviano que se financia desde el mes 1 y
              escala con alto margen.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AnimatedBorderTrigger
              as="button"
              theme="light"
              variant="brand"
              rounded="full"
              onClick={() => setActiveModal("canvas")}
              innerClassName="px-3.5 py-2 text-xs"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-[#0F7A4D]" />
              <span className="text-[#141817]">Canvas (9 bloques)</span>
            </AnimatedBorderTrigger>

            <AnimatedBorderTrigger
              as="button"
              theme="light"
              variant="alert"
              rounded="full"
              onClick={() => setActiveModal("risks")}
              innerClassName="px-3.5 py-2 text-xs"
            >
              <ShieldAlert className="h-3.5 w-3.5 text-[#C83E2B]" />
              <span className="text-[#141817]">Riesgos y Mitigación</span>
            </AnimatedBorderTrigger>

            <AnimatedBorderTrigger
              as="button"
              theme="light"
              variant="brand"
              rounded="full"
              onClick={() => setActiveStores(7)}
              innerClassName="px-3.5 py-2 text-xs"
            >
              <BriefcaseBusiness className="h-3.5 w-3.5 text-[#0F7A4D]" />
              <span className="font-ledger font-bold text-[#0F7A4D]">
                EQUILIBRIO: 7–8
              </span>
            </AnimatedBorderTrigger>
          </div>
        </div>

        {/* Cuerpo principal: Unit Economics (Izq 6 cols) + Simulador Tarapacá (Der 6 cols) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Columna Izquierda: 4 tarjetas compactas con hover explicativo */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-6">
            {UNIT_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const isRevealed = beat >= card.beatRequired;
              const figureColor =
                card.tone === "brand"
                  ? "text-[#0F7A4D]"
                  : card.tone === "bronze"
                    ? "text-[#8A5D12]"
                    : "text-[#141817]";

              return (
                <motion.div
                  key={card.id}
                  initial={false}
                  animate={{
                    opacity: isRevealed ? 1 : 0.14,
                    y: isRevealed ? 0 : 12,
                  }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex"
                >
                  <InfoTooltip
                    theme="light"
                    align={idx % 2 === 0 ? "left" : "right"}
                    position={idx < 2 ? "bottom" : "top"}
                    badge="UNIT ECONOMICS"
                    title={card.tooltipTitle}
                    description={card.tooltipDescription}
                    source={card.source}
                    className="w-full"
                  >
                    <div className="flex h-full w-full flex-col justify-between rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-5 text-left transition-colors hover:border-[#0F7A4D]">
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DDD6C7] bg-[#F6F2E9] text-[#0F7A4D]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <AnimatedInfoIcon
                            theme="light"
                            variant="brand"
                            as="span"
                          />
                        </div>
                        <p className="mt-3 text-sm font-bold text-[#141817]">
                          {card.title}
                        </p>
                        <p
                          className={`font-ledger mt-1 text-2xl font-bold tracking-tight ${figureColor}`}
                        >
                          {card.figure}
                        </p>
                      </div>
                      <p className="mt-2 text-[15px] font-medium leading-snug text-[#2E3835]">
                        {card.summary}
                      </p>
                    </div>
                  </InfoTooltip>
                </motion.div>
              );
            })}
          </div>

          {/* Columna Derecha: Simulador Interactivo de Escala en Tarapacá (Beat >= 3) */}
          <motion.div
            initial={false}
            animate={{
              opacity: beat >= 3 ? 1 : 0.16,
              y: beat >= 3 ? 0 : 12,
            }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#DDD6C7] bg-[#FFFFFF] p-6 lg:col-span-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#B98224]">
                  SIMULADOR DE ESCALA · TARAPACÁ
                </span>
                <span className="font-ledger text-sm font-bold text-[#141817]">
                  {activeStores} {activeStores === 1 ? "local" : "locales"}
                </span>
              </div>

              {/* 3 Botones de atajo rápido */}
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {SCALE_PRESETS.map((preset) => {
                  const isSelected = activeStores === preset.stores;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setActiveStores(preset.stores)}
                      className={`rounded-lg border px-3 py-2 text-left transition-all ${
                        isSelected
                          ? "border-[#141817] bg-[#141817] text-[#F6F2E9]"
                          : "border-[#DDD6C7] bg-[#F6F2E9] text-[#141817] hover:border-[#0F7A4D]"
                      }`}
                    >
                      <p className="font-ledger text-sm font-bold leading-none">
                        {preset.label}
                      </p>
                      <p
                        className={`mt-1 truncate text-xs font-semibold leading-none ${
                          isSelected ? "text-[#E8C57B]" : "text-[#2E3835]"
                        }`}
                      >
                        {preset.tag}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Slider de 1 a 150 locales */}
              <div data-no-swipe="true" className="mt-4">
                <input
                  type="range"
                  min={1}
                  max={150}
                  step={1}
                  value={activeStores}
                  onChange={(e) => setActiveStores(Number(e.target.value))}
                  aria-label="Cantidad de almacenes activos en Tarapacá"
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#DDD6C7] accent-[#0F7A4D]"
                />
                <div className="font-ledger mt-1 flex justify-between text-xs font-semibold text-[#2E3835]">
                  <span>1 local</span>
                  <span>Equilibrio (7)</span>
                  <span>Meta (100)</span>
                  <span>150</span>
                </div>
              </div>

              {/* Desglose financiero en vivo */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-[#DDD6C7] bg-[#F6F2E9] p-3.5">
                  <p className="font-ledger text-xs font-bold uppercase text-[#2E3835]">
                    INGRESO MENSUAL (MRR)
                  </p>
                  <motion.p
                    key={mrr}
                    initial={{ opacity: 0.45 }}
                    animate={{ opacity: 1 }}
                    className="font-ledger mt-1 break-words text-xl font-bold text-[#141817]"
                  >
                    {formatClp(mrr)}
                  </motion.p>
                  <p className="font-ledger text-xs font-medium text-[#2E3835]">
                    {activeStores} × $29.900
                  </p>
                </div>

                <div className="rounded-lg border border-[#DDD6C7] bg-[#F6F2E9] p-3.5">
                  <p className="font-ledger text-xs font-bold uppercase text-[#2E3835]">
                    COSTO OPERATIVO BASE
                  </p>
                  <p className="font-ledger mt-1 break-words text-xl font-bold text-[#2E3835]">
                    -{formatClp(OPEX_BASE)}
                  </p>
                  <p className="font-ledger text-xs font-medium text-[#2E3835]">
                    Fijo mensual liviano
                  </p>
                </div>
              </div>
            </div>

            {/* Utilidad Neta Mensual destacada + Barra de progreso */}
            <div
              className={`mt-4 rounded-xl border p-4 transition-colors ${
                isProfitable
                  ? "border-[#0F7A4D] bg-[#0F7A4D] text-[#F6F2E9]"
                  : "border-[#C83E2B] bg-[#C83E2B]/12 text-[#141817]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-ledger text-xs font-bold uppercase tracking-wider ${
                    isProfitable ? "text-[#F6F2E9]" : "text-[#C83E2B]"
                  }`}
                >
                  UTILIDAD NETA MENSUAL
                </span>
                {isAtGoal && (
                  <span className="font-ledger inline-flex items-center gap-1 rounded bg-[#0B1F1B]/45 px-2.5 py-0.5 text-xs font-bold text-[#E8C57B]">
                    <TrendingUp className="h-3.5 w-3.5" />
                    META &gt;$2,7M/MES
                  </span>
                )}
              </div>

              <motion.p
                key={netProfit}
                initial={{ opacity: 0.4, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className={`font-ledger mt-1 break-words text-2xl font-bold tracking-tight sm:text-3xl ${
                  isProfitable ? "text-[#F6F2E9]" : "text-[#C83E2B]"
                }`}
              >
                {isProfitable ? `+${formatClp(netProfit)}` : formatClp(netProfit)}
                <span className="ml-1.5 text-base font-semibold">/mes</span>
              </motion.p>

              {/* Barra de progreso hacia meta 100 locales */}
              <div className="mt-3 space-y-1">
                <div
                  className={`h-2.5 w-full overflow-hidden rounded-full ${
                    isProfitable ? "bg-[#0B1F1B]/45" : "bg-[#DDD6C7]"
                  }`}
                >
                  <motion.div
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.3 }}
                    className={`h-full rounded-full ${
                      isProfitable ? "bg-[#E8C57B]" : "bg-[#C83E2B]"
                    }`}
                  />
                </div>
                <div
                  className={`font-ledger flex justify-between text-xs font-semibold ${
                    isProfitable ? "text-[#F6F2E9]" : "text-[#2E3835]"
                  }`}
                >
                  <span>Progreso Meta Tarapacá (100 locales)</span>
                  <span>{Math.round(progressPct)}%</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Pie discreto */}
      <div className="mt-4 flex shrink-0 items-center justify-between border-t border-[#DDD6C7] pt-3 text-xs font-medium text-[#384541] md:text-[13px]">
        <span>TuAlmacen.cl · Modelo recurrente de alto margen</span>
        <span className="font-ledger">
          TARIFA ESTÁNDAR $29.900 · PIONEROS $14.990 (10–20 LOCALES)
        </span>
      </div>

      {/* Modales en Portal: Canvas (9 bloques) y Riesgos y Mitigación */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {activeModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                onClick={() => setActiveModal(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061411]/82 p-6 backdrop-blur-md md:p-10"
              >
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  role="dialog"
                  aria-modal="true"
                  aria-label={
                    activeModal === "canvas"
                      ? "Business Model Canvas de TuAlmacen.cl"
                      : "Riesgos y Mitigación de TuAlmacen.cl"
                  }
                  className={`max-h-[88dvh] w-full overflow-y-auto rounded-2xl border-2 bg-[#F6F2E9] p-5 text-[#141817] shadow-[0_24px_60px_rgba(0,0,0,0.58)] sm:p-7 ${
                    activeModal === "canvas"
                      ? "max-w-4xl border-[#0F7A4D]"
                      : "max-w-2xl border-[#C83E2B]"
                  }`}
                >
                  {activeModal === "canvas" ? (
                    <>
                      <div className="flex items-start justify-between gap-3 border-b border-[#DDD6C7] pb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#0F7A4D]/40 bg-[#0F7A4D]/12 text-[#0F7A4D]">
                            <LayoutGrid className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#0F7A4D]">
                              BUSINESS MODEL CANVAS · TUALMACEN.CL
                            </p>
                            <h3 className="text-xl font-bold text-[#141817]">
                              Los 9 Bloques del Modelo Comercial
                            </h3>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveModal(null)}
                          aria-label="Cerrar Canvas"
                          className="rounded-md p-1.5 text-[#2E3835] transition-colors hover:bg-[#FFFFFF] hover:text-[#141817]"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {CANVAS_BLOCKS.map((block) => (
                          <div
                            key={block.code}
                            className={`rounded-xl border p-4 ${
                              block.highlight
                                ? "border-[#0F7A4D] bg-[#FFFFFF] shadow-[0_6px_18px_rgba(15,122,77,0.08)]"
                                : "border-[#DDD6C7] bg-[#FFFFFF]"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-ledger text-xs font-bold text-[#0F7A4D]">
                                {block.code}
                              </span>
                              {block.highlight && (
                                <span className="font-ledger rounded bg-[#0F7A4D]/12 px-1.5 py-0.5 text-[10px] font-bold text-[#0F7A4D]">
                                  CLAVE
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-sm font-bold text-[#141817]">
                              {block.title}
                            </p>
                            <p className="mt-1 text-sm font-medium leading-snug text-[#2E3835]">
                              {block.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start justify-between gap-3 border-b border-[#DDD6C7] pb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C83E2B]/40 bg-[#C83E2B]/12 text-[#C83E2B]">
                            <ShieldAlert className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#C83E2B]">
                              GESTIÓN DE RIESGOS COMERCIALES
                            </p>
                            <h3 className="text-xl font-bold text-[#141817]">
                              3 Riesgos Principales y Mitigación Concreta
                            </h3>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveModal(null)}
                          aria-label="Cerrar Riesgos"
                          className="rounded-md p-1.5 text-[#2E3835] transition-colors hover:bg-[#FFFFFF] hover:text-[#141817]"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="mt-4 space-y-3">
                        {RISK_MITIGATIONS.map((item) => (
                          <div
                            key={item.code}
                            className="rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-4"
                          >
                            <p className="font-ledger text-xs font-bold uppercase tracking-wider text-[#C83E2B]">
                              RIESGO {item.code} · {item.risk}
                            </p>
                            <p className="mt-1.5 text-[15px] font-semibold leading-snug text-[#141817]">
                              <span className="text-[#0F7A4D]">Mitigación:</span>{" "}
                              {item.mitigation}
                            </p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  <div className="mt-5 flex justify-end border-t border-[#DDD6C7] pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="rounded-md border border-[#0F7A4D] bg-[#0F7A4D] px-4 py-2 text-sm font-bold text-[#F6F2E9] hover:bg-[#0B633E]"
                    >
                      Volver al Modelo
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
