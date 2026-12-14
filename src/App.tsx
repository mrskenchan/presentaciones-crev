import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { RoleId } from './types/presentation'
import { TopBar } from './components/TopBar'
import { IndexDrawer } from './components/IndexDrawer'
import { BottomControls } from './components/BottomControls'
import { ESPECIALISTAS_SLIDES } from './slides/especialistas'
import { ADMINISTRACION_SLIDES } from './slides/administracion'

const SLIDES_BY_ROLE = {
  especialistas: ESPECIALISTAS_SLIDES,
  administracion: ADMINISTRACION_SLIDES,
}

export function App() {
  const [role, setRole] = useState<RoleId>('especialistas')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [indexOpen, setIndexOpen] = useState(false)

  const slides = SLIDES_BY_ROLE[role]
  const activeSlide = slides[currentIndex] ?? slides[0]
  const SlideComponent = activeSlide.component

  const handleRoleChange = useCallback(
    (nextRole: RoleId) => {
      if (nextRole === role) return
      setDirection(1)
      setRole(nextRole)
      setCurrentIndex(0)
      setIndexOpen(false)
    },
    [role],
  )

  const goNext = useCallback(() => {
    setDirection(1)
    setCurrentIndex((prev) => Math.min(prev + 1, slides.length - 1))
  }, [slides.length])

  const goPrev = useCallback(() => {
    setDirection(-1)
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }, [])

  const goToSlide = useCallback(
    (target: number) => {
      setDirection(target >= currentIndex ? 1 : -1)
      setCurrentIndex(target)
    },
    [currentIndex],
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      if (event.key === 'Escape') {
        if (indexOpen) {
          event.preventDefault()
          setIndexOpen(false)
        }
        return
      }

      if (indexOpen) return

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goNext()
      } else if (event.key === ' ') {
        // Avoid hijacking Space when focused on an interactive button
        if (tag === 'BUTTON') return
        event.preventDefault()
        goNext()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goPrev()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [goNext, goPrev, indexOpen])

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#FAF9F6] text-[#0F172A] flex flex-col">
      <TopBar
        role={role}
        onRoleChange={handleRoleChange}
        currentIndex={currentIndex}
        totalSlides={slides.length}
        onOpenIndex={() => setIndexOpen(true)}
      />

      <main className="flex-1 flex flex-col justify-start lg:justify-center py-6 pb-24 lg:pt-2.5 lg:pb-15 overflow-y-auto lg:overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={`${role}-${activeSlide.id}`}
            custom={direction}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <SlideComponent />
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomControls
        role={role}
        currentIndex={currentIndex}
        totalSlides={slides.length}
        onPrev={goPrev}
        onNext={goNext}
      />

      <IndexDrawer
        open={indexOpen}
        onClose={() => setIndexOpen(false)}
        role={role}
        slides={slides}
        currentIndex={currentIndex}
        onSelectSlide={goToSlide}
      />
    </div>
  )
}

export default App
