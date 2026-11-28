"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  BarChart3,
  Building2,
  CheckCircle2,
  Flame,
  Home,
  RotateCcw,
  ShieldCheck,
  Store,
  TrendingUp,
  Wallet,
} from "lucide-react";
import {
  AnimatedBorderTrigger,
  AnimatedInfoIcon,
} from "@/components/AnimatedBorderTrigger";
import { InfoTooltip } from "@/components/InfoTooltip";
import { PROBLEM_DATA } from "@/data/pitchData";
import type { SlideProps } from "@/types/deck";

type TabId = "magnitud" | "significado" | "fuentes";

const TABS: ReadonlyArray<{
  id: TabId;
  step: string;
  label: string;
  icon: typeof BarChart3;
}> = [
  {
    id: "magnitud",
    step: "01",
    label: "La Magnitud",
    icon: BarChart3,
  },
  {
    id: "significado",
    step: "02",
    label: "Qué Significa Esa Plata",
    icon: Wallet,
  },
  {
    id: "fuentes",
    step: "03",
    label: "Fuentes y Qué Resolvemos",
    icon: ShieldCheck,
  },
];

const TAB_ORDER: readonly TabId[] = ["magnitud", "significado", "fuentes"];

export function Slide02ProblemData({ beat }: SlideProps) {
  const [activeTab, setActiveTab] = useState<TabId>("magnitud");
  const [leakApplied, setLeakApplied] = useState(false);

  // Sincronizar pestaña activa con el avance por beats (sin bloquear clicks manuales)
  useEffect(() => {
    const idx = Math.max(0, Math.min(beat - 1, TAB_ORDER.length - 1));
    setActiveTab(TAB_ORDER[idx]);
  }, [beat]);

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex flex-1 flex-col justify-start gap-5 lg:justify-center">
        {/* Encabezado: Conclusión editorial */}
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#DDD6C7] pb-3.5">
          <div className="max-w-3xl">
            <p className="font-ledger text-sm font-semibold uppercase tracking-[0.14em] text-[#C83E2B]">
              02 / ¿CUÁNTO DINERO SE FUGA REALMENTE?
            </p>
            <h2 className="mt-1 text-2xl font-bold leading-[1.12] tracking-tight text-[#141817] sm:text-3xl lg:text-4xl xl:text-[38px]">
              El 81% de los almacenes pierde hasta toda su ganancia mensual sin
              verlo.
            </h2>
          </div>

          <InfoTooltip
            theme="light"
            align="right"
            position="bottom"
            badge="DATO BASE"
            title="146.000 almacenes en Chile"
            description="El 81% opera con lápiz y papel y el 53% funciona dentro del mismo hogar del propietario."
            source="Catastro comercio de barrio Chile / El Diario Inmobiliario 2026"
          >
            <AnimatedBorderTrigger
              as="span"
              theme="light"
              variant="brand"
              rounded="full"
              innerClassName="px-4 py-2"
            >
              <Store className="h-4 w-4 text-[#0F7A4D]" />
              <span className="font-ledger text-sm font-bold text-[#141817]">
                146.000 LOCALES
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

        {/* Selector de 3 pestañas grandes */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`group flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                  isActive
                    ? "border-[#141817] bg-[#141817] text-[#F6F2E9]"
                    : "border-[#DDD6C7] bg-[#FFFFFF] text-[#141817] hover:border-[#0F7A4D]"
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                    isActive
                      ? "border-[#0F7A4D] bg-[#0F7A4D] text-[#F6F2E9]"
                      : "border-[#DDD6C7] bg-[#F6F2E9] text-[#2E3835] group-hover:text-[#0F7A4D]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p
                    className={`font-ledger text-xs font-semibold uppercase tracking-wider ${
                      isActive ? "text-[#E8C57B]" : "text-[#2E3835]"
                    }`}
                  >
                    {tab.step}
                  </p>
                  <p className="truncate text-sm font-bold sm:text-[15px]">
                    {tab.label}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Área visual interactiva central */}
        <div className="flex min-h-0 items-center">
          <AnimatePresence mode="wait">
            {activeTab === "magnitud" && (
              <motion.div
                key="tab-magnitud"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid w-full grid-cols-1 gap-5 lg:grid-cols-12"
              >
                {/* Infografía comparativa de barras */}
                <div className="flex flex-col justify-between rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-6 lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-base font-bold text-[#141817]">
                      Comparación de pérdida sobre venta mensual
                    </p>
                    <span className="inline-flex items-center gap-2 font-ledger text-xs font-semibold text-[#2E3835]">
                      <AnimatedInfoIcon
                        theme="light"
                        variant="alert"
                        as="span"
                      />
                      <span>Pasa el cursor sobre las barras</span>
                    </span>
                  </div>

                  <div className="mt-5 space-y-5">
                    {/* Barra 1: Grandes Cadenas (texto US$ 177M/año fuera del tramo gris, sin recorte) */}
                    <InfoTooltip
                      theme="light"
                      align="left"
                      position="top"
                      badge="CCS · ALTO · UAI"
                      title="Desglose en grandes cadenas (1,14%)"
                      description="US$ 177 millones/año en pérdidas: 52% ocurre en sala de ventas y 16,8% por errores administrativos, incluso con cámaras y guardias."
                      source={PROBLEM_DATA.retailShrinkageBenchmark.source}
                      className="w-full"
                    >
                      <div className="w-full space-y-2 text-left">
                        <div className="flex items-baseline justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-[#2E3835]" />
                            <span className="text-[15px] font-bold text-[#141817]">
                              Grandes cadenas con cámaras y control
                            </span>
                          </div>
                          <span className="font-ledger text-lg font-bold text-[#2E3835]">
                            {PROBLEM_DATA.retailShrinkageBenchmark.pctLabel}
                          </span>
                        </div>
                        <div className="flex h-10 w-full items-center gap-3 overflow-hidden rounded-lg border border-[#DDD6C7] bg-[#F6F2E9] p-1.5 sm:h-12">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "22%" }}
                            transition={{
                              duration: 0.65,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="h-full shrink-0 rounded bg-[#4B5753]"
                          />
                          <span className="font-ledger hidden whitespace-nowrap text-sm font-bold text-[#1F2926] sm:inline">
                            US$ 177M/año
                          </span>
                        </div>
                        <p className="font-ledger text-xs font-bold text-[#1F2926] sm:hidden">
                          US$ 177M/año en grandes cadenas
                        </p>
                      </div>
                    </InfoTooltip>

                    {/* Barra 2: Almacén sin control (en móvil cifra limpia debajo; en sm+ una sola línea dentro) */}
                    <InfoTooltip
                      theme="light"
                      align="left"
                      position="bottom"
                      badge="FUGA REAL EN BARRIO"
                      title="Desglose en almacén sin control (3% a 5%)"
                      description="Al 52% en sala y 16,8% en errores se suman fiados anotados a medias, vencimientos sin alerta y compras sin cruce de caja."
                      source="Estimación TuAlmacen.cl sobre local promedio de $5.000.000/mes"
                      className="w-full"
                    >
                      <div className="w-full space-y-2 text-left">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-[#C83E2B]" />
                            <span className="text-[15px] font-bold text-[#141817]">
                              Almacén en cuaderno sin control
                            </span>
                          </div>
                          <div className="flex items-baseline gap-2.5">
                            <span className="font-ledger whitespace-nowrap text-xs font-semibold text-[#2E3835]">
                              Local de $5M/mes
                            </span>
                            <span className="font-ledger text-lg font-bold text-[#C83E2B]">
                              3% a 5%
                            </span>
                          </div>
                        </div>
                        <div className="flex h-10 w-full items-center overflow-hidden rounded-lg border border-[#C83E2B]/40 bg-[#C83E2B]/10 p-1.5 sm:h-12">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "86%" }}
                            transition={{
                              duration: 0.78,
                              delay: 0.12,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex h-full items-center rounded bg-[#C83E2B] px-3 sm:px-3.5"
                          >
                            <span className="font-ledger hidden whitespace-nowrap text-sm font-semibold text-[#F6F2E9] sm:inline">
                              -$150.000 a -$250.000 / mes
                            </span>
                          </motion.div>
                        </div>
                        <p className="font-ledger text-sm font-bold text-[#C83E2B] sm:hidden">
                          -$150.000 a -$250.000 / mes
                        </p>
                      </div>
                    </InfoTooltip>
                  </div>

                  {/* 4 micro-tarjetas inferiores ampliadas */}
                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#E9E3D6] pt-4 md:grid-cols-4">
                    {[
                      { tag: "52%", text: "Sala de venta" },
                      { tag: "16,8%", text: "Errores admin." },
                      { tag: "FIADOS", text: "Sin cobrar" },
                      { tag: "MERMA", text: "Vencimientos" },
                    ].map((item) => (
                      <div
                        key={item.text}
                        className="rounded-lg border border-[#DDD6C7] bg-[#F6F2E9] px-3 py-2.5"
                      >
                        <p className="font-ledger text-lg font-bold leading-tight text-[#C83E2B]">
                          {item.tag}
                        </p>
                        <p className="mt-0.5 text-sm font-medium leading-snug text-[#2E3835]">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tarjeta lateral de síntesis numérica */}
                <div className="flex flex-col justify-between rounded-xl border border-[#C83E2B]/40 bg-[#FFFFFF] p-6 lg:col-span-4">
                  <div>
                    <span className="font-ledger rounded bg-[#C83E2B]/12 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C83E2B]">
                      LOCAL PROMEDIO ($5M/MES)
                    </span>
                    <p className="font-ledger mt-4 text-4xl font-bold tracking-tight text-[#C83E2B]">
                      -$250.000
                    </p>
                    <p className="mt-1.5 text-base font-bold text-[#141817]">
                      se escapan cada mes en silencio
                    </p>
                    <p className="mt-2.5 text-[15px] font-medium leading-snug text-[#2E3835]">
                      Hasta 4 veces más pérdida proporcional que una gran cadena
                      con control.
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#E9E3D6] pt-3.5">
                    <p className="font-ledger text-sm font-bold text-[#2E3835]">
                      Hasta -$3.000.000 CLP fugados al año.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "significado" && (
              <motion.div
                key="tab-significado"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid w-full grid-cols-1 gap-5 lg:grid-cols-12"
              >
                {/* Simulador de barra de utilidad neta */}
                <div className="flex flex-col justify-between rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-6 lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-base font-bold text-[#141817]">
                        Utilidad neta mensual real del almacén (3% a 7% de margen)
                      </p>
                      <p className="font-ledger mt-0.5 text-sm font-semibold text-[#2E3835]">
                        Rango libre mensual: $150.000 – $350.000 CLP
                      </p>
                    </div>

                    <AnimatedBorderTrigger
                      theme="light"
                      variant={leakApplied ? "brand" : "alert"}
                      rounded="lg"
                      onClick={() => setLeakApplied((prev) => !prev)}
                      innerClassName="px-4 py-2 text-sm"
                    >
                      {leakApplied ? (
                        <>
                          <RotateCcw className="h-4 w-4 text-[#0F7A4D]" />
                          <span className="text-[#141817]">
                            Restaurar utilidad
                          </span>
                        </>
                      ) : (
                        <>
                          <Flame className="h-4 w-4 text-[#C83E2B]" />
                          <span className="text-[#C83E2B]">
                            Aplicar fuga mensual
                          </span>
                        </>
                      )}
                    </AnimatedBorderTrigger>
                  </div>

                  {/* Barra visual consumida en terracota */}
                  <div className="my-5 space-y-3">
                    <div className="relative h-16 w-full overflow-hidden rounded-xl border border-[#DDD6C7] bg-[#0F7A4D]">
                      <motion.div
                        initial={false}
                        animate={{ width: leakApplied ? "78%" : "0%" }}
                        transition={{
                          duration: 0.72,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-y-0 left-0 flex items-center justify-center overflow-hidden bg-[#C83E2B]"
                      >
                        {leakApplied && (
                          <span className="font-ledger whitespace-nowrap px-3 text-sm font-bold text-[#F6F2E9]">
                            FUGA: -$150k a -$250k (50% a 100% del sueldo)
                          </span>
                        )}
                      </motion.div>

                      {!leakApplied && (
                        <div className="flex h-full w-full items-center justify-between px-4 text-[#F6F2E9]">
                          <span className="text-base font-bold">
                            Ganancia libre mensual del dueño
                          </span>
                          <span className="font-ledger text-lg font-bold">
                            $150.000 – $350.000
                          </span>
                        </div>
                      )}

                      {leakApplied && (
                        <div className="pointer-events-none flex h-full w-full items-center justify-end px-3">
                          <span className="font-ledger text-xs font-bold text-[#F6F2E9]">
                            Sobrevivencia
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-sm font-medium text-[#2E3835]">
                      <span className="font-ledger">0% utilidad</span>
                      <span className="font-ledger font-bold text-[#C83E2B]">
                        {leakApplied
                          ? "Pierde entre el 50% y el 100% de su ganancia libre"
                          : "Haz click en 'Aplicar fuga mensual' para ver el golpe real"}
                      </span>
                      <span className="font-ledger">100% utilidad</span>
                    </div>
                  </div>

                  {/* Consecuencias concretas */}
                  <div className="grid grid-cols-1 gap-3 border-t border-[#E9E3D6] pt-4 sm:grid-cols-3">
                    {PROBLEM_DATA.dramaticProfitImpact.consequences.map(
                      (item) => (
                        <div
                          key={item}
                          className="rounded-lg border border-[#DDD6C7] bg-[#F6F2E9] px-3.5 py-3 text-[15px] font-medium leading-snug text-[#141817]"
                        >
                          {item}
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Dato del hogar familiar (53%) */}
                <div className="flex flex-col justify-between rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-6 lg:col-span-4">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#C83E2B]/35 bg-[#C83E2B]/12 text-[#C83E2B]">
                      <Home className="h-5 w-5" />
                    </div>
                    <p className="font-ledger mt-4 text-4xl font-bold text-[#141817]">
                      53%
                    </p>
                    <p className="mt-1 text-base font-bold text-[#141817]">
                      opera en su propia casa
                    </p>
                    <p className="mt-2 text-[15px] font-medium leading-snug text-[#2E3835]">
                      Cuando la caja del almacén sangra, no cae un indicador: se
                      compromete directamente el sustento de la familia.
                    </p>
                  </div>

                  <p className="font-ledger mt-4 border-t border-[#E9E3D6] pt-3 text-xs font-medium text-[#384541]">
                    Fuente: Catastro comercio de barrio Chile
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === "fuentes" && (
              <motion.div
                key="tab-fuentes"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full flex-col gap-5"
              >
                {/* 3 Fuentes verificables */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-6">
                    <div className="flex items-center justify-between">
                      <Store className="h-5 w-5 text-[#0F7A4D]" />
                      <span className="font-ledger text-xs font-bold uppercase text-[#2E3835]">
                        SII / SERCOTEC
                      </span>
                    </div>
                    <p className="font-ledger mt-3 text-2xl font-bold text-[#141817]">
                      146.000 locales
                    </p>
                    <p className="mt-1.5 text-[15px] font-medium leading-snug text-[#2E3835]">
                      81% aún en cuaderno y 53% instalado en el hogar del
                      propietario.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-6">
                    <div className="flex items-center justify-between">
                      <AlertTriangle className="h-5 w-5 text-[#C83E2B]" />
                      <span className="font-ledger text-xs font-bold uppercase text-[#2E3835]">
                        CCS · ALTO · UAI
                      </span>
                    </div>
                    <p className="font-ledger mt-3 text-2xl font-bold text-[#C83E2B]">
                      US$ 177M / año
                    </p>
                    <p className="mt-1.5 text-[15px] font-medium leading-snug text-[#2E3835]">
                      V Estudio de Mermas: 1,14% de pérdida incluso en grandes
                      cadenas controladas.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-6">
                    <div className="flex items-center justify-between">
                      <TrendingUp className="h-5 w-5 text-[#0F7A4D]" />
                      <span className="font-ledger text-xs font-bold uppercase text-[#2E3835]">
                        DIARIO FINANCIERO
                      </span>
                    </div>
                    <p className="font-ledger mt-3 text-2xl font-bold text-[#0F7A4D]">
                      55% vendió más
                    </p>
                    <p className="mt-1.5 text-[15px] font-medium leading-snug text-[#2E3835]">
                      Almacenes que se digitalizaron vía programa Digitaliza tu
                      Almacén de Sercotec.
                    </p>
                  </div>
                </div>

                {/* Remate visual de solución */}
                <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-[#0F7A4D] bg-[#0F7A4D] px-6 py-5 text-[#F6F2E9] sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3.5">
                    <CheckCircle2 className="h-7 w-7 shrink-0 text-[#E8C57B]" />
                    <div>
                      <p className="font-ledger text-xs font-semibold uppercase tracking-[0.14em] text-[#D6E2DD]">
                        QUÉ RESOLVEMOS EN TUALMACEN.CL
                      </p>
                      <p className="mt-0.5 text-lg font-bold leading-snug sm:text-xl">
                        Resolvemos la quiebra silenciosa devolviendo ese margen
                        al dueño.
                      </p>
                    </div>
                  </div>
                  <span className="font-ledger shrink-0 rounded-md border border-[#F6F2E9]/35 bg-[#0B1F1B]/40 px-3.5 py-2 text-sm font-bold text-[#F6F2E9]">
                    +$150k a +$250k/mes
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Pie discreto */}
      <div className="mt-4 flex shrink-0 items-center justify-between border-t border-[#DDD6C7] pt-3 text-xs font-medium text-[#384541] md:text-[13px]">
        <span>TuAlmacen.cl · Tu Caja Protegida</span>
        <span className="font-ledger">
          FUENTES: SII / SERCOTEC · CCS–ALTO–UAI · DIARIO FINANCIERO
        </span>
      </div>
    </div>
  );
}
