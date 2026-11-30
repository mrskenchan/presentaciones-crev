"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Award,
  CalendarCheck2,
  CheckCircle2,
  Handshake,
  Network,
  Rocket,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import { AnimatedBorderTrigger } from "@/components/AnimatedBorderTrigger";
import { BRAND_DATA } from "@/data/pitchData";
import type { SlideProps } from "@/types/deck";

const PILOT_MILESTONES = [
  {
    id: "pioneers",
    number: "01",
    badge: "COHORTE FUNDADORA",
    title: "Tarifa Pioneros $14.990/mes",
    description:
      "Exclusiva para los primeros 10–20 locales en Tarapacá para generar tracción y casos de éxito reales.",
    accent: "bronze" as const,
    icon: Award,
  },
  {
    id: "concierge-trial",
    number: "02",
    badge: "ENTRADA SIN RIESGO",
    title: "14 Días Gratis + Onboarding Concierge",
    description:
      "Cero fricción de entrada y validación de retención en terreno sobre el mostrador real.",
    accent: "brand" as const,
    icon: Handshake,
  },
  {
    id: "regional-scale",
    number: "03",
    badge: "ESCALA TARAPACÁ",
    title: "Efecto Red a 100+ Locales",
    description:
      "Con testimonios reales, escalamos vía Contadores y Distribuidores ZOFRI a tarifa estándar ($29.900) superando los $2,7M/mes de utilidad.",
    accent: "brand" as const,
    icon: Network,
  },
] as const;

const ROADMAP_WEEKS = [
  {
    week: "SEMANA 01",
    title: "Alianzas Gatekeepers",
    detail:
      "Activación de referidos con Contadores de barrio, Distribuidores Mayoristas ZOFRI y agrupaciones locales.",
  },
  {
    week: "SEMANA 02",
    title: "Demos in-situ 5 min",
    detail:
      "Visitas con recomendación previa y demostración en vivo usando el pan y las bebidas del propio almacén.",
  },
  {
    week: "SEMANA 03",
    title: "Carga Concierge + 14 días Trial",
    detail:
      "Nuestro equipo carga el inventario inicial de los primeros 10–20 locales para que vendan ordenados desde el Día 1.",
  },
  {
    week: "SEMANA 04",
    title: "Medición de retención y casos de éxito",
    detail:
      "Conversión automática vía Webpay/Flow, testimonios de caja protegida y apertura a escala regional.",
  },
] as const;

const TEAM_ROLES = [
  { name: "Kenjiro A.", role: "Dirección Técnica y Producto" },
  { name: "Matías A.", role: "UX y Cobros" },
  { name: "Martín A.", role: "Estrategia Comercial y Finanzas" },
  { name: "Jade C.", role: "Piloto y Relación con Clientes" },
  { name: "Felipe R.", role: "Despliegue Territorial y Alianzas" },
] as const;

const HONEST_GAPS = [
  "Fuerza comercial para salir de la Región de Tarapacá.",
  "Integración de boleta electrónica SII planificada para Fase 2.",
  "Tiempo dedicado de despliegue presencial en terreno durante el arranque.",
] as const;

export function Slide10ClosingPilot({ beat }: SlideProps) {
  const [activeModal, setActiveModal] = useState<"roadmap" | "team" | null>(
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

  return (
    <div className="relative flex h-full w-full flex-col overflow-visible">
      <div className="flex flex-1 flex-col justify-start gap-6 overflow-visible lg:justify-center">
        {/* Encabezado de cierre */}
        <div className="flex flex-wrap items-start justify-between gap-4 overflow-visible border-b border-[#20443B] pb-4 pr-1">
          <div className="max-w-3xl">
            <p className="font-ledger text-sm font-semibold uppercase tracking-[0.14em] text-[#E8C57B]">
              10 / APROBACIÓN Y PRÓXIMO PASO · TARAPACÁ
            </p>
            <h2 className="mt-1 text-2xl font-bold leading-[1.12] tracking-tight text-[#F6F2E9] sm:text-3xl lg:text-4xl xl:text-[38px]">
              Aprobemos el Piloto Tarapacá: 10 a 20 almacenes para validar y
              escalar la región.
            </h2>
            <p className="mt-1.5 text-base font-medium leading-snug text-[#D6E2DD]">
              Empezamos con María Elena. Hoy llevamos Tu Caja Protegida a todo
              el barrio.
            </p>
            <p className="mt-2 max-w-3xl text-sm font-medium leading-snug text-[#7CE0B1]">
              Buscamos apoyo de vinculación territorial y redes locales para
              desplegar el piloto con nuestros recursos operativos y equipo
              Concierge, validando retención real antes de escalar.
            </p>
          </div>

          <div className="mx-auto w-fit shrink-0 overflow-visible py-0.5 pr-1 sm:mx-0">
            <AnimatedBorderTrigger
              theme="dark"
              variant="brand"
              rounded="full"
              onClick={() => setActiveModal("roadmap")}
              innerClassName="px-5 py-3 text-sm"
            >
              <Rocket className="h-4 w-4 shrink-0 text-[#E8C57B]" />
              <span>Activar Hoja de Ruta del Piloto</span>
            </AnimatedBorderTrigger>
          </div>
        </div>

        {/* Centro: 3 hitos comerciales del Piloto */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
          {PILOT_MILESTONES.map((item, idx) => {
            const Icon = item.icon;
            const isRevealed = beat >= idx + 1;
            const isBronze = item.accent === "bronze";

            return (
              <motion.div
                key={item.id}
                initial={false}
                animate={{
                  opacity: isRevealed ? 1 : 0.14,
                  y: isRevealed ? 0 : 14,
                }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className={`flex flex-col justify-between rounded-xl border p-6 ${
                  isBronze
                    ? "border-[#B98224]/65 bg-[#122C26]"
                    : "border-[#254E44] bg-[#122C26]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                        isBronze
                          ? "border-[#B98224]/60 bg-[#B98224]/20 text-[#E8C57B]"
                          : "border-[#0F7A4D] bg-[#0F7A4D]/30 text-[#7CE0B1]"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-ledger text-xs font-bold text-[#D6E2DD]">
                      HITO {item.number}
                    </span>
                  </div>

                  <p
                    className={`font-ledger mt-4 text-xs font-bold uppercase tracking-[0.14em] ${
                      isBronze ? "text-[#E8C57B]" : "text-[#7CE0B1]"
                    }`}
                  >
                    {item.badge}
                  </p>
                  <h3 className="mt-1 text-xl font-bold leading-snug text-[#F6F2E9]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] font-medium leading-snug text-[#D6E2DD] sm:text-base">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#20443B] pt-3.5">
                  <span className="font-ledger inline-flex items-center gap-1.5 text-xs font-semibold text-[#7CE0B1]">
                    <CheckCircle2 className="h-4 w-4" />
                    Listo para ejecutar en Tarapacá
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Cierre fuerte de marca abajo */}
      <div className="mt-4 flex shrink-0 flex-col justify-between gap-3 border-t border-[#20443B] pt-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#0F7A4D] bg-[#0F7A4D] text-[#F6F2E9]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-base font-bold text-[#F6F2E9]">
              {BRAND_DATA.name}{" "}
              <span className="font-normal text-[#D6E2DD]">·</span>{" "}
              <span className="text-[#E8C57B]">{BRAND_DATA.concept}</span>
            </p>
            <p className="text-sm font-medium text-[#D6E2DD]">
              {BRAND_DATA.slogan}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          <div className="text-left sm:text-right">
            <p className="font-ledger text-xs font-semibold uppercase tracking-[0.14em] text-[#E8C57B]">
              EQUIPO DE GESTIÓN
            </p>
            <p className="text-sm font-medium text-[#F6F2E9]">
              {BRAND_DATA.team.join(" · ")}
            </p>
          </div>

          <AnimatedBorderTrigger
            theme="dark"
            variant="brand"
            rounded="full"
            onClick={() => setActiveModal("team")}
            innerClassName="px-3.5 py-2 text-xs"
          >
            <Users className="h-3.5 w-3.5 shrink-0 text-[#E8C57B]" />
            <span>Equipo y Brechas</span>
          </AnimatedBorderTrigger>
        </div>
      </div>

      {/* Modales a pantalla completa montados vía Portal en document.body */}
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
                    activeModal === "roadmap"
                      ? "Hoja de Ruta del Piloto Tarapacá"
                      : "Equipo de Gestión y Brechas"
                  }
                  className="max-h-[88dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border-2 border-[#B98224]/60 bg-[#0B1F1B] p-5 text-[#F6F2E9] shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:p-7"
                >
                  {activeModal === "roadmap" ? (
                    <>
                      <div className="flex items-start justify-between gap-3 border-b border-[#20443B] pb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#B98224]/60 bg-[#B98224]/20 text-[#E8C57B]">
                            <CalendarCheck2 className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#E8C57B]">
                              EJECUCIÓN INMEDIATA · PRÓXIMAS 4 SEMANAS
                            </p>
                            <h3 className="text-xl font-bold text-[#F6F2E9]">
                              Hoja de Ruta Piloto Tarapacá (10–20 Locales)
                            </h3>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveModal(null)}
                          aria-label="Cerrar hoja de ruta"
                          className="rounded-md p-1.5 text-[#D6E2DD] transition-colors hover:bg-[#122C26] hover:text-[#F6F2E9]"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        {ROADMAP_WEEKS.map((step) => (
                          <div
                            key={step.week}
                            className="rounded-xl border border-[#254E44] bg-[#122C26] p-4"
                          >
                            <p className="font-ledger text-xs font-bold uppercase tracking-wider text-[#E8C57B]">
                              {step.week}
                            </p>
                            <p className="mt-1 text-base font-bold text-[#F6F2E9]">
                              {step.title}
                            </p>
                            <p className="mt-1 text-[15px] font-medium leading-snug text-[#D6E2DD]">
                              {step.detail}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Franja discreta de respaldo operativo para preguntas */}
                      <div className="mt-4 rounded-xl border border-[#254E44] bg-[#122C26]/80 px-4 py-3">
                        <p className="font-ledger text-xs font-medium leading-relaxed text-[#D6E2DD]">
                          <span className="font-bold text-[#E8C57B]">
                            Referencia operativa del piloto (3 meses):
                          </span>{" "}
                          $615.000 CLP de costo base (3 × $205.000 OPEX mensual),
                          cubierto al superar el equilibrio de 7–8 locales.
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#20443B] pt-4">
                        <span className="font-ledger text-xs font-semibold text-[#7CE0B1]">
                          Meta Fase 1: 10–20 Pioneros · Meta Regional: 100+
                          Locales
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveModal(null)}
                          className="rounded-md border border-[#0F7A4D] bg-[#0F7A4D] px-4 py-2 text-sm font-bold text-[#F6F2E9] hover:bg-[#0B633E]"
                        >
                          Volver al cierre
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start justify-between gap-3 border-b border-[#20443B] pb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#0F7A4D] bg-[#0F7A4D]/25 text-[#7CE0B1]">
                            <Users className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#E8C57B]">
                              CAPACIDADES Y TRANSPARENCIA · TUALMACEN.CL
                            </p>
                            <h3 className="text-xl font-bold text-[#F6F2E9]">
                              Equipo de Gestión y Brechas Reconocidas
                            </h3>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveModal(null)}
                          aria-label="Cerrar equipo y brechas"
                          className="rounded-md p-1.5 text-[#D6E2DD] transition-colors hover:bg-[#122C26] hover:text-[#F6F2E9]"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>

                      {/* Roles de los 5 integrantes */}
                      <div className="mt-4">
                        <p className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#7CE0B1]">
                          01 · ROLES DEL EQUIPO (5 INTEGRANTES)
                        </p>
                        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {TEAM_ROLES.map((member) => (
                            <div
                              key={member.name}
                              className="rounded-xl border border-[#254E44] bg-[#122C26] p-3.5"
                            >
                              <p className="text-base font-bold text-[#F6F2E9]">
                                {member.name}
                              </p>
                              <p className="mt-0.5 text-sm font-medium text-[#D6E2DD]">
                                {member.role}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 3 Brechas honestas */}
                      <div className="mt-5">
                        <p className="font-ledger text-xs font-bold uppercase tracking-[0.14em] text-[#E8C57B]">
                          02 · 3 BRECHAS QUE RECONOCEMOS CON HONESTIDAD
                        </p>
                        <div className="mt-3 space-y-2.5">
                          {HONEST_GAPS.map((gap, idx) => (
                            <div
                              key={gap}
                              className="flex items-start gap-2.5 rounded-xl border border-[#B98224]/45 bg-[#122C26] px-4 py-3"
                            >
                              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E8C57B]" />
                              <p className="text-[15px] font-medium leading-snug text-[#F6F2E9]">
                                <span className="font-ledger mr-1.5 text-xs font-bold text-[#E8C57B]">
                                  0{idx + 1}
                                </span>
                                {gap}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex justify-end border-t border-[#20443B] pt-4">
                        <button
                          type="button"
                          onClick={() => setActiveModal(null)}
                          className="rounded-md border border-[#0F7A4D] bg-[#0F7A4D] px-4 py-2 text-sm font-bold text-[#F6F2E9] hover:bg-[#0B633E]"
                        >
                          Volver al cierre
                        </button>
                      </div>
                    </>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
