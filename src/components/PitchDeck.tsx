"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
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

const TOTAL_PRESENTATION_SECONDS = PITCH_DATA.totalDurationSeconds; // 12:00 min exactos (720 s)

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

const NO_SWIPE_SELECTOR =
  'input[type="range"], iframe, button, a, select, textarea, video, [role="button"], [role="slider"], [data-no-swipe="true"]';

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

  // Estado del navegador de hitos (desktop hover) y selector rápido móvil
  const [hoveredMilestone, setHoveredMilestone] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Pantalla completa
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Panel de Expositor (Tecla P) y cronómetro regresivo de 13:00 min
  const [presenterOpen, setPresenterOpen] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(
    TOTAL_PRESENTATION_SECONDS
  );
  const [timerRunning, setTimerRunning] = useState(false);

  // Refs para scroll interno, menú móvil y swipe táctil
  const slideScrollRef = useRef<HTMLElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const currentSlide = SLIDES[slideIndex];
  const isDark = currentSlide.theme === "dark";
  const effectiveBeat = beatsEnabled ? currentBeat : currentSlide.beats;
  const ActiveSlideComponent = currentSlide.component;
  const progressPct = ((slideIndex + 1) / SLIDES.length) * 100;

  // Tiempo acumulado sugerido hasta el final del slide actual
  const cumulativeTargetSeconds = useMemo(() => {
    return SLIDES.slice(0, slideIndex + 1).reduce(
      (acc, slide) => acc + slide.suggestedSeconds,
      0
    );
  }, [slideIndex]);

  // Resetear scroll vertical interno al cambiar de slide
  useEffect(() => {
    if (slideScrollRef.current) {
      slideScrollRef.current.scrollTop = 0;
    }
    setMobileMenuOpen(false);
  }, [slideIndex]);

  // Cerrar menú rápido móvil al tocar fuera
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [mobileMenuOpen]);

  const goToSlide = useCallback(
    (targetIndex: number) => {
      if (
        targetIndex < 0 ||
        targetIndex >= SLIDES.length ||
        targetIndex === slideIndex
      ) {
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

  // Detección ligera de swipe horizontal en pantallas táctiles
  const handleTouchStart = useCallback(
    (event: React.TouchEvent<HTMLElement>) => {
      if (event.touches.length !== 1) {
        touchStartRef.current = null;
        return;
      }
      const target = event.target as HTMLElement | null;
      if (target && target.closest(NO_SWIPE_SELECTOR)) {
        touchStartRef.current = null;
        return;
      }
      const touch = event.touches[0];
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    },
    []
  );

  const handleTouchEnd = useCallback(
    (event: React.TouchEvent<HTMLElement>) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start || event.changedTouches.length !== 1) return;

      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - start.x;
      const deltaY = touch.clientY - start.y;

      // Umbral > 60px y movimiento mayormente horizontal
      if (Math.abs(deltaX) > 60 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
        if (deltaX < 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    },
    [handleNext, handlePrev]
  );

  // Sincronización de estado fullscreen
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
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
        if (
          target &&
          (target.tagName === "BUTTON" ||
            target.getAttribute("role") === "button")
        ) {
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
    ? "border-[#20443B] bg-[#0B1F1B]/95 text-[#F6F2E9]"
    : "border-[#DDD6C7] bg-[#F6F2E9]/95 text-[#141817]";

  const subtleBtnClasses = isDark
    ? "border-[#20443B] bg-[#122C26] text-[#D7E0DC] hover:border-[#0F7A4D] hover:text-[#F6F2E9]"
    : "border-[#DDD6C7] bg-[#FFFFFF] text-[#141817] hover:border-[#0F7A4D] hover:text-[#0F7A4D]";

  const elapsedSeconds = TOTAL_PRESENTATION_SECONDS - remainingSeconds;
  // Avisos visuales al llegar a 10:30 (630 s) y 11:30 (690 s)
  const isFinalWarning = elapsedSeconds >= 11 * 60 + 30;
  const isClosingWarning = elapsedSeconds >= 10 * 60 + 30 && !isFinalWarning;

  const presenterContent = (
    <>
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
          className="rounded p-1.5 text-[#D6E2DD] transition-colors hover:bg-[#122C26] hover:text-[#F6F2E9]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Cronómetro regresivo 12:00 */}
      <div
        className={`mt-3 rounded-lg border p-3.5 transition-colors ${
          isFinalWarning
            ? "border-[#C83E2B] bg-[#C83E2B]/15"
            : isClosingWarning
              ? "border-[#B98224] bg-[#B98224]/15"
              : "border-[#20443B] bg-[#122C26]"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-ledger text-[10px] uppercase tracking-widest text-[#D6E2DD]">
            TIEMPO RESTANTE
          </span>
          {isFinalWarning ? (
            <span className="font-ledger rounded bg-[#C83E2B] px-1.5 py-0.5 text-[10px] font-bold text-[#F6F2E9]">
              11:30 · CIERRE
            </span>
          ) : isClosingWarning ? (
            <span className="font-ledger rounded bg-[#B98224] px-1.5 py-0.5 text-[10px] font-bold text-[#0B1F1B]">
              10:30 · CERRAR
            </span>
          ) : (
            <span className="font-ledger text-[10px] text-[#E8C57B]">
              META 12:00
            </span>
          )}
        </div>

        <div className="mt-1.5 flex items-end justify-between">
          <span
            className={`font-ledger text-3xl font-bold tracking-tight ${
              isFinalWarning
                ? "text-[#F28E80]"
                : isClosingWarning
                  ? "text-[#E8C57B]"
                  : "text-[#F6F2E9]"
            }`}
          >
            {formatClock(remainingSeconds)}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setTimerRunning((prev) => !prev)}
              className="inline-flex h-9 items-center gap-1 rounded-md border border-[#0F7A4D] bg-[#0F7A4D] px-3 text-xs font-semibold text-[#F6F2E9] hover:bg-[#0B633E]"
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
              title="Reiniciar a 12:00"
              aria-label="Reiniciar cronómetro"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#254E44] bg-[#0B1F1B] text-[#D6E2DD] hover:border-[#B98224] hover:text-[#F6F2E9]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Meta del slide actual */}
        <div className="mt-3 flex items-center justify-between border-t border-[#20443B] pt-2.5 text-[11px]">
          <span className="text-[#D6E2DD]">Tramo {currentSlide.timeRange}:</span>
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
          <span className="font-ledger text-[10px] text-[#D6E2DD]">
            BEAT {effectiveBeat}/{currentSlide.beats}
          </span>
        </div>

        <ul className="space-y-2 text-xs leading-relaxed text-[#D6E2DD]">
          {currentSlide.speakerNotes.map((note, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="font-ledger mt-0.5 text-[10px] text-[#E8C57B]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3.5 hidden border-t border-[#20443B] pt-2.5 text-[10px] text-[#D6E2DD] md:block">
        <span className="font-ledger">
          Atajos: ← / → / Espacio · 1–9, 0 (Slides) · B · F · P
        </span>
      </div>
    </>
  );

  return (
    <div className="relative flex h-[100dvh] w-screen flex-col overflow-hidden select-none">
      {/* Fondo vivo contable reactivo al mouse (y deriva suave en táctil) */}
      <ReactiveLedgerBg theme={currentSlide.theme} />

      {/* Escenario panorámico responsive con scroll vertical seguro en pantallas cortas/móviles */}
      <main
        ref={slideScrollRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 flex min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain"
      >
        <div className="mx-auto flex min-h-full w-full max-w-[1380px] flex-col px-4 py-5 pb-24 sm:px-8 sm:py-7 sm:pb-28 md:px-10 lg:px-14 lg:py-8 xl:px-16">
          <div className="relative flex min-h-0 flex-1 flex-col">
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
                className="flex min-h-full w-full flex-1 flex-col"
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

      {/* Barra inferior responsive */}
      <footer
        className={`relative z-20 flex min-h-[56px] shrink-0 items-center justify-between gap-2 border-t px-3 py-2 backdrop-blur-sm transition-colors duration-300 md:h-14 md:px-7 md:py-0 ${barThemeClasses}`}
      >
        {/* Barra de progreso continua muy fina en móvil (< md) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] bg-[#DDD6C7]/35 md:hidden"
        >
          <motion.div
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`h-full ${isDark ? "bg-[#B98224]" : "bg-[#0F7A4D]"}`}
          />
        </div>

        {/* Izquierda: Selector rápido 01 / 10 (clickeable en móvil) + indicador de beats */}
        <div className="flex items-center gap-2.5 md:gap-4">
          <div ref={mobileMenuRef} className="relative">
            {/* Desktop: texto fijo 01 / 10 */}
            <div className="font-ledger hidden items-baseline gap-1 text-sm font-bold tracking-tight md:flex">
              <span>{currentSlide.number}</span>
              <span className={isDark ? "text-[#7A968B]" : "text-[#4B5753]"}>
                / {String(SLIDES.length).padStart(2, "0")}
              </span>
            </div>

            {/* Móvil (< md): botón táctil 01 / 10 que despliega los 10 slides */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Abrir selector de diapositivas"
              className={`font-ledger inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 text-xs font-bold md:hidden ${subtleBtnClasses}`}
            >
              <span>
                {currentSlide.number} / {String(SLIDES.length).padStart(2, "0")}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  mobileMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className={`absolute bottom-full left-0 z-50 mb-2.5 max-h-[60dvh] w-64 overflow-y-auto rounded-xl border-2 p-1.5 shadow-xl md:hidden ${
                    isDark
                      ? "border-[#254E44] bg-[#0B1F1B] text-[#F6F2E9]"
                      : "border-[#BDB4A2] bg-[#FFFFFF] text-[#141817]"
                  }`}
                >
                  {SLIDES.map((slide, idx) => {
                    const isCurrent = idx === slideIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => {
                          goToSlide(idx);
                          setMobileMenuOpen(false);
                        }}
                        className={`flex min-h-[40px] w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                          isCurrent
                            ? "bg-[#0F7A4D] text-[#F6F2E9]"
                            : isDark
                              ? "text-[#D6E2DD] hover:bg-[#122C26]"
                              : "text-[#141817] hover:bg-[#F6F2E9]"
                        }`}
                      >
                        <span
                          className={`font-ledger text-[11px] font-bold ${
                            isCurrent ? "text-[#E8C57B]" : "text-[#0F7A4D]"
                          }`}
                        >
                          {slide.number}
                        </span>
                        <span className="truncate">{slide.shortTitle}</span>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            className={`hidden h-4 w-px md:block ${
              isDark ? "bg-[#20443B]" : "bg-[#DDD6C7]"
            }`}
          />

          {/* Indicador de beats del slide actual */}
          <div
            className="hidden items-center gap-2 sm:flex"
            aria-label="Progreso de beats"
          >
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

        {/* Centro (md+): 10 hitos clickeables con nombre al hover */}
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
                  className="group flex h-7 items-center justify-center rounded px-1.5 transition-colors"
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
            className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors md:min-h-0 md:h-8 md:min-w-0 md:rounded-md ${
              beatsEnabled
                ? isDark
                  ? "border-[#0F7A4D] bg-[#0F7A4D]/25 text-[#F6F2E9]"
                  : "border-[#0F7A4D]/40 bg-[#0F7A4D]/10 text-[#0F7A4D]"
                : subtleBtnClasses
            }`}
          >
            <Layers className="h-4 w-4 md:h-3.5 md:w-3.5" />
            <span className="hidden sm:inline">
              {beatsEnabled ? "Beats: ON" : "Todo"}
            </span>
          </button>

          {/* Controles Anterior / Siguiente */}
          <div className="flex items-center gap-1.5 md:gap-1">
            <button
              type="button"
              onClick={handlePrev}
              disabled={isAtStart}
              aria-label="Anterior"
              title="Anterior (Flecha Izquierda)"
              className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border transition-colors disabled:cursor-not-allowed disabled:opacity-35 md:min-h-0 md:h-8 md:min-w-0 md:w-8 md:rounded-md ${subtleBtnClasses}`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={isAtEnd}
              aria-label="Siguiente"
              title="Siguiente (Flecha Derecha o Espacio)"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1 rounded-lg border border-[#0F7A4D] bg-[#0F7A4D] px-3 text-xs font-semibold text-[#F6F2E9] transition-colors hover:bg-[#0B633E] disabled:cursor-not-allowed disabled:opacity-40 md:min-h-0 md:h-8 md:min-w-0 md:rounded-md"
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
            title="Panel de Expositor 12:00 min (Tecla P)"
            className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded-lg border px-2 text-xs font-medium transition-colors md:min-h-0 md:h-8 md:min-w-0 md:rounded-md ${
              presenterOpen
                ? "border-[#B98224] bg-[#B98224] text-[#0B1F1B]"
                : subtleBtnClasses
            }`}
          >
            <Presentation className="h-4 w-4 md:h-3.5 md:w-3.5" />
            <span className="font-ledger hidden text-[11px] xl:inline">P</span>
          </button>

          {/* Pantalla completa (desktop/tablet) */}
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            aria-label={
              isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"
            }
            title="Pantalla completa (Tecla F)"
            className={`hidden h-8 w-8 items-center justify-center rounded-md border transition-colors md:inline-flex ${subtleBtnClasses}`}
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </footer>

      {/* Panel de Expositor: Flotante en desktop (md+), Bottom Sheet en móvil (< md) */}
      <AnimatePresence>
        {presenterOpen && (
          <>
            {/* Desktop (md+): panel lateral flotante */}
            <motion.aside
              key="presenter-desktop"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Panel de Expositor"
              className="fixed right-4 bottom-18 z-40 hidden w-[340px] rounded-xl border border-[#254E44] bg-[#0B1F1B] p-4 text-[#F6F2E9] shadow-[0_20px_48px_rgba(4,12,10,0.55)] md:block"
            >
              {presenterContent}
            </motion.aside>

            {/* Móvil (< md): Bottom Sheet */}
            <motion.div
              key="presenter-mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setPresenterOpen(false)}
              className="fixed inset-0 z-[89] bg-[#061411]/60 backdrop-blur-[2px] md:hidden"
            />
            <motion.aside
              key="presenter-mobile-sheet"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Panel de Expositor"
              className="fixed inset-x-0 bottom-0 z-[90] max-h-[70dvh] overflow-y-auto rounded-t-2xl border-t-2 border-[#254E44] bg-[#0B1F1B] p-5 pb-7 text-[#F6F2E9] shadow-[0_-18px_48px_rgba(0,0,0,0.65)] md:hidden"
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#326B5D]"
              />
              {presenterContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
