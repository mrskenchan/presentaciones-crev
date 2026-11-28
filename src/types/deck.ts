import type { ComponentType } from "react";

export type SlideTheme = "light" | "dark";

export interface SlideProps {
  /** Beat actualmente visible (1-indexado, hasta totalBeats) */
  beat: number;
  /** Cantidad total de beats interactivos definidos para este slide */
  totalBeats: number;
  /** Modo visual del slide (oscuro solo en Slides 01 y 10) */
  theme: SlideTheme;
}

export interface SlideDefinition {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  theme: SlideTheme;
  beats: number;
  /** Rango horario asignado en el guion de 13:00 min (ej. "0:00–1:00") */
  timeRange: string;
  /** Duración sugerida en segundos (la suma de los 10 slides es 780 s = 13:00 min) */
  suggestedSeconds: number;
  /** Notas clave habladas para el expositor */
  speakerNotes: readonly string[];
  component: ComponentType<SlideProps>;
}
