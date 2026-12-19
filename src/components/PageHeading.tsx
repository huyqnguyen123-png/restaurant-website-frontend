import { Trans } from 'react-i18next'
import WithJapanese from './WithJapanese'

// Page title in the same style as the Home sections: small red kicker and
// a serif headline. The translation marks the accent word with <hl>…</hl>
// (red italics); the title wraps naturally, so short English titles like
// "Our story" stay on one line instead of breaking after one word.
export default function PageHeading({
  kicker,
  titleKey,
  className = '',
}: {
  kicker: string
  titleKey: string
  className?: string
}) {
  return (
    <div className={className}>
      <p className="text-primary text-xs sm:text-sm tracking-[0.3em] uppercase font-medium mb-4"><WithJapanese text={kicker} /></p>
      <h1 className="font-display text-[clamp(2.6rem,10vw,4.5rem)] leading-[1.05] text-white text-balance">
        <Trans i18nKey={titleKey} components={{ hl: <span className="text-primary italic" /> }} />
      </h1>
    </div>
  )
}
