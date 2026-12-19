import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export interface HeroSlide {
  /** Large version, used as the fallback src. */
  src: string
  /** Optional smaller version for phones. */
  small?: string
  alt: string
}

interface HeroSlideshowProps {
  slides: HeroSlide[]
}

// Every edge fades to transparent so the photo melts into the black page
// instead of sitting in a hard-edged box (two linear fades, intersected).
const EDGE_FADE =
  'linear-gradient(to right, transparent, #000 22%, #000 80%, transparent), linear-gradient(to bottom, transparent, #000 18%, #000 78%, transparent)'
const maskStyle = {
  maskImage: EDGE_FADE,
  WebkitMaskImage: EDGE_FADE,
  maskComposite: 'intersect',
  WebkitMaskComposite: 'source-in',
} as const

export default function HeroSlideshow({ slides }: HeroSlideshowProps) {
  const [index, setIndex] = useState(0)

  // Auto-advance every 6 seconds; restarts whenever the slide changes
  // (also after a manual swipe). Must run before the early return below —
  // hooks have to be called on every render.
  useEffect(() => {
    if (slides.length <= 1) return
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 6000)
    return () => clearTimeout(timer)
  }, [index, slides.length])

  if (slides.length === 0) return null

  const goTo = (newIndex: number) => setIndex(((newIndex % slides.length) + slides.length) % slides.length)

  const handleDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    const threshold = 60
    if (info.offset.x < -threshold) goTo(index + 1)
    else if (info.offset.x > threshold) goTo(index - 1)
  }

  const slide = slides[index]

  return (
    <div className="relative w-full lg:h-full flex flex-col items-center justify-center">
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        className="relative w-full aspect-[6/5] sm:aspect-[16/11] lg:aspect-auto lg:h-full overflow-hidden cursor-grab active:cursor-grabbing touch-pan-y"
        style={maskStyle}
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={slide.src}
            src={slide.src}
            srcSet={slide.small ? `${slide.small} 720w, ${slide.src} 1080w` : undefined}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={slide.alt}
            draggable={false}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.1, ease: 'easeInOut' }, scale: { duration: 6.5, ease: 'easeOut' } }}
            className="absolute inset-0 w-full h-full object-cover select-none"
          />
        </AnimatePresence>
      </motion.div>

      {slides.length > 1 && (
        <div className="flex justify-center pt-3 lg:pt-0 lg:absolute lg:bottom-2 lg:inset-x-0 items-center gap-4 z-20">
          {slides.map((s, i) => (
            <button
              key={s.src}
              onClick={() => goTo(i)}
              aria-label={`Go to image ${i + 1}`}
              className="flex items-center justify-center h-4"
            >
              <motion.div
                animate={{
                  width: i === index ? 48 : 8,
                  backgroundColor: i === index ? '#CC1C1C' : '#4a4a4a',
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="h-2 rounded-full"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
