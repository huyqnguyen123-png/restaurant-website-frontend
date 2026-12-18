import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import HeroSlideshow from '../components/HeroSlideshow'

export default function Home() {
  const { t } = useTranslation()

  return (
    // Phones: photo first, edge to edge right under the header, then the
    // text and buttons. Desktop: text left, photo right (unchanged).
    <div className="bg-background w-full lg:h-[calc(100vh-100px)] flex lg:items-center px-5 sm:px-8 lg:px-16 pb-10 sm:pb-12 lg:py-0 overflow-hidden">
      <div className="grid lg:grid-cols-[0.85fr_1fr] xl:grid-cols-[1.1fr_1.4fr] gap-4 sm:gap-10 lg:gap-6 xl:gap-12 lg:items-center w-full lg:h-[85%] max-w-[1600px] mx-auto">
        <div className="text-left z-10 flex flex-col justify-center">
          <p className="text-[#CC1C1C] text-xs md:text-sm lg:text-base tracking-[0.25em] font-medium mb-1 lg:mb-0 uppercase">
            {t('home.kicker')}
          </p>
          
          <h1 
            className="text-white text-[clamp(2.25rem,11vw,3rem)] sm:text-6xl lg:text-5xl xl:text-8xl leading-[0.95] mb-4 sm:mb-6"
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
          
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
            <Link
              to="/reservation"
              className="bg-[#CC1C1C] hover:bg-[#a51515] transition-colors text-white text-[11px] tracking-[0.15em] sm:tracking-[0.2em] font-bold px-6 py-4 sm:px-9 uppercase rounded-none whitespace-nowrap text-center"
            >
              {t('home.makeReservation')}
            </Link>
            <Link
              to="/order"
              className="border border-white/30 hover:border-[#CC1C1C] hover:text-[#CC1C1C] transition-colors text-white text-[11px] tracking-[0.15em] sm:tracking-[0.2em] font-bold px-6 py-4 sm:px-9 uppercase rounded-none whitespace-nowrap text-center"
            >
              {t('home.orderOnline')}
            </Link>
          </div>
        </div>

        <div className="order-first lg:order-none -mx-5 sm:-mx-8 lg:mx-0 relative lg:h-full flex items-center justify-center lg:justify-end">
          <HeroSlideshow images={['/Ava1.jpg', '/sushi.jpg', '/download.jpg']} />
        </div>
      </div>
    </div>
  )
}