import type { SlideDefinition } from '../../types/presentation'
import {
  SlideE1,
  SlideE2,
  SlideE3,
  SlideE4,
  SlideE5,
} from './EspecialistasPart1'
import {
  SlideE6,
  SlideE7,
  SlideE8,
  SlideE9,
} from './EspecialistasPart2'

export const ESPECIALISTAS_SLIDES: SlideDefinition[] = [
  {
    id: 'e1',
    code: 'E1',
    shortTitle: 'Portada y La Regla de Oro',
    section: 'Introducción',
    component: SlideE1,
  },
  {
    id: 'e2',
    code: 'E2',
    shortTitle: 'Tu Espacio de Trabajo (Mapa Rápido)',
    section: 'Espacio de trabajo',
    component: SlideE2,
  },
  {
    id: 'e3',
    code: 'E3',
    shortTitle: 'Registrar una Cita — Datos de la Sesión',
    section: 'Registro de citas',
    component: SlideE3,
  },
  {
    id: 'e4',
    code: 'E4',
    shortTitle: 'Agenda, Estado y Columnas Automáticas',
    section: 'Registro de citas',
    component: SlideE4,
  },
  {
    id: 'e5',
    code: 'E5',
    shortTitle: 'Semáforo de Alertas (Alerta_Auto)',
    section: 'Alertas y conflictos',
    component: SlideE5,
  },
  {
    id: 'e6',
    code: 'E6',
    shortTitle: '3 Reglas Importantes sobre Estados',
    section: 'Alertas y conflictos',
    component: SlideE6,
  },
  {
    id: 'e7',
    code: 'E7',
    shortTitle: 'Problemas Frecuentes (1/2)',
    section: 'Solución de problemas',
    component: SlideE7,
  },
  {
    id: 'e8',
    code: 'E8',
    shortTitle: 'Problemas Frecuentes (2/2)',
    section: 'Solución de problemas',
    component: SlideE8,
  },
  {
    id: 'e9',
    code: 'E9',
    shortTitle: 'Resumen Diario: Tu Rutina en 4 Pasos',
    section: 'Cierre',
    component: SlideE9,
  },
]
