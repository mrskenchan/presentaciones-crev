"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Ban,
  Calculator,
  CreditCard,
  DoorClosed,
  Handshake,
  HeartHandshake,
  SearchX,
  ShieldAlert,
  Store,
  Truck,
  UserCheck,
  Users,
} from "lucide-react";
import { AnimatedBorderTrigger } from "@/components/AnimatedBorderTrigger";
import { GTM_DATA } from "@/data/pitchData";
import type { SlideProps } from "@/types/deck";

type ChannelMode = "cold" | "trust";

const GATEKEEPER_ICONS = [Calculator, Truck, Users] as const;

const FUNNEL_NODES = [
  {
    step: 1,
    code: "01",
    shortTitle: "Lead Cálido",
    headline: "Recomendado por contador o mayorista ZOFRI",
    detail:
      "Llegamos con validación previa de quien el almacén ya escucha todos los meses. Cero puerta fría.",
    badge: "ENTRADA CON CONFIANZA",
    icon: UserCheck,
  },
  {
    step: 2,
    code: "02",
    shortTitle: "Demo 5 min",
    headline: "Venta real con su propio pan y bebidas",
    detail:
      "\"¿Cuánto de esto se pierde al mes?\" En 5 minutos sobre el mesón comprueba velocidad y control.",
    badge: "PRUEBA IN-SITU",
    icon: Store,
  },
  {
    step: 3,
    code: "03",
    shortTitle: "Onboarding Concierge",
    headline: "Cargamos su inventario + 14 días gratis",
    detail:
      "Nuestro equipo digita su negocio completo el Día 1 y el dueño crea el hábito sin arriesgar un peso.",
    badge: "CERO FRICCIÓN",
    icon: Handshake,
  },
  {
    step: 4,
    code: "04",
    shortTitle: "Compra Automática",
    headline: "Suscripción Webpay/Flow tras ver resultados",
    detail:
      "Paga solo después de comprobar el valor en su caja. $0 envío de hardware: usa su celular o PC actual.",
    badge: "CONVERSIÓN LIMPIA",
    icon: CreditCard,
  },
  {
    step: 5,
    code: "05",
    shortTitle: "Retención Humana",
    headline: "Soporte local real, cocreación y boca a boca",
    detail:
      "Acompañamiento presencial en Tarapacá (no call-center) que transforma clientes felices en referidores.",
    badge: "RETENCIÓN 24 MESES",
    icon: HeartHandshake,
  },
] as const;

export function Slide08GoToMarket({ beat }: SlideProps) {
  const [channelMode, setChannelMode] = useState<ChannelMode>("cold");
  const [selectedGatekeeper, setSelectedGatekeeper] = useState<string>(
    GTM_DATA.gatekeepers[0].id
  );
  const [activeFunnelStep, setActiveFunnelStep] = useState<number>(1);

  // Sincronización con beats: Beat 1 = Venta fría, Beat 2+ = Redes de Confianza
  useEffect(() => {
    setChannelMode(beat >= 2 ? "trust" : "cold");
  }, [beat]);

  const activeNode =
    FUNNEL_NODES.find((n) => n.step === activeFunnelStep) ?? FUNNEL_NODES[0];
  const ActiveNodeIcon = activeNode.icon;

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex flex-1 flex-col justify-start gap-5 lg:justify-center">
        {/* Encabezado */}
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#DDD6C7] pb-3.5">
          <div className="max-w-4xl">
            <p className="font-ledger text-sm font-semibold uppercase tracking-[0.14em] text-[#0F7A4D]">
              08 / GO-TO-MARKET EN TERRENO · TARAPACÁ
            </p>
            <h2 className="mt-0.5 text-2xl font-bold leading-[1.12] tracking-tight text-[#141817] sm:text-3xl lg:text-[32px]">
              No tocamos puertas a ciegas: entramos recomendados por quienes el
              almacén ya confía.
            </h2>
          </div>
        </div>

        {/* BLOQUE SUPERIOR: Aprendizaje Comercial (Toggle interactivo) */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#2E3835]">
              BLOQUE 01 · ESTRATEGIA DE ACCESO
            </span>

            <div
              role="tablist"
              aria-label="Comparar canal descartado vs motor de confianza"
              className="flex w-full flex-col gap-1 rounded-xl border border-[#DDD6C7] bg-[#FFFFFF] p-1 sm:inline-flex sm:w-auto sm:flex-row"
            >
              <button
                type="button"
                role="tab"
                aria-selected={channelMode === "cold"}
                onClick={() => setChannelMode("cold")}
                className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors sm:w-auto sm:py-1.5 ${
                  channelMode === "cold"
                    ? "bg-[#C83E2B] text-[#F6F2E9]"
                    : "text-[#2E3835] hover:text-[#141817]"
                }`}
              >
                <Ban className="h-3.5 w-3.5 shrink-0" />
                <span>Lo que NO funciona (Venta fría)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={channelMode === "trust"}
                onClick={() => setChannelMode("trust")}
                className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors sm:w-auto sm:py-1.5 ${
                  channelMode === "trust"
                    ? "bg-[#0F7A4D] text-[#F6F2E9]"
                    : "text-[#2E3835] hover:text-[#141817]"
                }`}
              >
                <Handshake className="h-3.5 w-3.5 shrink-0" />
                <span>Nuestro Motor (Redes de Confianza)</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {channelMode === "cold" ? (
              <motion.div
                key="mode-cold"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 gap-3.5 md:grid-cols-3"
              >
                {[
                  {
                    icon: ShieldAlert,
                    title: "Desconfianza inmediata al extraño",
                    text: "El dueño no abre su caja ni sus números a un vendedor desconocido en la puerta.",
                  },
                  {
                    icon: DoorClosed,
                    title: "Alto rechazo puerta a puerta",
                    text: "Interrumpir la atención en hora punta genera cierre instantáneo y quema el territorio.",
                  },
                  {
                    icon: SearchX,
                    title: "No buscan sistemas en Google",
                    text: "Invertir en anuncios digitales fríos no convierte: su compra depende de recomendación cercana.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-xl border border-[#C83E2B]/35 bg-[#FFFFFF] p-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#C83E2B]/14 text-[#C83E2B]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#141817]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[15px] font-medium leading-snug text-[#2E3835]">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="mode-trust"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 gap-3.5 md:grid-cols-3"
              >
                {GTM_DATA.gatekeepers.map((gk, idx) => {
                  const Icon = GATEKEEPER_ICONS[idx] ?? Users;
                  const isSelected = selectedGatekeeper === gk.id;
                  return (
                    <button
                      key={gk.id}
                      type="button"
                      onClick={() => setSelectedGatekeeper(gk.id)}
                      onMouseEnter={() => setSelectedGatekeeper(gk.id)}
                      className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
                        isSelected
                          ? "border-[#0F7A4D] bg-[#FFFFFF] shadow-[0_8px_20px_rgba(20,24,23,0.09)]"
                          : "border-[#DDD6C7] bg-[#FFFFFF] hover:border-[#0F7A4D]"
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                          isSelected
                            ? "bg-[#0F7A4D] text-[#F6F2E9]"
                            : "bg-[#0F7A4D]/14 text-[#0F7A4D]"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-ledger text-xs font-bold uppercase tracking-wider text-[#B98224]">
                          SOCIO CLAVE 0{idx + 1}
                        </p>
                        <p className="text-sm font-bold text-[#141817]">
                          {gk.name}
                        </p>
                        <p className="mt-1 text-[15px] font-medium leading-snug text-[#2E3835]">
                          {gk.commercialAdvantage}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* BLOQUE INFERIOR: Embudo B2B Interactivo de 5 Pasos (Beat >= 3) */}
        <motion.div
          initial={false}
          animate={{
            opacity: beat >= 3 ? 1 : 0.16,
            y: beat >= 3 ? 0 : 12,
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-[#DDD6C7] bg-[#FFFFFF] p-5"
        >
          <div className="mb-3.5 flex items-center justify-between">
            <span className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#0F7A4D]">
              BLOQUE 02 · EMBUDO B2B EN 5 PASOS (CLICK EN CADA HITO)
            </span>
            <AnimatedBorderTrigger
              as="span"
              theme="light"
              variant="brand"
              rounded="full"
              innerClassName="px-3 py-1 text-xs"
            >
              <span className="font-ledger font-bold text-[#0F7A4D]">
                PASO {activeNode.code} / 05
              </span>
            </AnimatedBorderTrigger>
          </div>

          {/* Línea de tiempo horizontal con 5 nodos (compacta en móvil, completa en md+) */}
          <div data-no-swipe="true" className="relative grid grid-cols-5 gap-1.5 sm:gap-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4.5 right-[10%] left-[10%] hidden h-0.5 bg-[#DDD6C7] md:block"
            />

            {FUNNEL_NODES.map((node) => {
              const isActive = activeFunnelStep === node.step;
              const isPassed = node.step < activeFunnelStep;

              return (
                <button
                  key={node.step}
                  type="button"
                  onClick={() => setActiveFunnelStep(node.step)}
                  className="group relative z-10 flex flex-col items-center text-center"
                >
                  <div
                    className={`font-ledger flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold transition-all ${
                      isActive
                        ? "scale-110 border-[#0F7A4D] bg-[#0F7A4D] text-[#F6F2E9]"
                        : isPassed
                          ? "border-[#0F7A4D] bg-[#FFFFFF] text-[#0F7A4D]"
                          : "border-[#DDD6C7] bg-[#F6F2E9] text-[#2E3835] group-hover:border-[#0F7A4D] group-hover:text-[#141817]"
                    }`}
                  >
                    {node.code}
                  </div>
                  <span
                    className={`mt-1.5 text-[10px] font-bold leading-tight sm:text-xs md:text-sm ${
                      isActive ? "text-[#0F7A4D]" : "text-[#141817]"
                    }`}
                  >
                    {node.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Ficha comercial desplegada del paso activo */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.step}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.16 }}
              className="mt-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-[#0F7A4D]/35 bg-[#F6F2E9] px-4 py-3.5 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F7A4D] text-[#F6F2E9]">
                  <ActiveNodeIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#141817] sm:text-base">
                    {activeNode.code}. {activeNode.shortTitle} —{" "}
                    <span className="text-[#0F7A4D]">{activeNode.headline}</span>
                  </p>
                  <p className="mt-0.5 text-[15px] font-medium leading-snug text-[#2E3835]">
                    {activeNode.detail}
                  </p>
                </div>
              </div>

              <span className="font-ledger shrink-0 rounded border border-[#B98224]/50 bg-[#FFFFFF] px-3 py-1.5 text-xs font-bold text-[#8A5D12]">
                {activeNode.badge}
              </span>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
