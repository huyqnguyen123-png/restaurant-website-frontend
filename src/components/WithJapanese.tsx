import { Fragment } from 'react'

// Kana, kanji and full-width forms.
const JAPANESE_RUN = /([\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]+(?:[\s·]*[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]+)*)/

/**
 * Renders text with every Japanese run wrapped in lang="ja", so browsers
 * draw it with Japanese glyphs instead of the Chinese forms they may pick
 * for a German or English page.
 */
export default function WithJapanese({ text }: { text: string }) {
  const parts = text.split(JAPANESE_RUN)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} lang="ja" className="font-ja">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}
