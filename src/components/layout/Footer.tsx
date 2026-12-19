import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import OpeningHoursList from '../OpeningHoursList'
import LegalLinks from '../LegalLinks'
import { RESTAURANT_ADDRESS, RESTAURANT_EMAIL, RESTAURANT_PHONE } from '../../utils/restaurantInfo'

const [STREET, CITY] = RESTAURANT_ADDRESS.split(', ')
const [EMAIL_NAME, EMAIL_DOMAIN] = RESTAURANT_EMAIL.split('@')
// A plain link: nothing is sent to Google unless the visitor clicks it.
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`KIBI ${RESTAURANT_ADDRESS}`)}`

function Heading({ children }: { children: string }) {
  return <h3 className="text-[11px] tracking-[0.25em] uppercase text-primary font-semibold mb-2.5">{children}</h3>
}

const linkClass = 'text-gray-300 hover:text-primary transition-colors'

// extraBottomSpace: on pages with a fixed bottom bar on phones (cart bar,
// add-to-cart bar), keep the last footer line from hiding behind it.
export default function Footer({ extraBottomSpace = false }: { extraBottomSpace?: boolean }) {
  const { t } = useTranslation()

  return (
    <footer
      className={`border-t border-white/[0.06] bg-[#070707] px-5 sm:px-8 lg:px-16 pt-8 sm:pt-10 text-[13px] ${
        extraBottomSpace ? 'pb-28 lg:pb-5' : 'pb-[max(1.25rem,env(safe-area-inset-bottom))]'
      }`}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-[1fr_1fr_1fr_minmax(15rem,1.1fr)] lg:gap-10">
        {/* Logo + Instagram on one line */}
        <div className="col-span-2 lg:col-span-1 flex items-center justify-between lg:flex-col lg:items-start lg:justify-start lg:gap-4">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <img src="/Ava2.jpg" alt="KIBI Logo" className="w-9 h-9 rounded-lg object-cover" />
            <span>
              <span className="block font-display text-lg leading-none">KIBI</span>
              <span className="block text-[9px] tracking-[0.25em] uppercase text-gray-500 mt-0.5">Asian Cuisine</span>
            </span>
          </Link>
          <a
            href="https://www.instagram.com/kibiori/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className={`inline-flex items-center gap-2 ${linkClass}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-5 h-5" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
            </svg>
            <span>@kibiori</span>
          </a>
        </div>

        <div>
          <Heading>{t('footer.address')}</Heading>
          <address className="not-italic text-gray-300 leading-relaxed">
            {STREET}
            <br />
            {CITY}
          </address>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-1.5 inline-flex items-center gap-1 font-semibold text-white hover:text-primary transition-colors"
          >
            {t('footer.directions')}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>

        <div className="min-w-0">
          <Heading>{t('footer.contact')}</Heading>
          <ul className="flex flex-col gap-1 leading-relaxed">
            <li>
              <a href={`tel:${RESTAURANT_PHONE.replace(/\s/g, '')}`} className={linkClass}>
                {RESTAURANT_PHONE}
              </a>
            </li>
            <li>
              {/* On narrow phones, wrap before the "@" rather than mid-word. */}
              <a href={`mailto:${RESTAURANT_EMAIL}`} className={linkClass}>
                {EMAIL_NAME}
                <wbr />@{EMAIL_DOMAIN}
              </a>
            </li>
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <Heading>{t('footer.hours')}</Heading>
          <OpeningHoursList compact />
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-7 pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-3 text-xs text-gray-500">
        <p>© {new Date().getFullYear()} KIBI – Asian Cuisine</p>
        <LegalLinks />
      </div>
    </footer>
  )
}
