import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Trans, useTranslation } from 'react-i18next'
import Reveal from './Reveal'
import StatementBanner from './StatementBanner'
import WithJapanese from '../WithJapanese'

// All photos used below the hero, in one place, so they are easy to swap
// once more photos of the restaurant are available.
const PHOTOS = {
  roll: { small: '/home/sushi-roll-900.jpg', large: '/home/sushi-roll-1600.jpg' },
  nigiri: { small: '/home/nigiri-shrimp-900.jpg', large: '/home/nigiri-shrimp-1600.jpg' },
  sushiBar: '/home/sushi-chef-800.jpg',
  wokKitchen: '/download.jpg',
  interior: '/home/interior-900.jpg',
  terrace: { small: '/home/terrace-900.jpg', large: '/home/terrace-1440.jpg' },
  warmDish: '/home/warm-dish-800.jpg',
  handRolled: '/home/hand-rolled-800.jpg',
  freshCut: '/home/fresh-cut-800.jpg',
}

const STATS = [
  { value: '5+', key: 'experience' },
  { value: '100+', key: 'specialties' },
  { value: '2000+', key: 'customers' },
] as const

const SECTION_X = 'px-5 sm:px-8 lg:px-16'

function Kicker({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-primary text-xs sm:text-sm tracking-[0.3em] uppercase font-medium ${className}`}>
      {typeof children === 'string' ? <WithJapanese text={children} /> : children}
    </p>
  )
}

function Intro() {
  const { t } = useTranslation()
  return (
    <section className={`${SECTION_X} py-20 sm:py-28 lg:py-36`}>
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <Kicker className="mb-6">{t('home.introKicker')}</Kicker>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-display text-[clamp(1.6rem,6.4vw,2.9rem)] leading-[1.25] text-gray-200">
            <Trans i18nKey="home.intro" components={{ hl: <span className="text-primary italic" /> }} />
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-12 sm:mt-16 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
            {STATS.map((stat) => (
              <div key={stat.key}>
                <p className="font-display text-3xl sm:text-5xl text-white">{stat.value}</p>
                <p className="mt-1 text-[10px] sm:text-xs text-gray-500 uppercase tracking-[0.15em] leading-snug">
                  {t(`about.stats.${stat.key}`)}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Photo({
  src,
  caption,
  className = '',
  aspect = 'aspect-[4/5]',
}: {
  src: string
  caption: string
  className?: string
  aspect?: string
}) {
  return (
    <figure className={className}>
      <div className={`overflow-hidden rounded-2xl bg-surface ${aspect}`}>
        <img
          src={src}
          alt={caption}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-105"
        />
      </div>
      <figcaption className="mt-3 text-xs tracking-[0.2em] uppercase text-gray-500">{caption}</figcaption>
    </figure>
  )
}

function Welcome() {
  const { t } = useTranslation()
  return (
    <section className={`${SECTION_X} py-20 sm:py-28 lg:py-36`}>
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <div className="lg:order-2">
          <Reveal>
            <Kicker className="mb-4">{t('home.welcomeKicker')}</Kicker>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-[clamp(2.4rem,9vw,4rem)] leading-[1.02] text-white">
              {t('home.welcomeTitleLine1')}
              <br />
              <span className="text-primary">{t('home.welcomeTitleLine2')}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-gray-400 text-[15px] sm:text-base leading-relaxed max-w-[52ch]">
              {t('home.welcomeText')}
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <blockquote className="mt-8 border-l-2 border-primary pl-5">
              <p className="font-display italic text-xl sm:text-2xl text-gray-200 leading-snug">
                “{t('home.welcomeQuote')}”
              </p>
              <footer className="mt-2 text-xs tracking-[0.2em] uppercase text-gray-500">{t('home.welcomeQuoteBy')}</footer>
            </blockquote>
          </Reveal>
          <Reveal delay={0.4}>
            <Link
              to="/about"
              className="group mt-10 inline-flex items-center gap-3 h-12 px-6 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-sm font-semibold transition-colors"
            >
              {t('home.ourStory')}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </Reveal>
        </div>

        {/* Two photos, the second set lower for a relaxed, editorial look. */}
        <div className="lg:order-1 grid grid-cols-2 gap-4 sm:gap-6">
          <Reveal>
            <Photo src={PHOTOS.sushiBar} caption={t('home.captionSushi')} />
          </Reveal>
          <Reveal delay={0.15} className="mt-12 sm:mt-20">
            <Photo src={PHOTOS.wokKitchen} caption={t('home.captionWok')} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// Staggered photo wall of the restaurant, inspired by an editorial layout:
// two columns on phones, three on desktop, each column starting a little
// lower than the one before.
function Collage() {
  const { t } = useTranslation()
  const tall = 'aspect-[4/5]'
  const square = 'aspect-square'
  const items = {
    interior: { src: PHOTOS.interior, caption: t('home.collage.interior'), aspect: tall },
    warmDish: { src: PHOTOS.warmDish, caption: t('home.collage.warmDish'), aspect: square },
    handRolled: { src: PHOTOS.handRolled, caption: t('home.collage.handRolled'), aspect: square },
    freshCut: { src: PHOTOS.freshCut, caption: t('home.collage.freshCut'), aspect: square },
  }
  type Key = keyof typeof items
  // Phones: two staggered columns. Desktop: four. The terrace closes the
  // wall as one wide photo underneath.
  const phoneColumns: Key[][] = [
    ['interior', 'freshCut'],
    ['warmDish', 'handRolled'],
  ]
  const desktopColumns: Key[][] = [['interior'], ['warmDish'], ['handRolled'], ['freshCut']]

  const renderColumns = (columns: Key[][], offsets: string[], className: string) => (
    <div className={className}>
      {columns.map((column, ci) => (
        <div key={ci} className={`flex flex-col gap-4 sm:gap-6 ${offsets[ci]}`}>
          {column.map((key, i) => (
            <Reveal key={key} delay={(ci + i) * 0.08}>
              <Photo {...items[key]} />
            </Reveal>
          ))}
        </div>
      ))}
    </div>
  )

  return (
    <section className={`${SECTION_X} py-20 sm:py-28 lg:py-36`}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-16 items-end mb-12 sm:mb-16">
          <div>
            <Reveal>
              <Kicker className="mb-4">{t('home.collageKicker')}</Kicker>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-[clamp(2.4rem,9vw,4rem)] leading-[1.02] text-white">
                {t('home.collageTitleLine1')}
                <br />
                <span className="text-primary italic">{t('home.collageTitleLine2')}</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="text-gray-400 text-[15px] sm:text-base leading-relaxed max-w-[52ch]">{t('home.collageText')}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/gallery"
                className="group inline-flex items-center gap-3 h-12 px-6 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-sm font-semibold transition-colors"
              >
                {t('home.toGallery')}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/menu"
                className="group inline-flex items-center gap-3 h-12 px-6 rounded-full text-sm font-semibold text-primary hover:text-white transition-colors"
              >
                {t('home.toMenu')}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </Reveal>
        </div>

        {renderColumns(phoneColumns, ['', 'mt-12'], 'grid grid-cols-2 gap-4 sm:gap-6 lg:hidden')}
        {renderColumns(desktopColumns, ['', 'mt-20', 'mt-8', 'mt-28'], 'hidden lg:grid grid-cols-4 gap-6 items-start')}

        <Reveal className="mt-4 sm:mt-6 lg:mt-10">
          <figure>
            <div className="overflow-hidden rounded-2xl bg-surface aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]">
              <img
                src={PHOTOS.terrace.large}
                srcSet={`${PHOTOS.terrace.small} 900w, ${PHOTOS.terrace.large} 1440w`}
                sizes="(min-width: 1024px) 70vw, 100vw"
                alt={t('home.collage.terrace')}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out hover:scale-105"
              />
            </div>
            <figcaption className="mt-3 text-xs tracking-[0.2em] uppercase text-gray-500">{t('home.collage.terrace')}</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}

const ICONS = {
  dineIn: 'M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75-1.5.75a3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0L3 16.5m15-3.379a48.474 48.474 0 0 0-6-.371c-2.032 0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 0 1 3 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 0 1 6 13.12M12.265 3.11a.375.375 0 1 1-.53 0L12 2.845l.265.265Zm-3 0a.375.375 0 1 1-.53 0L9 2.845l.265.265Zm6 0a.375.375 0 1 1-.53 0L15 2.845l.265.265Z',
  pickup: 'M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z',
  catering: 'M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z',
}

function Experiences() {
  const { t } = useTranslation()
  const cards = [
    { key: 'dineIn', to: '/reservation' },
    { key: 'pickup', to: '/order' },
    { key: 'catering', to: '/contact' },
  ] as const

  return (
    <section className={`${SECTION_X} py-20 sm:py-28 lg:py-32`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <Reveal>
            <Kicker className="mb-4">{t('home.experiencesKicker')}</Kicker>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-[clamp(2.2rem,8vw,3.75rem)] leading-tight text-white">
              {t('home.experiencesTitle')}
            </h2>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
          {cards.map((card, i) => (
            <Reveal key={card.key} delay={i * 0.1}>
              <Link
                to={card.to}
                className="group h-full flex flex-col rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-6 sm:p-8 hover:border-primary/50 transition-colors"
              >
                <span className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d={ICONS[card.key]} />
                  </svg>
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-white">{t(`home.experiences.${card.key}.title`)}</h3>
                <p className="mt-3 text-gray-400 text-[15px] leading-relaxed flex-1">{t(`home.experiences.${card.key}.text`)}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {t(`home.experiences.${card.key}.cta`)}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function HomeSections() {
  const { t } = useTranslation()
  return (
    <>
      <Intro />
      <StatementBanner
        image={PHOTOS.roll}
        alt={t('home.altRoll')}
        kicker={t('home.statement1Kicker')}
        lines={t('home.statement1', { returnObjects: true }) as string[]}
      />
      <Welcome />
      <Collage />
      <StatementBanner
        image={PHOTOS.nigiri}
        alt={t('home.altNigiri')}
        kicker={t('home.statement2Kicker')}
        lines={t('home.statement2', { returnObjects: true }) as string[]}
        align="right"
      />
      <Experiences />
    </>
  )
}
