import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useCart } from '../../context/useCart'
import LegalLinks from '../LegalLinks'

const LANGUAGES = ['de', 'en'] as const

export default function MobileNav() {
  const { t, i18n } = useTranslation()
  const { totalItemCount } = useCart()
  const [open, setOpen] = useState(false)

  // While the menu is open, stop the page behind it from scrolling and
  // let Escape close it.
  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const close = () => setOpen(false)

  const navItems = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.menu'), path: '/menu' },
    { label: t('nav.order'), path: '/order' },
    { label: t('nav.reservation'), path: '/reservation' },
    { label: t('nav.about'), path: '/about' },
    { label: t('nav.gallery'), path: '/gallery' },
    { label: t('nav.contact'), path: '/contact' },
  ]

  return (
    <div className="lg:hidden w-full">
      <header className="flex items-center justify-between h-14 pl-4 pr-2 sm:pl-6 sm:pr-4 border-b border-white/[0.06] w-full">
        <Link to="/" onClick={close} className="flex items-center gap-2.5" aria-label="KIBI home">
          <img src="/Ava2.jpg" alt="Logo" className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg object-cover" />
          <span className="font-display text-base tracking-wide">KIBI</span>
        </Link>

        <div className="flex items-center">
          <Link
            to="/cart"
            onClick={close}
            className="relative flex items-center justify-center w-11 h-11 rounded-full text-gray-300 active:bg-white/10 transition-colors"
            aria-label="Cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-[22px] h-[22px]"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
            <AnimatePresence>
              {totalItemCount > 0 && (
                <motion.span
                  key={totalItemCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  className="absolute top-1.5 right-1 bg-primary text-white text-[9px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center"
                >
                  {totalItemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          {/* Two lines that turn into an X while the menu is open. */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="w-11 h-11 flex items-center justify-center rounded-full active:bg-white/10 transition-colors"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span className="relative block w-5 h-3">
              <motion.span
                className="absolute left-0 w-5 h-[1.5px] rounded-full bg-white"
                initial={false}
                animate={open ? { top: 5, rotate: 45 } : { top: 0, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
              <motion.span
                className="absolute left-0 h-[1.5px] rounded-full bg-white"
                initial={false}
                animate={open ? { top: 5, rotate: -45, width: 20 } : { top: 10, rotate: 0, width: 14 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Portalled to <body> (the sticky header's backdrop-blur would
          otherwise clip a fixed element). Sits just below the header, which
          stays visible above it with the X button. */}
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              key="mobile-menu"
              className="lg:hidden fixed inset-x-0 top-14 bottom-0 z-30 bg-background/95 backdrop-blur-xl flex flex-col pb-[max(1.25rem,env(safe-area-inset-bottom))]"
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <motion.nav
                className="flex-1 overflow-y-auto px-6 sm:px-8 pt-4"
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.035, delayChildren: 0.05 } } }}
              >
                {navItems.map((item) => (
                  <motion.div
                    key={item.path}
                    variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  >
                    <NavLink
                      to={item.path}
                      onClick={close}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `group flex items-center justify-between py-2.5 border-b border-white/[0.06] font-display text-[26px] leading-tight transition-colors ${
                          isActive ? 'text-primary' : 'text-white active:text-primary'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          <span
                            className={`h-1.5 w-1.5 rounded-full transition-colors ${isActive ? 'bg-primary' : 'bg-transparent'}`}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}
              </motion.nav>

              <motion.div
                className="px-6 sm:px-8 pt-4 flex flex-col gap-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15, ease: 'easeOut' }}
              >
                <div className="flex items-center gap-3">
                  {/* Language switch */}
                  <div className="shrink-0 inline-flex p-1 rounded-full bg-white/[0.06] border border-white/10">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => i18n.changeLanguage(lang)}
                        className={`relative px-3.5 h-10 rounded-full text-xs font-semibold tracking-wide transition-colors ${
                          i18n.language === lang ? 'text-black' : 'text-gray-400'
                        }`}
                      >
                        {i18n.language === lang && (
                          <motion.span
                            layoutId="mobile-lang-pill"
                            className="absolute inset-0 rounded-full bg-white"
                            transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                          />
                        )}
                        <span className="relative">{lang.toUpperCase()}</span>
                      </button>
                    ))}
                  </div>

                  <Link
                    to="/reservation"
                    onClick={close}
                    className="flex-1 flex items-center justify-center h-12 rounded-full bg-primary active:bg-primary-dark text-white text-sm font-semibold tracking-wide shadow-[0_10px_30px_-10px_rgba(220,38,38,0.8)] transition-colors"
                  >
                    {t('nav.bookTable')}
                  </Link>
                </div>

                <LegalLinks onNavigate={close} className="justify-center" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  )
}
