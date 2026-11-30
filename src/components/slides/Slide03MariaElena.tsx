"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  BookOpen,
  Croissant,
  HardDrive,
  MapPin,
  Package,
  SearchX,
  ShoppingBasket,
  Store,
  TrendingUp,
  UserRound,
} from "lucide-react";
import { AnimatedInfoIcon } from "@/components/AnimatedBorderTrigger";
import { InfoTooltip } from "@/components/InfoTooltip";
import { ARCHETYPE_DATA, PROBLEM_DATA } from "@/data/pitchData";
import type { SlideProps } from "@/types/deck";

type ViewMode = "origin" | "scale";

const FRICTION_BUTTONS = [
  {
    id: "pos-barrier",
    title: "$2.000.000",
    subtitle: "Barrera de equipos POS",
    consequence:
      "Tiene $0 de capital ocioso para máquinas caras: esa plata es su mercadería para surtir el local.",
    badge: "BARRERA FINANCIERA",
    icon: HardDrive,
  },
  {
    id: "tech-panic",
    title: "Pánico tecnológico",
    subtitle: "Miedo frente a la fila",
    consequence:
      "Teme equivocarse, trabar el cobro con clientes esperando o borrar sus cuentas del día.",
    badge: "FRICCIÓN EMOCIONAL",
    icon: AlertCircle,
  },
  {
    id: "notebook-fiado",
    title: "Cuadernos de fiado",
    subtitle: "Cientos de productos",
    consequence:
      "Cero tiempo para digitar catálogos eternos: si el arranque depende de ella, abandona el Día 1.",
    badge: "CARGA OPERATIVA",
    icon: BookOpen,
  },
  {
    id: "no-google",
    title: "No busca en Google",
    subtitle: "Cero confianza en frío",
    consequence:
      "Desconfía de vendedores desconocidos en la puerta; solo escucha a su contador, proveedor o vecino.",
    badge: "CANAL DE CONFIANZA",
    icon: SearchX,
  },
] as const;

const SCALE_SEGMENTS = [
  {
    id: "almacenes",
    label: "Almacenes de barrio",
    note: "Venta diaria de alta frecuencia y fiado vecinal.",
    icon: Store,
  },
  {
    id: "minimarkets",
    label: "Minimarkets",
    note: "Cientos de productos y turnos rotativos en caja.",
    icon: ShoppingBasket,
  },
  {
    id: "provisiones",
    label: "Provisiones",
    note: "Abarrotes con margen ajustado y rotación crítica.",
    icon: Package,
  },
  {
    id: "panaderias",
    label: "Panaderías",
    note: "Hora punta intensa y merma diaria de producto fresco.",
    icon: Croissant,
  },
] as const;

export function Slide03MariaElena({ beat }: SlideProps) {
  const [mode, setMode] = useState<ViewMode>("origin");
  const [activeFrictionId, setActiveFrictionId] = useState<string>(
    FRICTION_BUTTONS[0].id
  );

  // Sincronizar switch con el avance por beats (Beat 1 = Origen, Beat 2 = Escala)
  useEffect(() => {
    setMode(beat >= 2 ? "scale" : "origin");
  }, [beat]);

  const activeFriction =
    FRICTION_BUTTONS.find((item) => item.id === activeFrictionId) ??
    FRICTION_BUTTONS[0];

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex flex-1 flex-col justify-start gap-5 lg:justify-center">
        {/* Encabezado */}
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#DDD6C7] pb-3.5">
          <div className="max-w-3xl">
            <p className="font-ledger text-sm font-semibold uppercase tracking-[0.14em] text-[#0F7A4D]">
              03 / DEL ROSTRO REAL A LA ESCALA NACIONAL
            </p>
            <h2 className="mt-1 text-2xl font-bold leading-[1.12] tracking-tight text-[#141817] sm:text-3xl lg:text-4xl xl:text-[38px]">
              Todo empezó con María Elena. Hoy representa a 146.000 negocios
              dejados fuera.
            </h2>
          </div>
        </div>

        {/* Selector Switch de gran formato */}
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Cambiar entre Origen y Escala"
            className="relative grid w-full max-w-2xl grid-cols-2 rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-1.5"
          >
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 360, damping: 32 }}
              className={`pointer-events-none absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-lg ${
                mode === "origin"
                  ? "left-1.5 bg-[#141817]"
                  : "left-[calc(50%+3px)] bg-[#0F7A4D]"
              }`}
            />

            <button
              type="button"
              role="tab"
              aria-selected={mode === "origin"}
              onClick={() => setMode("origin")}
              className={`relative z-10 flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2.5 text-center text-xs font-bold leading-tight transition-colors sm:gap-2 sm:px-4 sm:text-sm ${
                mode === "origin"
                  ? "text-[#F6F2E9]"
                  : "text-[#2E3835] hover:text-[#141817]"
              }`}
            >
              <UserRound className="hidden h-4 w-4 shrink-0 sm:block" />
              <span>El Origen: María Elena</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === "scale"}
              onClick={() => setMode("scale")}
              className={`relative z-10 flex items-center justify-center gap-1.5 rounded-lg px-2.5 py-2.5 text-center text-xs font-bold leading-tight transition-colors sm:gap-2 sm:px-4 sm:text-sm ${
                mode === "scale"
                  ? "text-[#F6F2E9]"
                  : "text-[#2E3835] hover:text-[#141817]"
              }`}
            >
              <Store className="hidden h-4 w-4 shrink-0 sm:block" />
              <span>La Escala: Todos los Almacenes</span>
            </button>
          </div>
        </div>

        {/* Contenido principal alternable */}
        <div className="flex min-h-0 items-center">
          <AnimatePresence mode="wait">
            {mode === "origin" ? (
              <motion.div
                key="view-origin"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="grid w-full grid-cols-1 gap-5 lg:grid-cols-12"
              >
                {/* Tarjeta iconográfica de perfil (sin foto genérica) */}
                <div className="flex flex-col justify-between rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-6 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-4">
                      <motion.div
                        layoutId="almacen-emblem"
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#0F7A4D]/35 bg-[#0F7A4D]/12 text-[#0F7A4D]"
                      >
                        <Store className="h-7 w-7" />
                      </motion.div>
                      <div>
                        <span className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#B98224]">
                          ARQUETIPO REAL DE TERRENO
                        </span>
                        <h3 className="text-xl font-bold text-[#141817]">
                          {ARCHETYPE_DATA.name}
                        </h3>
                        <p className="inline-flex items-center gap-1 text-sm font-medium text-[#2E3835]">
                          <MapPin className="h-3.5 w-3.5 text-[#0F7A4D]" />
                          {ARCHETYPE_DATA.role} · Tarapacá
                        </p>
                      </div>
                    </div>

                    {/* Ficha rápida de 3 datos concretos */}
                    <div className="mt-5 grid grid-cols-3 gap-2 border-y border-[#E9E3D6] py-3.5">
                      <div>
                        <p className="font-ledger text-xs font-semibold uppercase text-[#2E3835]">
                          CATÁLOGO
                        </p>
                        <p className="font-ledger mt-0.5 text-base font-bold text-[#141817]">
                          Cientos
                        </p>
                      </div>
                      <div>
                        <p className="font-ledger text-xs font-semibold uppercase text-[#2E3835]">
                          CAPITAL POS
                        </p>
                        <p className="font-ledger mt-0.5 text-base font-bold text-[#C83E2B]">
                          $0 CLP
                        </p>
                      </div>
                      <div>
                        <p className="font-ledger text-xs font-semibold uppercase text-[#2E3835]">
                          CAJA
                        </p>
                        <p className="font-ledger mt-0.5 text-base font-bold text-[#141817]">
                          Al peso
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Consecuencia activa seleccionada */}
                  <div className="mt-4 rounded-lg border border-[#C83E2B]/35 bg-[#C83E2B]/10 p-4">
                    <p className="font-ledger text-xs font-bold uppercase tracking-wider text-[#C83E2B]">
                      CONSECUENCIA REAL · {activeFriction.badge}
                    </p>
                    <p className="mt-1.5 text-[15px] font-medium leading-snug text-[#141817]">
                      {activeFriction.consequence}
                    </p>
                  </div>
                </div>

                {/* 4 Botones interactivos de fricción */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
                  {FRICTION_BUTTONS.map((friction) => {
                    const Icon = friction.icon;
                    const isSelected = activeFrictionId === friction.id;

                    return (
                      <button
                        key={friction.id}
                        type="button"
                        onMouseEnter={() => setActiveFrictionId(friction.id)}
                        onFocus={() => setActiveFrictionId(friction.id)}
                        onClick={() => setActiveFrictionId(friction.id)}
                        className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-all ${
                          isSelected
                            ? "border-[#C83E2B] bg-[#FFFFFF] shadow-[0_10px_26px_rgba(20,24,23,0.10)]"
                            : "border-[#DDD6C7] bg-[#FFFFFF] hover:border-[#C83E2B]"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
                              isSelected
                                ? "border-[#C83E2B] bg-[#C83E2B] text-[#F6F2E9]"
                                : "border-[#DDD6C7] bg-[#F6F2E9] text-[#C83E2B]"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <AnimatedInfoIcon
                            theme="light"
                            variant="alert"
                            as="span"
                          />
                        </div>

                        <div className="mt-4">
                          <p
                            className={`text-lg font-bold ${
                              friction.id === "pos-barrier"
                                ? "font-ledger text-[#C83E2B]"
                                : "text-[#141817]"
                            }`}
                          >
                            {friction.title}
                          </p>
                          <p className="mt-1 text-[15px] font-medium leading-snug text-[#2E3835]">
                            {friction.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="view-scale"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid w-full grid-cols-1 gap-5 lg:grid-cols-12"
              >
                {/* Bloque gigante 146.000 locales + Dato Sercotec 55% */}
                <div className="flex flex-col justify-between rounded-xl border border-[#0F7A4D] bg-[#FFFFFF] p-6 lg:col-span-5">
                  <div>
                    <div className="flex items-center gap-3">
                      <motion.div
                        layoutId="almacen-emblem"
                        className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F7A4D] text-[#F6F2E9]"
                      >
                        <Store className="h-6 w-6" />
                      </motion.div>
                      <span className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#0F7A4D]">
                        ESCALA NACIONAL CHILE
                      </span>
                    </div>

                    <p className="font-ledger mt-4 text-5xl font-bold tracking-tight text-[#141817]">
                      146.000
                    </p>
                    <p className="mt-1.5 text-base font-bold text-[#141817]">
                      locales en Chile comparten el mismo patrón
                    </p>
                  </div>

                  {/* Dato positivo Sercotec */}
                  <InfoTooltip
                    theme="light"
                    align="left"
                    position="top"
                    badge="SERCOTEC"
                    title="Digitaliza tu Almacén"
                    description={PROBLEM_DATA.digitalizationUpside.headline}
                    source={PROBLEM_DATA.digitalizationUpside.source}
                    className="mt-4 w-full"
                  >
                    <div className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#0F7A4D]/40 bg-[#0F7A4D]/10 px-4 py-3.5 text-left">
                      <div className="flex items-center gap-3">
                        <TrendingUp className="h-5 w-5 shrink-0 text-[#0F7A4D]" />
                        <div>
                          <p className="font-ledger text-lg font-bold text-[#0F7A4D]">
                            55% aumentó sus ventas
                          </p>
                          <p className="text-sm font-medium text-[#141817]">
                            al digitalizarse vía Sercotec
                          </p>
                        </div>
                      </div>
                      <AnimatedInfoIcon
                        theme="light"
                        variant="brand"
                        as="span"
                      />
                    </div>
                  </InfoTooltip>
                </div>

                {/* Grilla animada de los 4 rubros multiplicados */}
                <div className="grid grid-cols-2 gap-3.5 lg:col-span-7">
                  {SCALE_SEGMENTS.map((segment, idx) => {
                    const Icon = segment.icon;
                    return (
                      <motion.div
                        key={segment.id}
                        initial={{ opacity: 0, y: 14, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{
                          duration: 0.3,
                          delay: idx * 0.06,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex flex-col justify-between rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-5"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#0F7A4D]/30 bg-[#0F7A4D]/10 text-[#0F7A4D]">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="font-ledger text-xs font-bold text-[#B98224]">
                            RUBRO 0{idx + 1}
                          </span>
                        </div>

                        <div className="mt-4">
                          <h3 className="text-lg font-bold text-[#141817]">
                            {segment.label}
                          </h3>
                          <p className="mt-1 text-[15px] font-medium leading-snug text-[#2E3835]">
                            {segment.note}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Franja compacta Usuario vs. Cliente */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#DDD6C7] bg-[#FFFFFF] px-3.5 py-2">
            <span className="font-ledger text-xs font-bold uppercase tracking-wider text-[#0F7A4D]">
              Usa el sistema:
            </span>
            <span className="text-right text-sm font-semibold text-[#141817]">
              Dueño y vendedores en turno
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#DDD6C7] bg-[#FFFFFF] px-3.5 py-2">
            <span className="font-ledger text-xs font-bold uppercase tracking-wider text-[#B98224]">
              Decide la compra:
            </span>
            <span className="text-right text-sm font-semibold text-[#141817]">
              Propietario del local
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#DDD6C7] bg-[#FFFFFF] px-3.5 py-2">
            <span className="font-ledger text-xs font-bold uppercase tracking-wider text-[#141817]">
              Paga el servicio:
            </span>
            <span className="font-ledger text-right text-sm font-bold text-[#0F7A4D]">
              Caja del negocio ($29.900/mes)
            </span>
          </div>
        </div>
      </div>

      {/* Pie discreto */}
      <div className="mt-4 flex shrink-0 items-center justify-between border-t border-[#DDD6C7] pt-3 text-xs font-medium text-[#384541] md:text-[13px]">
        <span>TuAlmacen.cl · Tu Caja Protegida</span>
        <span className="font-ledger">
          {mode === "origin"
            ? "ORIGEN EN TERRENO · REGIÓN DE TARAPACÁ"
            : "146.000 LOCALES · 55% AUMENTÓ VENTAS (SERCOTEC)"}
        </span>
      </div>
    </div>
  );
}
