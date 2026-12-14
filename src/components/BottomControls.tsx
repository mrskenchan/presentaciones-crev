import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import type { RoleId } from '../types/presentation'
import { ROLE_THEMES } from '../types/presentation'

interface BottomControlsProps {
  role: RoleId
  currentIndex: number
  totalSlides: number
  onPrev: () => void
  onNext: () => void
}

export function BottomControls({
  role,
  currentIndex,
  totalSlides,
  onPrev,
  onNext,
}: BottomControlsProps) {
  const theme = ROLE_THEMES[role]
  const progress = ((currentIndex + 1) / totalSlides) * 100
  const isFirst = currentIndex === 0
  const isLast = currentIndex === totalSlides - 1

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-20 pointer-events-none">
      <div className="px-4 sm:px-6 lg:px-10 pb-2.5 pt-1.5 flex items-center justify-between bg-[#FAF9F6]/95 lg:bg-transparent border-t border-[#E2E8F0] lg:border-t-0 pointer-events-auto lg:pointer-events-none">
        {/* Pie sutil de teclado en desktop */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-[#64748B] font-medium select-none">
          <span>Usa</span>
          <kbd className="font-mono px-1.5 py-0.5 rounded bg-white border border-[#E2E8F0] text-[#475569]">
            ←
          </kbd>
          <kbd className="font-mono px-1.5 py-0.5 rounded bg-white border border-[#E2E8F0] text-[#475569]">
            →
          </kbd>
          <span>o</span>
          <kbd className="font-mono px-1.5 py-0.5 rounded bg-white border border-[#E2E8F0] text-[#475569]">
            Espacio
          </kbd>
          <span>para navegar</span>
        </div>

        {/* Botones grandes Anterior / Siguiente */}
        <div className="flex items-center gap-2.5 ml-auto pointer-events-auto">
          <button
            type="button"
            onClick={onPrev}
            disabled={isFirst}
            className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-white border border-[#CBD5E1] text-sm sm:text-base font-semibold text-[#0F172A] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:enabled:border-[#94A3B8] focus:outline-none focus-visible:ring-2 ${theme.accentRing}`}
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
            <span>Anterior</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={isLast}
            className={`inline-flex items-center gap-1.5 px-5 sm:px-6 py-2.5 rounded-xl text-sm sm:text-base font-semibold text-white transition-opacity cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:enabled:opacity-92 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${theme.accentBg} ${theme.accentRing}`}
          >
            <span>Siguiente</span>
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Barra de progreso minimalista de 3px */}
      <div className="h-[3px] w-full bg-[#E2E8F0]">
        <motion.div
          className={`h-full ${theme.accentBg}`}
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        />
      </div>
    </footer>
  )
}
