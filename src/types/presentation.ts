import type { ComponentType } from 'react'

export type RoleId = 'especialistas' | 'administracion'

export interface SlideDefinition {
  id: string
  code: string
  shortTitle: string
  section: string
  component: ComponentType
}

export interface RoleTheme {
  id: RoleId
  label: string
  shortLabel: string
  accentHex: string
  tintHex: string
  accentText: string
  accentBg: string
  accentTintBg: string
  accentBorder: string
  accentSoftBorder: string
  accentRing: string
}

export const ROLE_THEMES: Record<RoleId, RoleTheme> = {
  especialistas: {
    id: 'especialistas',
    label: 'Especialistas',
    shortLabel: 'Especialistas',
    accentHex: '#0F766E',
    tintHex: '#F0FDFA',
    accentText: 'text-[#0F766E]',
    accentBg: 'bg-[#0F766E]',
    accentTintBg: 'bg-[#F0FDFA]',
    accentBorder: 'border-[#0F766E]',
    accentSoftBorder: 'border-[#99F6E4]',
    accentRing: 'focus-visible:ring-[#0F766E]',
  },
  administracion: {
    id: 'administracion',
    label: 'Administración (Secretaría y Dirección)',
    shortLabel: 'Administración',
    accentHex: '#1E3A8A',
    tintHex: '#EFF6FF',
    accentText: 'text-[#1E3A8A]',
    accentBg: 'bg-[#1E3A8A]',
    accentTintBg: 'bg-[#EFF6FF]',
    accentBorder: 'border-[#1E3A8A]',
    accentSoftBorder: 'border-[#BFDBFE]',
    accentRing: 'focus-visible:ring-[#1E3A8A]',
  },
}
