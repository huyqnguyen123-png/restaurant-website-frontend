import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import HeroSlideshow from '../components/HeroSlideshow'
import HomeSections from '../components/home/HomeSections'
import WithJapanese from '../components/WithJapanese'

export default function Home() {
  const { t } = useTranslation()

  return (
    <>
    {/* Phones: photo first, edge to edge right under the header, then the
        text and buttons. Desktop: text left, photo right (unchanged). */}
    <div className="bg-background w-full lg:h-[calc(100vh-100px)] flex lg:items-center px-5 sm:px-8 lg:px-16 pb-10 sm:pb-12 lg:py-0 overflow-hidden">
      <div className="grid lg:grid-cols-[0.85fr_1fr] xl:grid-cols-[1.1fr_1.4fr] gap-4 sm:gap-10 lg:gap-6 xl:gap-12 lg:items-center w-full lg:h-[85%] max-w-[1600px] mx-auto">
        <div className="text-left z-10 flex flex-col justify-center">
          <p className="text-[#CC1C1C] text-xs md:text-sm lg:text-base tracking-[0.25em] font-medium mb-1 lg:mb-0 uppercase">
            <WithJapanese text={t('home.kicker')} />
          </p>
          
          <h1 
            className="text-white text-[clamp(2.25rem,11vw,3rem)] sm:text-6xl lg:text-5xl xl:text-7xl 2xl:text-8xl leading-[0.95] mb-4 sm:mb-6"
            style={{ 
              fontFamily: 'var(--font-hero)',
              fontOpticalSizing: 'auto',
              fontWeight: 600
            }}
          >
            {t('home.titleLine1')}
            <br />
            <span className="text-[#CC1C1C]">{t('home.titleLine2')}</span>
          </h1>
          
          <p className="text-[#9ca3af] sm:max-w-[46ch] lg:max-w-[340px] text-[15px] sm:text-base lg:text-sm leading-relaxed mb-7 sm:mb-8 lg:mb-10">
            {t('home.description')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/reservation"
              className="group inline-flex items-center justify-center gap-2.5 h-[52px] px-7 rounded-full bg-[#CC1C1C] hover:bg-[#b51818] active:scale-[0.98] text-white text-[15px] font-semibold shadow-[0_10px_30px_-10px_rgba(204,28,28,0.85)] transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
              </svg>
              {t('home.makeReservation')}
            </Link>
            <Link
              to="/order"
              className="group inline-flex items-center justify-center gap-2.5 h-[52px] px-7 rounded-full bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 active:scale-[0.98] text-white text-[15px] font-semibold backdrop-blur transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.7} stroke="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" />
              </svg>
              {t('home.orderOnline')}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
          </div>
        </div>

        <div className="order-first lg:order-none -mx-5 sm:-mx-8 lg:mx-0 relative lg:h-full flex items-center justify-center lg:justify-end">
          <HeroSlideshow
            slides={[
              { src: '/hero/sushi-platter-1080.jpg', small: '/hero/sushi-platter-720.jpg', alt: t('home.heroAlt.sushi') },
              { src: '/hero/sashimi-1080.jpg', small: '/hero/sashimi-720.jpg', alt: t('home.heroAlt.sashimi') },
              { src: '/hero/bonsai-platter-1080.jpg', small: '/hero/bonsai-platter-720.jpg', alt: t('home.heroAlt.platter') },
            ]}
          />
        </div>
      </div>
    </div>

    <HomeSections />
    </>
  )
}