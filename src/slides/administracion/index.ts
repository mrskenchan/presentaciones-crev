import type { SlideDefinition } from '../../types/presentation'
import {
  SlideA1,
  SlideA2,
  SlideA3,
  SlideA4,
  SlideA5,
  SlideA6,
} from './AdministracionPart1'
import {
  SlideA7,
  SlideA8,
  SlideA9,
  SlideA10,
  SlideA11,
  SlideA12,
} from './AdministracionPart2'

export const ADMINISTRACION_SLIDES: SlideDefinition[] = [
  {
    id: 'a1',
    code: 'A1',
    shortTitle: 'Portada y La Regla de Oro',
    section: 'Introducción',
    component: SlideA1,
  },
  {
    id: 'a2',
    code: 'A2',
    shortTitle: 'Mapa Completo de Pestañas por Rol',
    section: 'Estructura del archivo',
    component: SlideA2,
  },
  {
    id: 'a3',
    code: 'A3',
    shortTitle: 'Pacientes y Planes (Nómina y Control)',
    section: 'Operación diaria',
    component: SlideA3,
  },
  {
    id: 'a4',
    code: 'A4',
    shortTitle: 'Nutricionista, Practicantes y Talleres',
    section: 'Operación diaria',
    component: SlideA4,
  },
  {
    id: 'a5',
    code: 'A5',
    shortTitle: 'Mapa de Salas e Historial Anual',
    section: 'Control y respaldo',
    component: SlideA5,
  },
  {
    id: 'a6',
    code: 'A6',
    shortTitle: 'Tablero Ejecutivo (PANEL_CONTROL)',
    section: 'Control y respaldo',
    component: SlideA6,
  },
  {
    id: 'a7',
    code: 'A7',
    shortTitle: 'Menú Gestión Creciendo (Botones 1 al 4)',
    section: 'Automatizaciones',
    component: SlideA7,
  },
  {
    id: 'a8',
    code: 'A8',
    shortTitle: 'Menú Gestión Creciendo (Botones 5 al 8)',
    section: 'Automatizaciones',
    component: SlideA8,
  },
  {
    id: 'a9',
    code: 'A9',
    shortTitle: 'CONFIG: Gestión del Equipo y Salas',
    section: 'Configuración',
    component: SlideA9,
  },
  {
    id: 'a10',
    code: 'A10',
    shortTitle: 'CONFIG: Listas, Reglas Globales y Permisos',
    section: 'Configuración',
    component: SlideA10,
  },
  {
    id: 'a11',
    code: 'A11',
    shortTitle: 'Guía de Soporte — Problemas (1/2)',
    section: 'Solución de problemas',
    component: SlideA11,
  },
  {
    id: 'a12',
    code: 'A12',
    shortTitle: 'Guía de Soporte — Problemas (2/2)',
    section: 'Solución de problemas',
    component: SlideA12,
  },
]
