"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Filter,
  MapPin,
  ShieldCheck,
  Wallet,
  WifiOff,
  XCircle,
} from "lucide-react";
import { AnimatedInfoIcon } from "@/components/AnimatedBorderTrigger";
import { BENCHMARK_DATA, type BenchmarkCompetitor } from "@/data/pitchData";
import type { SlideProps } from "@/types/deck";

type FilterMode = "all" | "price" | "effort" | "leaders";
type CellTone = "positive" | "warning" | "negative";

interface CompactRowCells {
  investment: { text: string; tone: CellTone };
  monthly: { text: string; tone: CellTone };
  catalog: { text: string; tone: CellTone };
  offline: { text: string; tone: CellTone };
  support: { text: string; tone: CellTone };
}

const COMPACT_CELLS: Record<string, CompactRowCells> = {
  cuaderno: {
    investment: { text: "$0", tone: "positive" },
    monthly: { text: "$0 (-$250k fuga)", tone: "negative" },
    catalog: { text: "100% manual", tone: "negative" },
    offline: { text: "Sí", tone: "positive" },
    support: { text: "Sin soporte", tone: "negative" },
  },
  "pos-tradicional": {
    investment: { text: "~$2.000.000", tone: "negative" },
    monthly: { text: "Variable", tone: "warning" },
    catalog: { text: "Manual / extra", tone: "negative" },
    offline: { text: "Según equipo", tone: "warning" },
    support: { text: "Limitado / caro", tone: "negative" },
  },
  bsale: {
    investment: { text: "$0 (pide equipo)", tone: "warning" },
    monthly: { text: "~$93.493/mes", tone: "negative" },
    catalog: { text: "Autoserv. (30d)", tone: "negative" },
    offline: { text: "Limitado", tone: "warning" },
    support: { text: "Mesa remota", tone: "warning" },
  },
  haulmer: {
    investment: { text: "~$410.290 + IVA", tone: "negative" },
    monthly: { text: "Anual + perifér.", tone: "warning" },
    catalog: { text: "Autoservicio", tone: "negative" },
    offline: { text: "Según equipo", tone: "warning" },
    support: { text: "Remoto", tone: "warning" },
  },
  loyverse: {
    investment: { text: "Pide tablet", tone: "warning" },
    monthly: { text: "~$24.000/mes*", tone: "warning" },
    catalog: { text: "100% solo", tone: "negative" },
    offline: { text: "Parcial", tone: "warning" },
    support: { text: "Sin terreno CL", tone: "negative" },
  },
  tualmacen: {
    investment: { text: "$0 (su equipo)", tone: "positive" },
    monthly: { text: "$29.900 ($14.990)", tone: "positive" },
    catalog: { text: "Concierge Día 1", tone: "positive" },
    offline: { text: "100% siempre", tone: "positive" },
    support: { text: "Local Tarapacá", tone: "positive" },
  },
};

const FILTERS: ReadonlyArray<{ id: FilterMode; label: string }> = [
  { id: "all", label: "Ver Todos" },
  { id: "price", label: "Comparar Precio" },
  { id: "effort", label: "¿Quién hace el trabajo duro?" },
  { id: "leaders", label: "Solo TuAlmacen.cl vs. Líderes" },
];

const LEADERS_IDS = new Set(["bsale", "haulmer", "loyverse", "tualmacen"]);

function StatusIcon({ tone }: { tone: CellTone }) {
  if (tone === "positive") {
    return <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0F7A4D]" />;
  }
  if (tone === "warning") {
    return <AlertTriangle className="h-4 w-4 shrink-0 text-[#B98224]" />;
  }
  return <XCircle className="h-4 w-4 shrink-0 text-[#C83E2B]" />;
}

export function Slide07Benchmark({ beat }: SlideProps) {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [selectedId, setSelectedId] = useState<string>("tualmacen");

  const visibleRows: readonly BenchmarkCompetitor[] =
    filter === "leaders"
      ? BENCHMARK_DATA.filter((row) => LEADERS_IDS.has(row.id))
      : BENCHMARK_DATA;

  // En vista móvil/tablet (< lg), TuAlmacen.cl aparece destacada primero
  const mobileOrderedRows: readonly BenchmarkCompetitor[] = [
    ...visibleRows.filter((r) => r.isOurBrand),
    ...visibleRows.filter((r) => !r.isOurBrand),
  ];

  const activeCompetitor =
    BENCHMARK_DATA.find((c) => c.id === selectedId) ??
    BENCHMARK_DATA[BENCHMARK_DATA.length - 1];

  const isPriceColHighlighted = filter === "price";
  const isEffortColHighlighted = filter === "effort";

  const colDimClass = (col: "price" | "effort" | "other") => {
    if (filter === "price") {
      return col === "price" ? "opacity-100" : "opacity-35";
    }
    if (filter === "effort") {
      return col === "effort" ? "opacity-100" : "opacity-35";
    }
    return "opacity-100";
  };

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex flex-1 flex-col justify-start gap-4 lg:justify-center lg:gap-5">
        {/* Encabezado + Filtros interactivos */}
        <div className="flex flex-col gap-3 border-b border-[#DDD6C7] pb-3.5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="max-w-4xl">
              <p className="font-ledger text-sm font-semibold uppercase tracking-[0.14em] text-[#0F7A4D]">
                07 / BENCHMARK COMPETITIVO CHILE
              </p>
              <h2 className="mt-0.5 text-2xl font-bold leading-[1.12] tracking-tight text-[#141817] sm:text-3xl lg:text-[32px]">
                El mercado obliga a elegir entre perder plata en papel o pagar
                sistemas hechos para oficinas.
              </h2>
            </div>
          </div>

          {/* Barra de filtros en vivo */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 pr-1 text-xs font-bold text-[#2E3835]">
              <Filter className="h-3.5 w-3.5" />
              Ángulo:
            </span>
            {FILTERS.map((item) => {
              const isActive = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`rounded-md border px-3 py-1.5 text-xs font-bold transition-colors ${
                    isActive
                      ? "border-[#141817] bg-[#141817] text-[#F6F2E9]"
                      : "border-[#DDD6C7] bg-[#FFFFFF] text-[#2E3835] hover:border-[#0F7A4D] hover:text-[#141817]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* VISTA MÓVIL / TABLET (< lg): Tarjetas Comparativas Interactivas con TuAlmacen.cl primero */}
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:hidden">
          {mobileOrderedRows.map((row) => {
            const cells = COMPACT_CELLS[row.id];
            const isSelected = selectedId === row.id || row.isOurBrand;
            return (
              <div
                key={row.id}
                onClick={() => setSelectedId(row.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(row.id);
                  }
                }}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                  row.isOurBrand
                    ? "border-2 border-[#0F7A4D] bg-[#FFFFFF] shadow-[0_10px_24px_rgba(15,122,77,0.12)]"
                    : selectedId === row.id
                      ? "border-[#141817] bg-[#FFFFFF]"
                      : "border-[#DDD6C7] bg-[#FFFFFF]"
                }`}
              >
                <div>
                  {/* Cabecera de tarjeta */}
                  <div className="flex items-center justify-between gap-2 border-b border-[#E9E3D6] pb-2.5">
                    <div className="flex items-center gap-2">
                      {row.isOurBrand && (
                        <ShieldCheck className="h-5 w-5 shrink-0 text-[#0F7A4D]" />
                      )}
                      <h3
                        className={`text-base font-bold ${
                          row.isOurBrand ? "text-[#0F7A4D]" : "text-[#141817]"
                        }`}
                      >
                        {row.name}
                      </h3>
                    </div>
                    {row.isOurBrand && (
                      <span className="font-ledger shrink-0 rounded bg-[#0F7A4D] px-2 py-0.5 text-[10px] font-bold text-[#F6F2E9]">
                        RECOMENDADO
                      </span>
                    )}
                  </div>

                  {/* 5 criterios completos */}
                  <div className="mt-3 grid grid-cols-1 gap-2 text-xs">
                    <div
                      className={`flex items-center justify-between gap-2 ${colDimClass(
                        "price"
                      )}`}
                    >
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#2E3835]">
                        <Wallet className="h-3.5 w-3.5" />
                        Inversión Inicial
                      </span>
                      <span className="font-ledger inline-flex items-center gap-1 font-bold text-[#141817]">
                        <StatusIcon tone={cells.investment.tone} />
                        {cells.investment.text}
                      </span>
                    </div>

                    <div
                      className={`flex items-center justify-between gap-2 ${colDimClass(
                        "price"
                      )}`}
                    >
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#2E3835]">
                        <CalendarClock className="h-3.5 w-3.5" />
                        Costo Mensual
                      </span>
                      <span
                        className={`font-ledger inline-flex items-center gap-1 font-bold ${
                          cells.monthly.tone === "positive"
                            ? "text-[#0F7A4D]"
                            : cells.monthly.tone === "negative"
                              ? "text-[#C83E2B]"
                              : "text-[#141817]"
                        }`}
                      >
                        <StatusIcon tone={cells.monthly.tone} />
                        {cells.monthly.text}
                      </span>
                    </div>

                    <div
                      className={`flex items-center justify-between gap-2 ${colDimClass(
                        "effort"
                      )}`}
                    >
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#2E3835]">
                        <ClipboardList className="h-3.5 w-3.5" />
                        Carga de Inventario
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#141817]">
                        <StatusIcon tone={cells.catalog.tone} />
                        {cells.catalog.text}
                      </span>
                    </div>

                    <div
                      className={`flex items-center justify-between gap-2 ${colDimClass(
                        "other"
                      )}`}
                    >
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#2E3835]">
                        <WifiOff className="h-3.5 w-3.5" />
                        Sin Internet
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#141817]">
                        <StatusIcon tone={cells.offline.tone} />
                        {cells.offline.text}
                      </span>
                    </div>

                    <div
                      className={`flex items-center justify-between gap-2 ${colDimClass(
                        "effort"
                      )}`}
                    >
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#2E3835]">
                        <MapPin className="h-3.5 w-3.5" />
                        Acompañamiento Local
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#141817]">
                        <StatusIcon tone={cells.support.tone} />
                        {cells.support.text}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Veredicto Comercial de la tarjeta */}
                <div
                  className={`mt-3 rounded-lg border px-3 py-2.5 ${
                    row.isOurBrand
                      ? "border-[#0F7A4D] bg-[#0F7A4D] text-[#F6F2E9]"
                      : "border-[#E9E3D6] bg-[#F6F2E9] text-[#141817]"
                  }`}
                >
                  <p className="text-xs font-bold leading-snug">
                    {row.estimatedLeakageOrVerdict}
                  </p>
                  {isSelected && (
                    <p
                      className={`mt-1 text-xs font-medium leading-snug ${
                        row.isOurBrand ? "text-[#F6F2E9]" : "text-[#2E3835]"
                      }`}
                    >
                      {row.hoverDetail.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* VISTA ESCRITORIO (lg+): Matriz comparativa intacta + Veredicto Comercial fijo */}
        <div className="hidden lg:block">
          <div className="overflow-hidden rounded-xl border border-[#DDD6C7] bg-[#FFFFFF]">
            {/* Cabecera de columnas */}
            <div className="grid grid-cols-12 border-b border-[#DDD6C7] bg-[#F6F2E9] px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#2E3835]">
              <div className="col-span-3 flex items-center">Alternativa</div>
              <div
                className={`col-span-2 flex items-center gap-1.5 transition-opacity ${colDimClass(
                  "price"
                )} ${isPriceColHighlighted ? "text-[#0F7A4D]" : ""}`}
              >
                <Wallet className="h-3.5 w-3.5 shrink-0" />
                <span>Inv. Inicial</span>
              </div>
              <div
                className={`col-span-2 flex items-center gap-1.5 transition-opacity ${colDimClass(
                  "price"
                )} ${isPriceColHighlighted ? "text-[#0F7A4D]" : ""}`}
              >
                <CalendarClock className="h-3.5 w-3.5 shrink-0" />
                <span>Mensual</span>
              </div>
              <div
                className={`col-span-2 flex items-center gap-1.5 transition-opacity ${colDimClass(
                  "effort"
                )} ${isEffortColHighlighted ? "text-[#0F7A4D]" : ""}`}
              >
                <ClipboardList className="h-3.5 w-3.5 shrink-0" />
                <span>Inventario</span>
              </div>
              <div
                className={`col-span-1 flex items-center gap-1 transition-opacity ${colDimClass(
                  "other"
                )}`}
              >
                <WifiOff className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Sin red</span>
              </div>
              <div
                className={`col-span-2 flex items-center gap-1.5 transition-opacity ${colDimClass(
                  "effort"
                )} ${isEffortColHighlighted ? "text-[#0F7A4D]" : ""}`}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>Soporte Local</span>
              </div>
            </div>

            {/* Filas */}
            <div className="divide-y divide-[#E9E3D6]">
              {visibleRows.map((row) => {
                const cells = COMPACT_CELLS[row.id];
                const isSelected = selectedId === row.id;
                const isHiddenByBeat = row.isOurBrand && beat < 2;

                return (
                  <motion.div
                    key={row.id}
                    layout
                    initial={false}
                    animate={{
                      opacity: isHiddenByBeat ? 0.14 : 1,
                      y: isHiddenByBeat ? 6 : 0,
                    }}
                    transition={{ duration: 0.25 }}
                    onMouseEnter={() => setSelectedId(row.id)}
                    onClick={() => setSelectedId(row.id)}
                    className={`grid cursor-pointer grid-cols-12 items-center px-3.5 py-2.5 text-sm transition-colors ${
                      row.isOurBrand
                        ? "border-2 border-[#0F7A4D] bg-[#0F7A4D]/10 font-semibold"
                        : isSelected
                          ? "bg-[#F6F2E9]"
                          : "bg-[#FFFFFF] hover:bg-[#FAF8F3]"
                    }`}
                  >
                    <div className="col-span-3 flex items-center gap-2 pr-2">
                      {row.isOurBrand && (
                        <ShieldCheck className="h-4 w-4 shrink-0 text-[#0F7A4D]" />
                      )}
                      <span
                        className={`truncate text-sm ${
                          row.isOurBrand
                            ? "font-bold text-[#0F7A4D]"
                            : "font-bold text-[#141817]"
                        }`}
                      >
                        {row.name}
                      </span>
                    </div>

                    <div
                      className={`col-span-2 flex items-center gap-1.5 pr-1 transition-opacity ${colDimClass(
                        "price"
                      )}`}
                    >
                      <StatusIcon tone={cells.investment.tone} />
                      <span className="font-ledger truncate text-xs font-semibold text-[#141817]">
                        {cells.investment.text}
                      </span>
                    </div>

                    <div
                      className={`col-span-2 flex items-center gap-1.5 pr-1 transition-opacity ${colDimClass(
                        "price"
                      )}`}
                    >
                      <StatusIcon tone={cells.monthly.tone} />
                      <span
                        className={`font-ledger truncate text-xs font-bold ${
                          cells.monthly.tone === "positive"
                            ? "text-[#0F7A4D]"
                            : cells.monthly.tone === "negative"
                              ? "text-[#C83E2B]"
                              : "text-[#141817]"
                        }`}
                      >
                        {cells.monthly.text}
                      </span>
                    </div>

                    <div
                      className={`col-span-2 flex items-center gap-1.5 pr-1 transition-opacity ${colDimClass(
                        "effort"
                      )}`}
                    >
                      <StatusIcon tone={cells.catalog.tone} />
                      <span className="truncate text-xs font-medium text-[#141817]">
                        {cells.catalog.text}
                      </span>
                    </div>

                    <div
                      className={`col-span-1 flex items-center gap-1 pr-1 transition-opacity ${colDimClass(
                        "other"
                      )}`}
                    >
                      <StatusIcon tone={cells.offline.tone} />
                      <span className="truncate text-xs font-medium text-[#141817]">
                        {cells.offline.text}
                      </span>
                    </div>

                    <div
                      className={`col-span-2 flex items-center gap-1.5 transition-opacity ${colDimClass(
                        "effort"
                      )}`}
                    >
                      <StatusIcon tone={cells.support.tone} />
                      <span className="truncate text-xs font-medium text-[#141817]">
                        {cells.support.text}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Panel inferior fijo: Veredicto Comercial (Desktop lg+) */}
        <motion.div
          initial={false}
          animate={{ opacity: beat >= 3 || selectedId !== "tualmacen" ? 1 : 0.9 }}
          className={`hidden rounded-xl border px-5 py-3.5 transition-colors lg:block ${
            activeCompetitor.isOurBrand
              ? "border-[#0F7A4D] bg-[#0F7A4D] text-[#F6F2E9]"
              : "border-[#DDD6C7] bg-[#FFFFFF] text-[#141817]"
          }`}
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-start gap-3">
              <AnimatedInfoIcon
                theme={activeCompetitor.isOurBrand ? "dark" : "light"}
                variant={
                  activeCompetitor.verdictTone === "negative"
                    ? "alert"
                    : "brand"
                }
                as="span"
                className="mt-0.5"
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`font-ledger rounded px-2 py-0.5 text-xs font-bold uppercase tracking-wider ${
                      activeCompetitor.isOurBrand
                        ? "bg-[#0B1F1B]/45 text-[#E8C57B]"
                        : activeCompetitor.verdictTone === "negative"
                          ? "bg-[#C83E2B]/14 text-[#C83E2B]"
                          : "bg-[#B98224]/18 text-[#8A5D12]"
                    }`}
                  >
                    VEREDICTO · {activeCompetitor.name}
                  </span>
                  <span
                    className={`text-sm font-bold ${
                      activeCompetitor.isOurBrand
                        ? "text-[#F6F2E9]"
                        : "text-[#141817]"
                    }`}
                  >
                    {activeCompetitor.estimatedLeakageOrVerdict}
                  </span>
                </div>
                <p
                  className={`mt-1 text-[15px] font-medium leading-snug ${
                    activeCompetitor.isOurBrand
                      ? "text-[#F6F2E9]"
                      : "text-[#2E3835]"
                  }`}
                >
                  {activeCompetitor.hoverDetail.description}
                </p>
              </div>
            </div>

            <p
              className={`font-ledger shrink-0 text-xs font-medium sm:max-w-[260px] sm:text-right ${
                activeCompetitor.isOurBrand
                  ? "text-[#E8C57B]"
                  : "text-[#384541]"
              }`}
            >
              Fuente: {activeCompetitor.hoverDetail.source}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
