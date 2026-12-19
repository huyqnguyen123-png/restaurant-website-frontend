import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import OpeningHoursList from '../OpeningHoursList'
import LegalLinks from '../LegalLinks'
import { RESTAURANT_ADDRESS, RESTAURANT_EMAIL, RESTAURANT_PHONE } from '../../utils/restaurantInfo'

const [STREET, CITY] = RESTAURANT_ADDRESS.split(', ')
// A plain link: nothing is sent to Google unless the visitor clicks it.
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`KIBI ${RESTAURANT_ADDRESS}`)}`

function Heading({ children }: { children: string }) {
  return <h3 className="text-xs tracking-[0.25em] uppercase text-primary font-semibold mb-4">{children}</h3>
}

// extraBottomSpace: on pages with a fixed bottom bar on phones (cart bar,
// add-to-cart bar), keep the last footer line from hiding behind it.
export default function Footer({ extraBottomSpace = false }: { extraBottomSpace?: boolean }) {
  const { t } = useTranslation()

  return (
    <footer
      className={`border-t border-white/[0.06] bg-[#070707] px-5 sm:px-8 lg:px-16 pt-14 sm:pt-16 ${
        extraBottomSpace ? 'pb-28 lg:pb-6' : 'pb-[max(1.5rem,env(safe-area-inset-bottom))]'
      }`}
    >
      <div className="max-w-6xl mx-auto grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_minmax(17rem,1.3fr)] lg:gap-10">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <img src="/Ava2.jpg" alt="KIBI Logo" className="w-11 h-11 rounded-lg object-cover" />
            <span>
              <span className="block font-display text-xl leading-none">KIBI</span>
              <span className="block text-[10px] tracking-[0.25em] uppercase text-gray-500 mt-1">Asian Cuisine</span>
            </span>
          </Link>
          <p className="mt-5 text-sm text-gray-400 leading-relaxed max-w-[30ch]">{t('footer.tagline')}</p>
          <a
            href="https://www.instagram.com/kibiori/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm text-gray-300 hover:text-primary transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-5 h-5" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
            </svg>
            @kibiori
          </a>
        </div>

        <div>
          <Heading>{t('footer.address')}</Heading>
          <address className="not-italic text-sm text-gray-300 leading-relaxed">
            {STREET}
            <br />
            {CITY}
          </address>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-primary transition-colors"
          >
            {t('footer.directions')}
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>

        <div>
          <Heading>{t('footer.contact')}</Heading>
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <a href={`tel:${RESTAURANT_PHONE.replace(/\s/g, '')}`} className="text-gray-300 hover:text-primary transition-colors">
                {RESTAURANT_PHONE}
              </a>
            </li>
            <li>
              <a href={`mailto:${RESTAURANT_EMAIL}`} className="text-gray-300 hover:text-primary transition-colors break-all">
                {RESTAURANT_EMAIL}
              </a>
            </li>
            <li className="pt-2">
              <Link
                to="/reservation"
                className="inline-flex items-center h-10 px-5 rounded-full bg-primary hover:bg-primary-dark text-white text-sm font-semibold transition-colors"
              >
                {t('home.makeReservation')}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <Heading>{t('footer.hours')}</Heading>
          <OpeningHoursList />
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
        <p>© {new Date().getFullYear()} KIBI – Asian Cuisine</p>
        <LegalLinks />
      </div>
    </footer>
  )
}
