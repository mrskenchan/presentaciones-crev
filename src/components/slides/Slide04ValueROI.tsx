"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  HeartHandshake,
  Leaf,
  Scale,
  ShieldCheck,
  TrendingDown,
} from "lucide-react";
import {
  AnimatedBorderTrigger,
  AnimatedInfoIcon,
} from "@/components/AnimatedBorderTrigger";
import { InfoTooltip } from "@/components/InfoTooltip";
import { TRIPLE_IMPACT_DATA, UNIT_ECONOMICS_DATA } from "@/data/pitchData";
import type { SlideProps } from "@/types/deck";

const MONTHLY_FEE_CLP = UNIT_ECONOMICS_DATA.standardPlan.monthlyClp; // 29_900
const DAILY_FEE_CLP = Math.floor(MONTHLY_FEE_CLP / 30); // 996
const AVG_LEAKAGE_RATE = 0.04; // 4% promedio (rango 3% a 5%)

const STORE_PRESETS = [
  { id: "small", label: "Local Pequeño", salesLabel: "$3M/mes", salesClp: 3_000_000 },
  { id: "avg", label: "Almacén Promedio", salesLabel: "$5M/mes", salesClp: 5_000_000 },
  { id: "high", label: "Minimarket Alto Flujo", salesLabel: "$8M/mes", salesClp: 8_000_000 },
] as const;

function formatClp(value: number): string {
  return `$${Math.round(value).toLocaleString("es-CL")}`;
}

export function Slide04ValueROI({ beat }: SlideProps) {
  const [monthlySales, setMonthlySales] = useState<number>(5_000_000);
  const [activeImpact, setActiveImpact] = useState<"social" | "environmental" | null>(
    null
  );

  const estimatedLeak = Math.round(monthlySales * AVG_LEAKAGE_RATE);
  const netRecoverable = Math.max(0, estimatedLeak - MONTHLY_FEE_CLP);
  const roiMultiplier = estimatedLeak / MONTHLY_FEE_CLP;
  const roiFormatted = roiMultiplier.toFixed(1).replace(".", ",");

  const feeSharePct = Math.min(38, Math.max(8, (MONTHLY_FEE_CLP / estimatedLeak) * 100));

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex flex-1 flex-col justify-start gap-5 lg:justify-center">
        {/* Encabezado */}
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#DDD6C7] pb-3.5">
          <div className="max-w-3xl">
            <p className="font-ledger text-sm font-semibold uppercase tracking-[0.14em] text-[#0F7A4D]">
              04 / BALANZA DE RESCATE FINANCIERO
            </p>
            <h2 className="mt-1 text-2xl font-bold leading-[1.12] tracking-tight text-[#141817] sm:text-3xl lg:text-4xl xl:text-[38px]">
              TuAlmacen.cl se paga solo más de 5 veces al mes.
            </h2>
          </div>

          <InfoTooltip
            theme="light"
            align="right"
            position="bottom"
            badge="CÁLCULO CONSERVADOR"
            title="Basado en 4% de fuga promedio"
            description="El rango real de pérdida en almacenes sin control es de 3% a 5% mensual. Incluso frenando solo el promedio (4%), el retorno supera 5 veces el valor mensual."
            source="Modelo comercial TuAlmacen.cl sobre V Estudio de Mermas CCS–ALTO–UAI"
          >
            <AnimatedBorderTrigger
              as="span"
              theme="light"
              variant="brand"
              rounded="full"
              innerClassName="px-4 py-2"
            >
              <Scale className="h-4 w-4 text-[#0F7A4D]" />
              <span className="font-ledger text-sm font-bold text-[#0F7A4D]">
                RETORNO {roiFormatted}x
              </span>
              <AnimatedInfoIcon
                theme="light"
                variant="brand"
                as="span"
                className="h-7 w-7"
              />
            </AnimatedBorderTrigger>
          </InfoTooltip>
        </div>

        {/* Selector de tamaño del local + slider fino */}
        <div className="flex flex-col gap-3.5 rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {STORE_PRESETS.map((preset) => {
              const isSelected = monthlySales === preset.salesClp;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setMonthlySales(preset.salesClp)}
                  className={`rounded-lg border px-3.5 py-2 text-left transition-all ${
                    isSelected
                      ? "border-[#141817] bg-[#141817] text-[#F6F2E9]"
                      : "border-[#DDD6C7] bg-[#F6F2E9] text-[#141817] hover:border-[#0F7A4D]"
                  }`}
                >
                  <p className="text-sm font-bold leading-none">{preset.label}</p>
                  <p
                    className={`font-ledger mt-1 text-xs font-semibold leading-none ${
                      isSelected ? "text-[#E8C57B]" : "text-[#2E3835]"
                    }`}
                  >
                    {preset.salesLabel}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Slider fino opcional */}
          <div
            data-no-swipe="true"
            className="flex min-w-[230px] flex-col gap-1.5 sm:w-72"
          >
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#2E3835]">Venta mensual simulada</span>
              <span className="font-ledger text-sm font-bold text-[#141817]">
                {formatClp(monthlySales)}
              </span>
            </div>
            <input
              type="range"
              min={2_000_000}
              max={12_000_000}
              step={500_000}
              value={monthlySales}
              onChange={(e) => setMonthlySales(Number(e.target.value))}
              aria-label="Simular venta mensual del almacén"
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#DDD6C7] accent-[#0F7A4D]"
            />
          </div>
        </div>

        {/* Centro: Balanza Financiera de 3 bloques */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-12">
          {/* Bloque 1: Pérdida hoy (Terracota) */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-between rounded-xl border border-[#C83E2B]/40 bg-[#FFFFFF] p-6 lg:col-span-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-ledger text-xs font-bold uppercase tracking-wider text-[#C83E2B]">
                HOY PIERDES (4% PROM.)
              </span>
              <TrendingDown className="h-5 w-5 text-[#C83E2B]" />
            </div>

            <div className="my-3">
              <motion.p
                key={estimatedLeak}
                initial={{ opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="font-ledger text-3xl font-bold tracking-tight text-[#C83E2B] sm:text-4xl"
              >
                -{formatClp(estimatedLeak)}
              </motion.p>
              <p className="mt-1.5 text-[15px] font-medium leading-snug text-[#2E3835]">
                fuga mensual estimada en merma y caja
              </p>
            </div>

            <div className="flex items-center gap-1.5 border-t border-[#E9E3D6] pt-3 text-sm font-bold text-[#C83E2B]">
              <ArrowDownRight className="h-4 w-4" />
              <span className="font-ledger">
                -{formatClp(estimatedLeak * 12)} al año
              </span>
            </div>
          </motion.div>

          {/* Bloque 2: Inversión TuAlmacen.cl */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col justify-between rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-6 lg:col-span-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-ledger text-xs font-bold uppercase tracking-wider text-[#2E3835]">
                INVERSIÓN MENSUAL
              </span>
              <ShieldCheck className="h-5 w-5 text-[#0F7A4D]" />
            </div>

            <div className="my-3">
              <p className="font-ledger text-3xl font-bold tracking-tight text-[#141817]">
                {formatClp(MONTHLY_FEE_CLP)}
              </p>
              <p className="font-ledger mt-1.5 text-sm font-bold text-[#0F7A4D]">
                ${DAILY_FEE_CLP} diarios · tarifa fija
              </p>
            </div>

            <div className="border-t border-[#E9E3D6] pt-3 text-[15px] font-medium text-[#2E3835]">
              <span className="font-ledger font-bold text-[#141817]">
                $0 en equipos nuevos
              </span>
            </div>
          </motion.div>

          {/* Bloque 3: Dinero recuperable neto + Multiplicador (Beat >= 2) */}
          <motion.div
            initial={false}
            animate={{
              opacity: beat >= 2 ? 1 : 0.16,
              y: beat >= 2 ? 0 : 10,
            }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-xl border border-[#0F7A4D] bg-[#0F7A4D] p-6 text-[#F6F2E9] lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-ledger text-xs font-bold uppercase tracking-wider text-[#F6F2E9]">
                DINERO RECUPERABLE NETO / MES
              </span>
              <span className="font-ledger rounded border border-[#E8C57B]/60 bg-[#0B1F1B]/45 px-3 py-1 text-xs font-bold text-[#E8C57B]">
                Retorno {roiFormatted}x
              </span>
            </div>

            <div className="my-2.5">
              <motion.p
                key={netRecoverable}
                initial={{ opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="font-ledger text-4xl font-bold tracking-tight text-[#F6F2E9]"
              >
                +{formatClp(netRecoverable)}
              </motion.p>
              <p className="mt-1.5 text-[15px] font-medium leading-snug text-[#F6F2E9]">
                vuelve directo al bolsillo del dueño cada mes
              </p>
            </div>

            {/* Barra de balanza visual: Inversión vs Rescate */}
            <div className="space-y-1.5 border-t border-[#F6F2E9]/25 pt-3">
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#0B1F1B]/45">
                <motion.div
                  animate={{ width: `${feeSharePct}%` }}
                  transition={{ duration: 0.35 }}
                  className="h-full bg-[#E8C57B]"
                  title="Inversión mensual TuAlmacen.cl"
                />
                <div className="h-full flex-1 bg-[#7CE0B1]" />
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#F6F2E9]">
                <span className="font-ledger">Cuota ($29.900)</span>
                <span className="font-ledger inline-flex items-center gap-0.5 font-bold">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  +{formatClp(netRecoverable * 12)} / año
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Franja inferior interactiva: Triple Impacto (Beat >= 3) */}
        <motion.div
          initial={false}
          animate={{
            opacity: beat >= 3 ? 1 : 0.16,
            y: beat >= 3 ? 0 : 8,
          }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-2.5 border-t border-[#DDD6C7] pt-3.5"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div
              role="button"
              tabIndex={0}
              onClick={() =>
                setActiveImpact((prev) => (prev === "social" ? null : "social"))
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveImpact((prev) =>
                    prev === "social" ? null : "social"
                  );
                }
              }}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                activeImpact === "social"
                  ? "border-[#0F7A4D] bg-[#FFFFFF]"
                  : "border-[#DDD6C7] bg-[#FFFFFF] hover:border-[#0F7A4D]"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F7A4D]/14 text-[#0F7A4D]">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-[#141817]">
                      Impacto Social
                    </p>
                    <span onClick={(e) => e.stopPropagation()}>
                      <InfoTooltip
                        theme="light"
                        align="left"
                        position="top"
                        badge="AGENDA 2030"
                        title="Alineación ODS 8 y ODS 9"
                        description="ODS 8: Trabajo decente y crecimiento económico · ODS 9: Industria, innovación e infraestructura."
                        source="Objetivos de Desarrollo Sostenible (ONU)"
                      >
                        <span className="inline-flex items-center gap-1">
                          <span className="font-ledger rounded border border-[#0F7A4D]/40 bg-[#0F7A4D]/10 px-1.5 py-0.5 text-[11px] font-bold text-[#0F7A4D]">
                            ODS 8
                          </span>
                          <span className="font-ledger rounded border border-[#B98224]/45 bg-[#B98224]/12 px-1.5 py-0.5 text-[11px] font-bold text-[#8A5D12]">
                            ODS 9
                          </span>
                        </span>
                      </InfoTooltip>
                    </span>
                  </div>
                  <p className="text-[15px] font-medium leading-snug text-[#2E3835]">
                    Elimina el miedo tecnológico y democratiza herramientas
                    profesionales.
                  </p>
                </div>
              </div>
              <AnimatedBorderTrigger
                as="span"
                theme="light"
                variant="brand"
                rounded="full"
                className="shrink-0"
                innerClassName="px-3.5 py-1.5 text-xs"
              >
                <span className="font-ledger font-bold text-[#0F7A4D]">
                  {activeImpact === "social" ? "OCULTAR" : "VER +"}
                </span>
              </AnimatedBorderTrigger>
            </div>

            <div
              role="button"
              tabIndex={0}
              onClick={() =>
                setActiveImpact((prev) =>
                  prev === "environmental" ? null : "environmental"
                )
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveImpact((prev) =>
                    prev === "environmental" ? null : "environmental"
                  );
                }
              }}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                activeImpact === "environmental"
                  ? "border-[#0F7A4D] bg-[#FFFFFF]"
                  : "border-[#DDD6C7] bg-[#FFFFFF] hover:border-[#0F7A4D]"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F7A4D]/14 text-[#0F7A4D]">
                  <Leaf className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-[#141817]">
                      Impacto Ambiental
                    </p>
                    <span onClick={(e) => e.stopPropagation()}>
                      <InfoTooltip
                        theme="light"
                        align="left"
                        position="top"
                        badge="AGENDA 2030"
                        title="Alineación ODS 12"
                        description="ODS 12: Producción y consumo responsables: menos mermas y cero papel."
                        source="Objetivos de Desarrollo Sostenible (ONU)"
                      >
                        <span className="font-ledger rounded border border-[#0F7A4D]/40 bg-[#0F7A4D]/10 px-1.5 py-0.5 text-[11px] font-bold text-[#0F7A4D]">
                          ODS 12
                        </span>
                      </InfoTooltip>
                    </span>
                  </div>
                  <p className="text-[15px] font-medium leading-snug text-[#2E3835]">
                    Política cero papel; reemplaza los cuadernos de ventas y
                    fiados.
                  </p>
                </div>
              </div>
              <AnimatedBorderTrigger
                as="span"
                theme="light"
                variant="brand"
                rounded="full"
                className="shrink-0"
                innerClassName="px-3.5 py-1.5 text-xs"
              >
                <span className="font-ledger font-bold text-[#0F7A4D]">
                  {activeImpact === "environmental" ? "OCULTAR" : "VER +"}
                </span>
              </AnimatedBorderTrigger>
            </div>
          </div>

          <AnimatePresence>
            {activeImpact && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.18 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#0F7A4D]/35 bg-[#0F7A4D]/10 px-4 py-2.5 text-sm text-[#141817]">
                  <span className="font-semibold">
                    {activeImpact === "social"
                      ? TRIPLE_IMPACT_DATA.social.bullets[0]
                      : TRIPLE_IMPACT_DATA.environmental.bullets[0]}
                  </span>
                  <span className="font-ledger text-xs font-bold uppercase text-[#0F7A4D]">
                    TRIPLE IMPACTO TUALMACEN.CL
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Pie discreto */}
      <div className="mt-4 flex shrink-0 items-center justify-between border-t border-[#DDD6C7] pt-3 text-xs font-medium text-[#384541] md:text-[13px]">
        <span>TuAlmacen.cl · Tu Caja Protegida</span>
        <span className="font-ledger">
          TARIFA ESTÁNDAR $29.900/MES · MODELO CONSERVADOR 4% FUGA
        </span>
      </div>
    </div>
  );
}
