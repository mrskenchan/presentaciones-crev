import type { ReactNode } from 'react'

type ChipTone =
  | 'neutral'
  | 'esp'
  | 'adm'
  | 'muted'
  | 'green'
  | 'blue'
  | 'red'
  | 'orange'

const TONE_CLASSES: Record<ChipTone, string> = {
  neutral: 'bg-[#F1F5F9] text-[#0F172A] border-[#CBD5E1]',
  esp: 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]',
  adm: 'bg-[#EFF6FF] text-[#1E3A8A] border-[#BFDBFE]',
  muted: 'bg-[#E2E8F0]/80 text-[#475569] border-[#CBD5E1]',
  green: 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]',
  blue: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  red: 'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]',
  orange: 'bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]',
}

interface TechChipProps {
  children: ReactNode
  tone?: ChipTone
  className?: string
}

export function TechChip({
  children,
  tone = 'neutral',
  className = '',
}: TechChipProps) {
  return (
    <span
      className={`inline-flex items-center font-mono font-medium text-[0.86em] leading-snug px-2 py-0.5 rounded-md border align-baseline whitespace-nowrap ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
