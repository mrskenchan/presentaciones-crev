import { motion } from 'framer-motion'
import { List, Stethoscope, ShieldCheck } from 'lucide-react'
import type { RoleId } from '../types/presentation'
import { ROLE_THEMES } from '../types/presentation'

interface TopBarProps {
  role: RoleId
  onRoleChange: (role: RoleId) => void
  currentIndex: number
  totalSlides: number
  onOpenIndex: () => void
}

function formatCounter(n: number): string {
  return String(n).padStart(2, '0')
}

export function TopBar({
  role,
  onRoleChange,
  currentIndex,
  totalSlides,
  onOpenIndex,
}: TopBarProps) {
  const theme = ROLE_THEMES[role]

  return (
    <header className="sticky top-0 z-30 h-16 w-full bg-[#FAF9F6]/95 border-b border-[#E2E8F0] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3">
      {/* Izquierda: Identidad tipográfica */}
      <div className="flex items-center gap-3 min-w-0 shrink-0">
        <div
          className={`h-8 w-1.5 rounded-full transition-colors duration-300 ${theme.accentBg}`}
          aria-hidden="true"
        />
        <div className="leading-tight">
          <div className="font-display font-extrabold text-base sm:text-lg tracking-[-0.03em] text-[#0F172A]">
            CRECIENDO
          </div>
          <div className="hidden sm:block text-xs text-[#475569] font-medium">
            Sistema de Gestión de Horas
          </div>
        </div>
      </div>

      {/* Centro: Selector de Rol Protagonista (Segmented Toggle con layoutId) */}
      <nav
        aria-label="Selector de recorrido por rol"
        className="flex items-center bg-[#FFFFFF] border border-[#CBD5E1] rounded-xl p-1 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
      >
        {(
          [
            {
              id: 'especialistas' as RoleId,
              label: 'Especialistas',
              mobileLabel: 'Especialistas',
              icon: Stethoscope,
            },
            {
              id: 'administracion' as RoleId,
              label: 'Administración (Secretaría y Dirección)',
              mobileLabel: 'Administración',
              icon: ShieldCheck,
            },
          ] as const
        ).map((item) => {
          const isActive = role === item.id
          const Icon = item.icon
          const itemTheme = ROLE_THEMES[item.id]

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onRoleChange(item.id)}
              aria-pressed={isActive}
              className={`relative flex items-center gap-2 px-3 sm:px-4 lg:px-5 py-2 rounded-lg text-sm sm:text-[15px] font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${itemTheme.accentRing} ${
                isActive
                  ? 'text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="active-role-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className={`absolute inset-0 rounded-lg ${itemTheme.accentBg}`}
                />
              )}
              <Icon
                className="relative z-10 h-4 w-4 shrink-0"
                strokeWidth={1.75}
              />
              <span className="relative z-10 hidden md:inline whitespace-nowrap">
                {item.label}
              </span>
              <span className="relative z-10 md:hidden whitespace-nowrap">
                {item.mobileLabel}
              </span>
            </button>
          )
        })}
      </nav>

      {/* Derecha: Índice + Contador grande */}
      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <button
          type="button"
          onClick={onOpenIndex}
          className={`inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] text-sm font-semibold text-[#0F172A] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 ${theme.accentRing}`}
          title="Abrir índice de diapositivas"
        >
          <List className="h-4 w-4 text-[#475569]" strokeWidth={1.75} />
          <span className="hidden sm:inline">Índice</span>
        </button>

        <div
          className="font-mono font-semibold text-base sm:text-lg lg:text-xl tracking-tight text-[#0F172A] tabular-nums select-none"
          aria-live="polite"
          aria-label={`Diapositiva ${currentIndex + 1} de ${totalSlides}`}
        >
          <span className={theme.accentText}>
            {formatCounter(currentIndex + 1)}
          </span>
          <span className="text-[#94A3B8] mx-1">/</span>
          <span className="text-[#475569]">{formatCounter(totalSlides)}</span>
        </div>
      </div>
    </header>
  )
}
