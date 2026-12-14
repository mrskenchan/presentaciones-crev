import { AnimatePresence, motion } from 'framer-motion'
import { X, ArrowRight } from 'lucide-react'
import type { RoleId, SlideDefinition } from '../types/presentation'
import { ROLE_THEMES } from '../types/presentation'

interface IndexDrawerProps {
  open: boolean
  onClose: () => void
  role: RoleId
  slides: SlideDefinition[]
  currentIndex: number
  onSelectSlide: (index: number) => void
}

export function IndexDrawer({
  open,
  onClose,
  role,
  slides,
  currentIndex,
  onSelectSlide,
}: IndexDrawerProps) {
  const theme = ROLE_THEMES[role]

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-[#0F172A]/25"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Índice de diapositivas"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#FAF9F6] border-l border-[#E2E8F0] flex flex-col"
          >
            <div className="px-6 py-5 border-b border-[#E2E8F0] bg-white flex items-center justify-between">
              <div>
                <div
                  className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] ${theme.accentText}`}
                >
                  Índice del recorrido
                </div>
                <h2 className="font-display font-bold text-xl text-[#0F172A] mt-0.5">
                  {theme.label}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg border border-[#E2E8F0] bg-white text-[#475569] hover:text-[#0F172A] hover:border-[#CBD5E1] transition-colors cursor-pointer"
                aria-label="Cerrar índice"
                title="Cerrar (Escape)"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {slides.map((slide, index) => {
                const isActive = index === currentIndex
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => {
                      onSelectSlide(index)
                      onClose()
                    }}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? `${theme.accentTintBg} ${theme.accentSoftBorder}`
                        : 'bg-white border-[#E2E8F0] hover:border-[#CBD5E1]'
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-sm font-semibold px-2 py-0.5 rounded-md border shrink-0 ${
                          isActive
                            ? `${theme.accentBg} text-white border-transparent`
                            : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                        }`}
                      >
                        {slide.code}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-base text-[#0F172A] leading-snug">
                          {slide.shortTitle}
                        </div>
                        <div className="text-xs text-[#64748B] mt-0.5">
                          {slide.section}
                        </div>
                      </div>
                    </div>
                    {isActive && (
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 ${theme.accentText}`}
                        strokeWidth={2}
                      />
                    )}
                  </button>
                )
              })}
            </div>

            <div className="px-6 py-3.5 border-t border-[#E2E8F0] bg-white text-xs text-[#64748B] flex items-center justify-between">
              <span>Atajos: ← / → o Espacio</span>
              <span>Cerrar: Esc</span>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
