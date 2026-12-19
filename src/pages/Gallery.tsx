import { useCallback, useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { galleryApi } from '../api/galleryApi'
import type { GalleryCategory } from '../types/gallery'
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/galleryPhotos'
import PageHeading from '../components/PageHeading'

const CATEGORIES: { key: GalleryCategory | 'all'; labelKey: string }[] = [
  { key: 'all', labelKey: 'gallery.categories.all' },
  { key: 'FOOD', labelKey: 'gallery.categories.food' },
  { key: 'RESTAURANT', labelKey: 'gallery.categories.restaurant' },
  { key: 'CHEFS', labelKey: 'gallery.categories.chefs' },
  { key: 'DRINKS', labelKey: 'gallery.categories.drinks' },
  { key: 'EVENTS', labelKey: 'gallery.categories.events' },
]

export default function Gallery() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'en' ? 'en' : 'de'
  // Built-in photos show right away; any added through the admin API are
  // appended once they arrive.
  const [extraPhotos, setExtraPhotos] = useState<GalleryPhoto[]>([])
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | 'all'>('all')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  useEffect(() => {
    galleryApi
      .getAll()
      .then((images) =>
        setExtraPhotos(
          images.map((img) => ({
            src: img.imageUrl,
            thumb: img.imageUrl,
            category: img.category,
            alt: { de: '', en: '' },
            width: 4,
            height: 5,
          })),
        ),
      )
      .catch(() => {})
  }, [])

  const allPhotos = useMemo(() => [...GALLERY_PHOTOS, ...extraPhotos], [extraPhotos])
  const photos = activeCategory === 'all' ? allPhotos : allPhotos.filter((p) => p.category === activeCategory)
  // Only offer categories that actually have photos.
  const categories = CATEGORIES.filter((c) => c.key === 'all' || allPhotos.some((p) => p.category === c.key))

  return (
    <div className="px-4 sm:px-6 lg:px-12 py-8 lg:py-12">
      <PageHeading kicker={t('gallery.kicker')} titleKey="gallery.heading" className="mb-6 lg:mb-10" />

      <div className="flex gap-2 mb-6 lg:mb-8 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 overflow-x-auto no-scrollbar lg:flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`shrink-0 px-4 h-10 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat.key ? 'bg-primary text-white' : 'bg-surface text-gray-300 hover:text-white'
            }`}
          >
            {t(cat.labelKey)}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Masonry: photos keep their own shape, columns fill top to bottom. */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="columns-2 md:columns-3 xl:columns-4 gap-2 sm:gap-3 lg:gap-4"
        >
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              onClick={() => setOpenIndex(index)}
              className="group relative block w-full mb-2 sm:mb-3 lg:mb-4 break-inside-avoid overflow-hidden rounded-xl bg-surface"
              style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              aria-label={photo.alt[lang] || t('gallery.open')}
            >
              <img
                src={photo.thumb}
                alt={photo.alt[lang]}
                width={photo.width}
                height={photo.height}
                loading={index < 6 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </motion.div>
      </AnimatePresence>

      {photos.length === 0 && <p className="text-gray-500 text-center py-12">{t('gallery.empty')}</p>}

      <AnimatePresence>
        {openIndex !== null && photos[openIndex] && (
          <Lightbox
            photos={photos}
            index={openIndex}
            onChange={setOpenIndex}
            onClose={() => setOpenIndex(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

function Lightbox({
  photos,
  index,
  onChange,
  onClose,
}: {
  photos: GalleryPhoto[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'en' ? 'en' : 'de'
  const [direction, setDirection] = useState(0)
  const photo = photos[index]

  const go = useCallback(
    (step: number) => {
      setDirection(step)
      onChange((index + step + photos.length) % photos.length)
    },
    [index, onChange, photos.length],
  )

  // Arrow keys to browse, Escape to close, and no page scrolling behind it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [go, onClose])

  const arrowClass =
    'hidden sm:flex absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur items-center justify-center text-2xl transition-colors'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black flex flex-col"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex items-center justify-between px-4 h-14 shrink-0 text-sm text-gray-400">
        <span>
          {index + 1} / {photos.length}
        </span>
        <button
          onClick={onClose}
          className="w-11 h-11 -mr-2 flex items-center justify-center text-2xl text-white"
          aria-label={t('gallery.close')}
        >
          ✕
        </button>
      </div>

      <div className="relative flex-1 min-h-0 flex items-center justify-center px-2 sm:px-20 overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.img
            key={photo.src}
            src={photo.src}
            alt={photo.alt[lang]}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            // Swipe left/right on phones.
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1)
              else if (info.offset.x > 60) go(-1)
            }}
            className="max-w-full max-h-full object-contain rounded-lg select-none touch-pan-y"
          />
        </AnimatePresence>

        <button
          onClick={(e) => {
            e.stopPropagation()
            go(-1)
          }}
          className={`${arrowClass} left-4`}
          aria-label={t('gallery.previous')}
        >
          ‹
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation()
            go(1)
          }}
          className={`${arrowClass} right-4`}
          aria-label={t('gallery.next')}
        >
          ›
        </button>
      </div>

      <p className="shrink-0 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] text-center text-sm text-gray-400 min-h-12">
        {photo.alt[lang]}
      </p>
    </motion.div>
  )
}
