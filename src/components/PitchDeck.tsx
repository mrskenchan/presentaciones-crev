"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Layers,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Presentation,
  RotateCcw,
  X,
} from "lucide-react";
import { ReactiveLedgerBg } from "@/components/ReactiveLedgerBg";
import { Slide01Brand } from "@/components/slides/Slide01Brand";
import { Slide02ProblemData } from "@/components/slides/Slide02ProblemData";
import { Slide03MariaElena } from "@/components/slides/Slide03MariaElena";
import { Slide04ValueROI } from "@/components/slides/Slide04ValueROI";
import { Slide05HowItWorks } from "@/components/slides/Slide05HowItWorks";
import { Slide06LiveDemo } from "@/components/slides/Slide06LiveDemo";
import { Slide07Benchmark } from "@/components/slides/Slide07Benchmark";
import { Slide08GoToMarket } from "@/components/slides/Slide08GoToMarket";
import { Slide09BusinessModel } from "@/components/slides/Slide09BusinessModel";
import { Slide10ClosingPilot } from "@/components/slides/Slide10ClosingPilot";
import { PITCH_DATA, SPEAKER_GUIDES } from "@/data/pitchData";
import type { SlideDefinition, SlideTheme } from "@/types/deck";

const TOTAL_PRESENTATION_SECONDS = PITCH_DATA.totalDurationSeconds; // 13:00 min exactos (780 s)

const SLIDE_META: ReadonlyArray<{
  theme: SlideTheme;
  beats: number;
  component: SlideDefinition["component"];
}> = [
  { theme: "dark", beats: 4, component: Slide01Brand },
  { theme: "light", beats: 3, component: Slide02ProblemData },
  { theme: "light", beats: 2, component: Slide03MariaElena },
  { theme: "light", beats: 3, component: Slide04ValueROI },
  { theme: "light", beats: 3, component: Slide05HowItWorks },
  { theme: "light", beats: 3, component: Slide06LiveDemo },
  { theme: "light", beats: 3, component: Slide07Benchmark },
  { theme: "light", beats: 3, component: Slide08GoToMarket },
  { theme: "light", beats: 3, component: Slide09BusinessModel },
  { theme: "dark", beats: 3, component: Slide10ClosingPilot },
];

export const SLIDES: SlideDefinition[] = SPEAKER_GUIDES.map((guide, idx) => ({
  id: guide.slideId,
  number: guide.slideNumber,
  title: guide.title,
  shortTitle: guide.shortTitle,
  theme: SLIDE_META[idx].theme,
  beats: SLIDE_META[idx].beats,
  timeRange: guide.timeRange,
  suggestedSeconds: guide.suggestedSeconds,
  speakerNotes: guide.bullets,
  component: SLIDE_META[idx].component,
}));

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 44 : -44,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -44 : 44,
    opacity: 0,
  }),
};

export function PitchDeck() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [beatsEnabled, setBeatsEnabled] = useState(true);
  const [currentBeat, setCurrentBeat] = useState(1);

  // Estado del navegador de hitos (tooltip al hover)
  const [hoveredMilestone, setHoveredMilestone] = useState<number | null>(null);

  // Pantalla completa
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Panel de Expositor (Tecla P) y cronómetro regresivo de 13:00 min
  const [presenterOpen, setPresenterOpen] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(TOTAL_PRESENTATION_SECONDS);
  const [timerRunning, setTimerRunning] = useState(false);

  const currentSlide = SLIDES[slideIndex];
  const isDark = currentSlide.theme === "dark";
  const effectiveBeat = beatsEnabled ? currentBeat : currentSlide.beats;
  const ActiveSlideComponent = currentSlide.component;

  // Tiempo acumulado sugerido hasta el final del slide actual
  const cumulativeTargetSeconds = useMemo(() => {
    return SLIDES.slice(0, slideIndex + 1).reduce(
      (acc, slide) => acc + slide.suggestedSeconds,
      0
    );
  }, [slideIndex]);

  const goToSlide = useCallback(
    (targetIndex: number) => {
      if (targetIndex < 0 || targetIndex >= SLIDES.length || targetIndex === slideIndex) {
        return;
      }
      setDirection(targetIndex > slideIndex ? 1 : -1);
      setSlideIndex(targetIndex);
      setCurrentBeat(1);
    },
    [slideIndex]
  );

  const handleNext = useCallback(() => {
    if (beatsEnabled && currentBeat < currentSlide.beats) {
      setCurrentBeat((prev) => prev + 1);
      return;
    }
    if (slideIndex < SLIDES.length - 1) {
      setDirection(1);
      setSlideIndex((prev) => prev + 1);
      setCurrentBeat(1);
    }
  }, [beatsEnabled, currentBeat, currentSlide.beats, slideIndex]);

  const handlePrev = useCallback(() => {
    if (beatsEnabled && currentBeat > 1) {
      setCurrentBeat((prev) => prev - 1);
      return;
    }
    if (slideIndex > 0) {
      const prevSlide = SLIDES[slideIndex - 1];
      setDirection(-1);
      setSlideIndex((prev) => prev - 1);
      setCurrentBeat(beatsEnabled ? prevSlide.beats : 1);
    }
  }, [beatsEnabled, currentBeat, slideIndex]);

  const toggleBeatsMode = useCallback(() => {
    setBeatsEnabled((prev) => {
      const next = !prev;
      if (next) {
        setCurrentBeat(currentSlide.beats);
      }
      return next;
    });
  }, [currentSlide.beats]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignorar si el navegador restringe pantalla completa
    }
  }, []);

  // Sincronización de estado fullscreen
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  // Cronómetro regresivo de 13:00 min
  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  // Navegación por teclado
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (isEditable) return;

      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        handleNext();
        return;
      }

      if (event.key === " ") {
        // Evitar doble disparo si el foco está en un botón interactivo
        if (target && (target.tagName === "BUTTON" || target.getAttribute("role") === "button")) {
          return;
        }
        event.preventDefault();
        handleNext();
        return;
      }

      if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        handlePrev();
        return;
      }

      if (event.key === "p" || event.key === "P") {
        event.preventDefault();
        setPresenterOpen((prev) => !prev);
        return;
      }

      if (event.key === "f" || event.key === "F") {
        event.preventDefault();
        void toggleFullscreen();
        return;
      }

      if (event.key === "b" || event.key === "B") {
        event.preventDefault();
        toggleBeatsMode();
        return;
      }

      if (event.key === "Home") {
        event.preventDefault();
        goToSlide(0);
        return;
      }

      if (event.key === "End") {
        event.preventDefault();
        goToSlide(SLIDES.length - 1);
        return;
      }

      // Salto directo con teclas 1–9 (slides 1–9) y 0 (slide 10)
      if (!event.ctrlKey && !event.metaKey && !event.altKey) {
        if (event.key >= "1" && event.key <= "9") {
          event.preventDefault();
          goToSlide(Number(event.key) - 1);
          return;
        }
        if (event.key === "0") {
          event.preventDefault();
          goToSlide(9);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, toggleFullscreen, toggleBeatsMode, goToSlide]);

  const isAtStart = slideIndex === 0 && (!beatsEnabled || currentBeat === 1);
  const isAtEnd =
    slideIndex === SLIDES.length - 1 &&
    (!beatsEnabled || currentBeat >= currentSlide.beats);

  const barThemeClasses = isDark
    ? "border-[#20443B] bg-[#0B1F1B]/90 text-[#F6F2E9]"
    : "border-[#DDD6C7] bg-[#F6F2E9]/92 text-[#141817]";

  const subtleBtnClasses = isDark
    ? "border-[#20443B] bg-[#122C26] text-[#D7E0DC] hover:border-[#0F7A4D] hover:text-[#F6F2E9]"
    : "border-[#DDD6C7] bg-[#FFFFFF] text-[#141817] hover:border-[#0F7A4D] hover:text-[#0F7A4D]";

  const isLowTime = remainingSeconds <= 120;

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden select-none">
      {/* Fondo vivo contable reactivo al mouse */}
      <ReactiveLedgerBg theme={currentSlide.theme} />

      {/* Escenario panorámico sin scroll vertical con márgenes de respiración unificados */}
      <main className="relative z-10 flex min-h-0 flex-1 overflow-hidden">
        <div className="mx-auto flex h-full w-full max-w-[1380px] flex-col px-10 py-8 md:px-14 md:py-10 lg:px-16">
          <div className="relative min-h-0 flex-1 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.section
                key={currentSlide.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                aria-label={`Diapositiva ${currentSlide.number}: ${currentSlide.title}`}
                className="flex h-full w-full flex-col"
              >
                <ActiveSlideComponent
                  beat={effectiveBeat}
                  totalBeats={currentSlide.beats}
                  theme={currentSlide.theme}
                />
              </motion.section>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Barra inferior minimalista */}
      <footer
        className={`relative z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-t px-4 backdrop-blur-sm transition-colors duration-300 md:px-7 ${barThemeClasses}`}
      >
        {/* Izquierda: Número de slide + indicador de beats */}
        <div className="flex items-center gap-4">
          <div className="font-ledger flex items-baseline gap-1 text-sm font-bold tracking-tight">
            <span>{currentSlide.number}</span>
            <span className={isDark ? "text-[#7A968B]" : "text-[#4B5753]"}>
              / {String(SLIDES.length).padStart(2, "0")}
            </span>
          </div>

          <div
            className={`hidden h-4 w-px sm:block ${
              isDark ? "bg-[#20443B]" : "bg-[#DDD6C7]"
            }`}
          />

          {/* Indicador de beats del slide actual */}
          <div className="flex items-center gap-2" aria-label="Progreso de beats">
            <span
              className={`font-ledger hidden text-[10px] uppercase tracking-wider lg:inline ${
                isDark ? "text-[#9AB1A8]" : "text-[#4B5753]"
              }`}
            >
              Beats
            </span>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: currentSlide.beats }).map((_, idx) => {
                const beatNumber = idx + 1;
                const active = effectiveBeat >= beatNumber;
                return (
                  <button
                    key={beatNumber}
                    type="button"
                    onClick={() => {
                      if (!beatsEnabled) setBeatsEnabled(true);
                      setCurrentBeat(beatNumber);
                    }}
                    title={`Beat ${beatNumber} de ${currentSlide.beats}`}
                    aria-label={`Ir al beat ${beatNumber}`}
                    className={`h-2 rounded-full transition-all ${
                      active
                        ? isDark
                          ? "w-5 bg-[#B98224]"
                          : "w-5 bg-[#0F7A4D]"
                        : isDark
                          ? "w-2 bg-[#254E44] hover:bg-[#3A7264]"
                          : "w-2 bg-[#D3CBBC] hover:bg-[#ABA18F]"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Centro: 10 hitos clickeables con nombre al hover */}
        <nav
          aria-label="Hitos de la presentación"
          className="hidden items-center gap-1.5 md:flex"
        >
          {SLIDES.map((slide, idx) => {
            const isCurrent = idx === slideIndex;
            const isPassed = idx < slideIndex;
            return (
              <div
                key={slide.id}
                className="relative flex items-center"
                onMouseEnter={() => setHoveredMilestone(idx)}
                onMouseLeave={() => setHoveredMilestone(null)}
              >
                <button
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Ir a slide ${slide.number}: ${slide.title}`}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`group flex h-7 items-center justify-center rounded px-1.5 transition-colors`}
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all ${
                      isCurrent
                        ? isDark
                          ? "w-7 bg-[#B98224]"
                          : "w-7 bg-[#0F7A4D]"
                        : isPassed
                          ? isDark
                            ? "w-3 bg-[#0F7A4D]/80 group-hover:bg-[#B98224]"
                            : "w-3 bg-[#0F7A4D]/45 group-hover:bg-[#0F7A4D]"
                          : isDark
                            ? "w-3 bg-[#244A40] group-hover:bg-[#497B6E]"
                            : "w-3 bg-[#D4CCBD] group-hover:bg-[#8E9692]"
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {hoveredMilestone === idx && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.14 }}
                      className={`pointer-events-none absolute bottom-full left-1/2 z-40 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-xs font-medium shadow-md ${
                        isDark
                          ? "border-[#254E44] bg-[#122C26] text-[#F6F2E9]"
                          : "border-[#DDD6C7] bg-[#FFFFFF] text-[#141817]"
                      }`}
                    >
                      <span className="font-ledger mr-1.5 text-[11px] text-[#0F7A4D]">
                        {slide.number}
                      </span>
                      {slide.shortTitle}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Derecha: Toggle beats, Anterior/Siguiente, Expositor (P), Pantalla completa */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Toggle Modo Beats */}
          <button
            type="button"
            onClick={toggleBeatsMode}
            title={
              beatsEnabled
                ? "Modo Beats activo (Tecla B): revela paso a paso"
                : "Modo Beats desactivado (Tecla B): muestra todo de golpe"
            }
            className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors ${
              beatsEnabled
                ? isDark
                  ? "border-[#0F7A4D] bg-[#0F7A4D]/25 text-[#F6F2E9]"
                  : "border-[#0F7A4D]/40 bg-[#0F7A4D]/10 text-[#0F7A4D]"
                : subtleBtnClasses
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {beatsEnabled ? "Beats: ON" : "Todo"}
            </span>
          </button>

          {/* Controles Anterior / Siguiente */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              disabled={isAtStart}
              aria-label="Anterior"
              title="Anterior (Flecha Izquierda)"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${subtleBtnClasses}`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={isAtEnd}
              aria-label="Siguiente"
              title="Siguiente (Flecha Derecha o Espacio)"
              className="inline-flex h-8 items-center gap-1 rounded-md border border-[#0F7A4D] bg-[#0F7A4D] px-3 text-xs font-semibold text-[#F6F2E9] transition-colors hover:bg-[#0B633E] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span className="hidden sm:inline">Siguiente</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Botón discreto Panel de Expositor (Tecla P) */}
          <button
            type="button"
            onClick={() => setPresenterOpen((prev) => !prev)}
            aria-label="Abrir panel de expositor"
            aria-pressed={presenterOpen}
            title="Panel de Expositor 13:00 min (Tecla P)"
            className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-2 text-xs font-medium transition-colors ${
              presenterOpen
                ? "border-[#B98224] bg-[#B98224] text-[#0B1F1B]"
                : subtleBtnClasses
            }`}
          >
            <Presentation className="h-3.5 w-3.5" />
            <span className="font-ledger hidden text-[11px] xl:inline">P</span>
          </button>

          {/* Pantalla completa */}
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
            title="Pantalla completa (Tecla F)"
            className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${subtleBtnClasses}`}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </footer>

      {/* Panel de Expositor oculto (Tecla P) */}
      <AnimatePresence>
        {presenterOpen && (
          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Panel de Expositor"
            className="fixed right-4 bottom-18 z-40 w-[340px] max-w-[calc(100vw-2rem)] rounded-xl border border-[#254E44] bg-[#0B1F1B] p-4 text-[#F6F2E9] shadow-[0_20px_48px_rgba(4,12,10,0.55)]"
          >
            <div className="flex items-center justify-between border-b border-[#20443B] pb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#B98224]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#F6F2E9]">
                  Panel de Expositor
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPresenterOpen(false)}
                aria-label="Cerrar panel de expositor"
                className="rounded p-1 text-[#9AB1A8] transition-colors hover:bg-[#122C26] hover:text-[#F6F2E9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Cronómetro regresivo 13:00 */}
            <div className="mt-3 rounded-lg border border-[#20443B] bg-[#122C26] p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-ledger text-[10px] uppercase tracking-widest text-[#9AB1A8]">
                  TIEMPO RESTANTE
                </span>
                <span className="font-ledger text-[10px] text-[#B98224]">
                  META 13:00
                </span>
              </div>

              <div className="mt-1.5 flex items-end justify-between">
                <span
                  className={`font-ledger text-3xl font-bold tracking-tight ${
                    isLowTime ? "text-[#E66553]" : "text-[#F6F2E9]"
                  }`}
                >
                  {formatClock(remainingSeconds)}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((prev) => !prev)}
                    className="inline-flex h-8 items-center gap-1 rounded-md border border-[#0F7A4D] bg-[#0F7A4D] px-2.5 text-xs font-semibold text-[#F6F2E9] hover:bg-[#0B633E]"
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        Pausa
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        Iniciar
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setRemainingSeconds(TOTAL_PRESENTATION_SECONDS);
                    }}
                    title="Reiniciar a 13:00"
                    aria-label="Reiniciar cronómetro"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#254E44] bg-[#0B1F1B] text-[#C6D4CE] hover:border-[#B98224] hover:text-[#F6F2E9]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Meta del slide actual */}
              <div className="mt-3 flex items-center justify-between border-t border-[#20443B] pt-2.5 text-[11px]">
                <span className="text-[#9AB1A8]">
                  Tramo {currentSlide.timeRange}:
                </span>
                <span className="font-ledger font-semibold text-[#E8C57B]">
                  {formatClock(currentSlide.suggestedSeconds)} · Acum.{" "}
                  {formatClock(cumulativeTargetSeconds)}
                </span>
              </div>
            </div>

            {/* Notas habladas del slide actual */}
            <div className="mt-3.5">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-semibold text-[#F6F2E9]">
                  {currentSlide.number}. {currentSlide.title}
                </p>
                <span className="font-ledger text-[10px] text-[#9AB1A8]">
                  BEAT {effectiveBeat}/{currentSlide.beats}
                </span>
              </div>

              <ul className="space-y-2 text-xs leading-relaxed text-[#D7E0DC]">
                {currentSlide.speakerNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-ledger mt-0.5 text-[10px] text-[#B98224]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3.5 border-t border-[#20443B] pt-2.5 text-[10px] text-[#9AB1A8]">
              <span className="font-ledger">
                Atajos: ← / → / Espacio · 1–9, 0 (Slides) · B · F · P
              </span>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
