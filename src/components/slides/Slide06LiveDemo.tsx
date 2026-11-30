"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Film,
  FlaskConical,
  GitBranch,
  Globe,
  Loader2,
  Lock,
  Maximize2,
  Minimize2,
  MousePointerClick,
  PackageCheck,
  Plus,
  RefreshCw,
  ShieldCheck,
  Users,
  WifiOff,
  X,
} from "lucide-react";
import { AnimatedBorderTrigger } from "@/components/AnimatedBorderTrigger";
import type { SlideProps } from "@/types/deck";

type DemoViewMode = "live" | "hotspots" | "video";

const VERCEL_DEMO_URL = "https://ecommerce-aseo-flow.vercel.app/";
const LOCAL_MEDIA_MODE_DEFAULT: DemoViewMode = "live"; // "live" | "hotspots" | "video"

const HOTSPOTS = [
  {
    id: "hs-1",
    number: 1,
    title: "Registro en 2 toques",
    description: "Vende pan o bebida en segundos sin frenar la fila.",
    xPct: 24,
    yPct: 46,
    cardSide: "right" as const,
  },
  {
    id: "hs-2",
    number: 2,
    title: "Descuento automático de stock",
    description: "Elimina la ceguera de inventario y detecta robos hormiga.",
    xPct: 50,
    yPct: 73,
    cardSide: "top" as const,
  },
  {
    id: "hs-3",
    number: 3,
    title: "Control de fiados",
    description: "Adiós al cuaderno perdido; sabe exacto quién debe y cuánto.",
    xPct: 80,
    yPct: 68,
    cardSide: "left" as const,
  },
  {
    id: "hs-4",
    number: 4,
    title: "Indicador Caja Siempre Activa",
    description: "Sigue vendiendo aunque se caiga la señal del barrio.",
    xPct: 84,
    yPct: 16,
    cardSide: "left" as const,
  },
] as const;

const MOCK_PRODUCTS = [
  { id: "pan", name: "Marraqueta (1 kg)", price: 2_200, stock: 18 },
  { id: "bebida", name: "Bebida 1,5 L", price: 1_900, stock: 24 },
  { id: "leche", name: "Leche Entera 1 L", price: 1_250, stock: 14 },
  { id: "huevos", name: "Huevos (12 un.)", price: 3_600, stock: 9 },
] as const;

const DEMO_STEPS = [
  {
    step: "01",
    title: "Elegimos su producto más vendido",
    detail:
      "Tomamos su pan del día o la bebida que más rota en su propio mesón.",
    icon: PackageCheck,
  },
  {
    step: "02",
    title: "Registramos una venta real",
    detail:
      "Dos toques en pantalla: cobra, descuenta stock y cuadra la caja al instante.",
    icon: CheckCircle2,
  },
  {
    step: "03",
    title: "Cortamos señal y comprobamos que la caja no para",
    detail:
      "Sin internet en el barrio, sigue cobrando normal y cero clientes abandonan la fila.",
    icon: WifiOff,
  },
] as const;

const MODE_OPTIONS: ReadonlyArray<{
  id: DemoViewMode;
  label: string;
  icon: typeof Globe;
}> = [
  { id: "live", label: "Demo en Vivo", icon: Globe },
  { id: "hotspots", label: "Recorrido Guiado (Hotspots)", icon: MousePointerClick },
  { id: "video", label: "Video de Uso", icon: Film },
];

const EVOLUTION_LEARNINGS = [
  {
    axis: "Marca",
    from: "Aseo Flow",
    to: "TuAlmacen.cl (Tu Caja Protegida)",
  },
  {
    axis: "Precio",
    from: "Descartamos $2.000.000 pago único",
    to: "$29.900/mes ($14.990 pioneros)",
  },
  {
    axis: "Producto",
    from: "Descartamos App nativa iOS",
    to: "Caja web operativa sin internet + Onboarding Concierge",
  },
  {
    axis: "Ventas",
    from: "Descartamos puerta a puerta en frío",
    to: "Redes de Confianza (Contadores, ZOFRI, Sindicatos)",
  },
] as const;

const CERTAINTY_LEVELS = [
  {
    tag: "COMPROBADO HOY",
    tone: "brand" as const,
    text: "Demo operativa en vivo, costos base (~$205.000/mes) y benchmark real de precios en Chile.",
  },
  {
    tag: "ESTIMADO",
    tone: "bronze" as const,
    text: "Fugas del 3%–5% ($150k–$250k/mes), equilibrio en 7–8 locales y LTV ~$717k.",
  },
  {
    tag: "HIPÓTESIS A VALIDAR EN PILOTO",
    tone: "alert" as const,
    text: "Conversión real tras 14 días gratis, retención mensual (churn) y tasa de cierre vía aliados.",
  },
] as const;

export function Slide06LiveDemo({ beat }: SlideProps) {
  const [viewMode, setViewMode] = useState<DemoViewMode>(
    LOCAL_MEDIA_MODE_DEFAULT
  );
  const [iframeKey, setIframeKey] = useState(0);
  const [isIframeLoading, setIsIframeLoading] = useState(true);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [evolutionOpen, setEvolutionOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [activeHotspotId, setActiveHotspotId] = useState<string>(
    HOTSPOTS[0].id
  );
  const [captureMissing, setCaptureMissing] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);

  const [cartCounts, setCartCounts] = useState<Record<string, number>>({
    pan: 1,
    bebida: 1,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!evolutionOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        setEvolutionOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [evolutionOpen]);

  const handleAddProduct = (id: string) => {
    setCartCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const handleReloadIframe = () => {
    setIsIframeLoading(true);
    setIframeKey((k) => k + 1);
  };

  const handleSwitchMode = (mode: DemoViewMode) => {
    if (mode === "live" && viewMode !== "live") {
      setIsIframeLoading(true);
    }
    setViewMode(mode);
  };

  const activeHotspot =
    HOTSPOTS.find((hs) => hs.id === activeHotspotId) ?? HOTSPOTS[0];

  const mockTotal = MOCK_PRODUCTS.reduce(
    (sum, p) => sum + p.price * (cartCounts[p.id] ?? 0),
    0
  );

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex flex-1 flex-col justify-start gap-4 lg:justify-center lg:gap-5">
        {/* Encabezado (se compacta suavemente en modo teatro) */}
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#DDD6C7] pb-3">
          <div className="max-w-3xl">
            <p className="font-ledger text-sm font-semibold uppercase tracking-[0.14em] text-[#0F7A4D]">
              06 / DEMOSTRACIÓN IN-SITU EN EL MOSTRADOR
            </p>
            <h2 className="mt-0.5 text-2xl font-bold leading-[1.12] tracking-tight text-[#141817] sm:text-3xl lg:text-[32px]">
              En 5 minutos sobre el mesón, el dueño ve su propio negocio bajo
              control.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isTheaterMode && (
              <span className="font-ledger hidden items-center gap-1.5 rounded-md border border-[#B98224]/50 bg-[#B98224]/14 px-3 py-2 text-xs font-bold text-[#8A5D12] xl:inline-flex">
                <Clock className="h-4 w-4" />
                DEMO EN TERRENO · 5 MIN
              </span>
            )}

            <AnimatedBorderTrigger
              theme="light"
              variant="brand"
              rounded="full"
              onClick={() => setEvolutionOpen(true)}
              innerClassName="px-3.5 py-2 text-xs sm:text-sm"
            >
              <GitBranch className="h-4 w-4 text-[#0F7A4D]" />
              <span className="text-[#141817]">Evolución e Hipótesis</span>
            </AnimatedBorderTrigger>

            <AnimatedBorderTrigger
              theme="light"
              variant="brand"
              rounded="full"
              onClick={() => setIsTheaterMode((prev) => !prev)}
              innerClassName="px-4 py-2 text-xs sm:text-sm"
            >
              {isTheaterMode ? (
                <>
                  <Minimize2 className="h-4 w-4 text-[#0F7A4D]" />
                  <span className="text-[#141817]">Volver a vista dividida</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-4 w-4 text-[#0F7A4D]" />
                  <span className="text-[#0F7A4D]">Ampliar Demo</span>
                </>
              )}
            </AnimatedBorderTrigger>
          </div>
        </div>

        {/* Cuerpo principal: Visualizador Dual (8 cols o 12 en modo teatro) + 3 Pasos Demo In-Situ (4 cols) */}
        <div
          className={`grid min-h-0 flex-1 grid-cols-1 gap-5 ${
            isTheaterMode ? "lg:grid-cols-12" : "lg:grid-cols-12"
          }`}
        >
          {/* Marco de tablet / navegador interactivo */}
          <motion.div
            layout
            data-no-swipe="true"
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`flex min-h-0 flex-col overflow-hidden rounded-2xl border border-[#DDD6C7] bg-[#FFFFFF] shadow-[0_14px_34px_rgba(20,24,23,0.10)] ${
              isTheaterMode ? "lg:col-span-12" : "lg:col-span-8"
            }`}
          >
            {/* Barra superior del marco de navegador con marca limpia app.tualmacen.cl */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#DDD6C7] bg-[#F6F2E9] px-4 py-2.5">
              {/* Izquierda: Barra de dirección simulada con marca limpia */}
              <div className="flex items-center gap-2.5">
                <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C83E2B]/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#B98224]/75" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0F7A4D]/80" />
                </div>

                <div className="inline-flex items-center gap-2 rounded-lg border border-[#DDD6C7] bg-[#FFFFFF] px-3 py-1.5">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-[#0F7A4D]" />
                  <span className="font-ledger text-xs font-bold tracking-tight text-[#141817]">
                    app.tualmacen.cl · Caja en Vivo
                  </span>
                </div>
              </div>

              {/* Centro/Derecha: Switch de 3 modos con AnimatedBorderTrigger en el modo activo */}
              <div className="flex flex-wrap items-center gap-2">
                {MODE_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const isActive = viewMode === opt.id;
                  if (isActive) {
                    return (
                      <AnimatedBorderTrigger
                        key={opt.id}
                        theme="light"
                        variant="brand"
                        rounded="full"
                        onClick={() => handleSwitchMode(opt.id)}
                        innerClassName="px-3 py-1.5 text-xs"
                      >
                        <Icon className="h-3.5 w-3.5 text-[#0F7A4D]" />
                        <span className="text-[#0F7A4D]">{opt.label}</span>
                      </AnimatedBorderTrigger>
                    );
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSwitchMode(opt.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6C7] bg-[#FFFFFF] px-3 py-1.5 text-xs font-bold text-[#2E3835] transition-colors hover:border-[#0F7A4D] hover:text-[#141817]"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}

                {viewMode === "live" && (
                  <div className="flex items-center gap-1.5 border-l border-[#DDD6C7] pl-2">
                    <button
                      type="button"
                      onClick={handleReloadIframe}
                      title="Recargar demo en vivo"
                      aria-label="Recargar demo en vivo"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DDD6C7] bg-[#FFFFFF] text-[#141817] transition-colors hover:border-[#0F7A4D] hover:text-[#0F7A4D]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={VERCEL_DEMO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Abrir demo en pestaña nueva"
                      className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#0F7A4D] bg-[#0F7A4D] px-3 text-xs font-bold text-[#F6F2E9] transition-colors hover:bg-[#0B633E]"
                    >
                      <span className="hidden xl:inline">Abrir en pestaña</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Contenido del marco */}
            <div
              className={`relative flex-1 bg-[#FAF8F3] ${
                isTheaterMode
                  ? "h-[460px] sm:h-[520px] lg:h-[540px]"
                  : "h-[400px] sm:h-[460px] lg:h-[460px]"
              }`}
            >
              <AnimatePresence mode="wait">
                {/* MODO 1: DEMO EN VIVO (IFRAME VERCEL REAL) */}
                {viewMode === "live" && (
                  <motion.div
                    key="mode-live"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="relative h-full w-full"
                  >
                    <AnimatePresence>
                      {isIframeLoading && (
                        <motion.div
                          initial={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#F6F2E9]"
                        >
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#0F7A4D]/35 bg-[#FFFFFF] text-[#0F7A4D] shadow-sm">
                            <Loader2 className="h-6 w-6 animate-spin" />
                          </div>
                          <p className="text-base font-bold text-[#141817]">
                            Cargando TuAlmacen.cl en vivo...
                          </p>
                          <p className="font-ledger text-xs font-semibold text-[#2E3835]">
                            app.tualmacen.cl · Caja Mostrador
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <iframe
                      key={iframeKey}
                      src={VERCEL_DEMO_URL}
                      title="TuAlmacen.cl — Caja en Vivo"
                      onLoad={() => setIsIframeLoading(false)}
                      className="h-full w-full border-0 bg-[#FFFFFF]"
                      allow="fullscreen; clipboard-write"
                    />
                  </motion.div>
                )}

                {/* MODO 2: RECORRIDO GUIADO (4 HOTSPOTS CON BORDE GRADIENTE ANIMADO) */}
                {viewMode === "hotspots" && (
                  <motion.div
                    key="mode-hotspots"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="relative h-full w-full overflow-hidden p-4"
                  >
                    {!captureMissing ? (
                      <img
                        src="/media/captura-pos.png"
                        alt="Pantalla de caja TuAlmacen.cl"
                        onError={() => setCaptureMissing(true)}
                        className="h-full w-full rounded-xl border border-[#DDD6C7] object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-4">
                        <div className="flex items-center justify-between border-b border-[#E9E3D6] pb-2.5">
                          <div className="flex items-center gap-2">
                            <ShieldCheck className="h-4 w-4 text-[#0F7A4D]" />
                            <span className="text-sm font-bold text-[#141817]">
                              Caja Mostrador · Almacén María Elena
                            </span>
                          </div>
                          <span className="font-ledger inline-flex items-center gap-1.5 rounded-full border border-[#0F7A4D]/40 bg-[#0F7A4D]/14 px-3 py-1 text-xs font-bold text-[#0F7A4D]">
                            <span className="h-2 w-2 rounded-full bg-[#0F7A4D]" />
                            CAJA SIEMPRE ACTIVA
                          </span>
                        </div>

                        <div className="my-3 grid flex-1 grid-cols-12 gap-3">
                          <div className="col-span-7 grid grid-cols-2 gap-2.5">
                            {MOCK_PRODUCTS.map((prod) => {
                              const qty = cartCounts[prod.id] ?? 0;
                              const remaining = Math.max(0, prod.stock - qty);
                              return (
                                <button
                                  key={prod.id}
                                  type="button"
                                  onClick={() => handleAddProduct(prod.id)}
                                  className="flex flex-col justify-between rounded-lg border border-[#DDD6C7] bg-[#F6F2E9] p-3 text-left transition-colors hover:border-[#0F7A4D] hover:bg-[#FFFFFF]"
                                >
                                  <div className="flex items-start justify-between gap-1.5">
                                    <span className="text-sm font-bold text-[#141817]">
                                      {prod.name}
                                    </span>
                                    <AnimatedBorderTrigger
                                      as="span"
                                      theme="light"
                                      variant="brand"
                                      rounded="full"
                                      className="h-6 w-6 shrink-0"
                                      innerClassName="h-full w-full p-0"
                                    >
                                      <Plus className="h-3.5 w-3.5 text-[#0F7A4D]" />
                                    </AnimatedBorderTrigger>
                                  </div>
                                  <div className="mt-2.5 flex items-baseline justify-between">
                                    <span className="font-ledger text-sm font-bold text-[#0F7A4D]">
                                      ${prod.price.toLocaleString("es-CL")}
                                    </span>
                                    <span className="font-ledger text-xs font-semibold text-[#2E3835]">
                                      Stock: {remaining}
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>

                          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#DDD6C7] bg-[#FAF8F3] p-3.5">
                            <div>
                              <p className="font-ledger text-xs font-bold uppercase text-[#2E3835]">
                                VENTA EN CURSO
                              </p>
                              <p className="font-ledger mt-1 text-2xl font-bold text-[#141817]">
                                ${mockTotal.toLocaleString("es-CL")}
                              </p>
                            </div>

                            <div className="mt-2 rounded-md border border-[#B98224]/45 bg-[#B98224]/14 p-2.5">
                              <div className="flex items-center gap-1.5 text-xs font-bold text-[#8A5D12]">
                                <Users className="h-3.5 w-3.5" />
                                <span>FIADOS AL DÍA</span>
                              </div>
                              <p className="font-ledger mt-0.5 text-sm font-bold text-[#141817]">
                                Don Carlos · $8.400
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 4 Puntos Pulsantes con Borde Gradiente Animado */}
                    {HOTSPOTS.map((hs) => {
                      const isActive = activeHotspotId === hs.id;
                      const cardPositionClass =
                        hs.cardSide === "right"
                          ? "left-12 top-1/2 -translate-y-1/2"
                          : hs.cardSide === "left"
                            ? "right-12 top-1/2 -translate-y-1/2"
                            : "bottom-12 left-1/2 -translate-x-1/2";

                      return (
                        <div
                          key={hs.id}
                          style={{ left: `${hs.xPct}%`, top: `${hs.yPct}%` }}
                          className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                          onMouseEnter={() => setActiveHotspotId(hs.id)}
                        >
                          <button
                            type="button"
                            onClick={() => setActiveHotspotId(hs.id)}
                            aria-label={`${hs.number}. ${hs.title}`}
                            data-variant="brand"
                            data-theme="light"
                            className="animated-border-shell relative h-10 w-10 cursor-pointer items-center justify-center rounded-full shadow-md"
                          >
                            <span className="absolute -inset-1 animate-ping rounded-full bg-[#0F7A4D]/30" />
                            <span className="font-ledger relative flex h-full w-full items-center justify-center rounded-full bg-[#FFFFFF] text-sm font-bold text-[#0F7A4D]">
                              {hs.number}
                            </span>
                          </button>

                          <AnimatePresence>
                            {isActive && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.94 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.94 }}
                                transition={{ duration: 0.16 }}
                                className={`pointer-events-none absolute z-30 hidden w-72 rounded-xl border-2 border-[#0F7A4D] bg-[#0B1F1B] p-4 text-left text-[#F6F2E9] shadow-[0_18px_38px_rgba(4,12,10,0.58)] md:block ${cardPositionClass}`}
                              >
                                <p className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#E8C57B]">
                                  PUNTO 0{hs.number}
                                </p>
                                <p className="mt-1 text-base font-bold text-[#F6F2E9]">
                                  {hs.title}
                                </p>
                                <p className="mt-1 text-[15px] font-medium leading-snug text-[#D6E2DD]">
                                  {hs.description}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </motion.div>
                )}

                {/* MODO 3: VIDEO DE USO */}
                {viewMode === "video" && (
                  <motion.div
                    key="mode-video"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="flex h-full w-full items-center justify-center p-4"
                  >
                    {!videoMissing ? (
                      <video
                        controls
                        src="/media/demo-uso.mp4"
                        onError={() => setVideoMissing(true)}
                        className="h-full max-h-full w-full rounded-xl border border-[#DDD6C7] bg-[#0B1F1B] object-contain"
                      />
                    ) : (
                      <div className="flex max-w-md flex-col items-center rounded-xl border border-dashed border-[#BDB4A2] bg-[#FFFFFF] p-6 text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#B98224]/45 bg-[#B98224]/14 text-[#8A5D12]">
                          <Film className="h-6 w-6" />
                        </div>
                        <p className="mt-3 text-base font-bold text-[#141817]">
                          Espacio listo para tu video de uso real
                        </p>
                        <p className="mt-1.5 text-[15px] font-medium leading-snug text-[#2E3835]">
                          Agrega el archivo en{" "}
                          <span className="font-ledger font-bold text-[#141817]">
                            public/media/demo-uso.mp4
                          </span>{" "}
                          y se reproducirá automáticamente aquí durante la
                          presentación.
                        </p>
                        <AnimatedBorderTrigger
                          theme="light"
                          variant="brand"
                          rounded="full"
                          onClick={() => handleSwitchMode("live")}
                          className="mt-4"
                          innerClassName="px-4 py-2 text-xs text-[#0F7A4D]"
                        >
                          Volver a Demo en Vivo
                        </AnimatedBorderTrigger>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Panel limpio de explicación de Hotspot activo en móvil (< md) */}
            {viewMode === "hotspots" && (
              <div className="border-t border-[#0F7A4D]/35 bg-[#0B1F1B] px-4 py-3.5 text-[#F6F2E9] md:hidden">
                <p className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#E8C57B]">
                  PUNTO 0{activeHotspot.number} · TOCA LOS NÚMEROS ARRIBA
                </p>
                <p className="mt-1 text-base font-bold text-[#F6F2E9]">
                  {activeHotspot.title}
                </p>
                <p className="mt-0.5 text-[15px] font-medium leading-snug text-[#D6E2DD]">
                  {activeHotspot.description}
                </p>
              </div>
            )}
          </motion.div>

          {/* Columna lateral derecha: 3 pasos de la Demo In-Situ (oculta en modo teatro) */}
          {!isTheaterMode && (
            <div className="flex flex-col justify-between rounded-2xl border border-[#DDD6C7] bg-[#FFFFFF] p-5 sm:p-6 lg:col-span-4">
              <div>
                <p className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#B98224]">
                  PROTOCOLO EN TERRENO
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#141817]">
                  Demo In-Situ de 5 minutos
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                  {DEMO_STEPS.map((item, idx) => {
                    const Icon = item.icon;
                    const isRevealed = beat >= idx + 1;

                    return (
                      <motion.div
                        key={item.step}
                        initial={false}
                        animate={{
                          opacity: isRevealed ? 1 : 0.16,
                          x: isRevealed ? 0 : 10,
                        }}
                        transition={{
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-start gap-3 rounded-xl border border-[#DDD6C7] bg-[#F6F2E9] p-3.5"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F7A4D] text-[#F6F2E9]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-ledger text-xs font-bold text-[#0F7A4D]">
                            PASO {item.step}
                          </p>
                          <p className="text-base font-bold leading-snug text-[#141817]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-[15px] font-medium leading-snug text-[#2E3835]">
                            {item.detail}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 border-t border-[#E9E3D6] pt-3.5 text-[15px] font-medium leading-snug text-[#2E3835]">
                <span className="font-bold text-[#141817]">Resultado:</span> El
                dueño pierde el miedo en 5 minutos y pasa directo a 14 días
                gratis.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pie discreto */}
      <div className="mt-3 flex shrink-0 items-center justify-between border-t border-[#DDD6C7] pt-3 text-xs font-medium text-[#384541] md:text-[13px]">
        <span>TuAlmacen.cl · Demostración real en el mesón del cliente</span>
        <span className="font-ledger">
          {isTheaterMode
            ? "MODO TEATRO ACTIVO · app.tualmacen.cl"
            : viewMode === "live"
              ? "DEMO EN VIVO · app.tualmacen.cl"
              : viewMode === "hotspots"
                ? "RECORRIDO GUIADO (4 PUNTOS)"
                : "VIDEO DE USO"}
        </span>
      </div>

      {/* Modal en Portal: Evolución del Semestre e Hipótesis */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {evolutionOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                onClick={() => setEvolutionOpen(false)}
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
                  aria-label="Evolución del semestre y nivel de certeza"
                  className="max-h-[88dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border-2 border-[#0F7A4D] bg-[#F6F2E9] p-5 text-[#141817] shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:p-7"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-[#DDD6C7] pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#0F7A4D]/40 bg-[#0F7A4D]/12 text-[#0F7A4D]">
                        <FlaskConical className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#0F7A4D]">
                          RESPALDO DE DEFENSA · TRANSPARENCIA
                        </p>
                        <h3 className="text-xl font-bold text-[#141817]">
                          Evolución del Semestre e Hipótesis a Validar
                        </h3>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setEvolutionOpen(false)}
                      aria-label="Cerrar evolución e hipótesis"
                      className="rounded-md p-1.5 text-[#2E3835] transition-colors hover:bg-[#FFFFFF] hover:text-[#141817]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Bloque 1: Evolución del semestre (4 aprendizajes) */}
                  <div className="mt-5">
                    <p className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#B98224]">
                      01 · EVOLUCIÓN DEL SEMESTRE (4 APRENDIZAJES)
                    </p>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {EVOLUTION_LEARNINGS.map((item) => (
                        <div
                          key={item.axis}
                          className="rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-4"
                        >
                          <p className="font-ledger text-xs font-bold uppercase tracking-wider text-[#0F7A4D]">
                            {item.axis}
                          </p>
                          <p className="mt-1 text-sm font-medium text-[#2E3835]">
                            {item.from}
                          </p>
                          <p className="mt-1.5 text-[15px] font-bold leading-snug text-[#141817]">
                            → {item.to}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bloque 2: Nivel de certeza */}
                  <div className="mt-5">
                    <p className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#0F7A4D]">
                      02 · NIVEL DE CERTEZA (TRANSPARENCIA)
                    </p>
                    <div className="mt-3 space-y-2.5">
                      {CERTAINTY_LEVELS.map((lvl) => (
                        <div
                          key={lvl.tag}
                          className="flex flex-col gap-1 rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-4 sm:flex-row sm:items-start sm:gap-3"
                        >
                          <span
                            className={`font-ledger shrink-0 rounded border px-2 py-0.5 text-[11px] font-bold ${
                              lvl.tone === "brand"
                                ? "border-[#0F7A4D]/40 bg-[#0F7A4D]/12 text-[#0F7A4D]"
                                : lvl.tone === "bronze"
                                  ? "border-[#B98224]/45 bg-[#B98224]/14 text-[#8A5D12]"
                                  : "border-[#C83E2B]/40 bg-[#C83E2B]/12 text-[#C83E2B]"
                            }`}
                          >
                            {lvl.tag}
                          </span>
                          <p className="text-[15px] font-medium leading-snug text-[#141817]">
                            {lvl.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex justify-end border-t border-[#DDD6C7] pt-4">
                    <button
                      type="button"
                      onClick={() => setEvolutionOpen(false)}
                      className="rounded-md border border-[#0F7A4D] bg-[#0F7A4D] px-4 py-2 text-sm font-bold text-[#F6F2E9] hover:bg-[#0B633E]"
                    >
                      Volver a la Demo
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
