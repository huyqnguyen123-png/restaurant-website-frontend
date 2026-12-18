import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

// Shared layout for the Impressum and Datenschutzerklärung. Both are
// legally required in German, so the text stays German in every language.
export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const { i18n } = useTranslation()

  return (
    <div className="px-4 lg:px-12 py-6 lg:py-12 max-w-3xl">
      <h1 className="font-display text-3xl lg:text-4xl mb-6">{title}</h1>
      {i18n.language !== 'de' && (
        <p className="text-sm text-gray-400 mb-6 italic">This legal page is provided in German only.</p>
      )}
      <div className="flex flex-col gap-8 text-sm sm:text-base leading-relaxed text-gray-300 select-text">
        {children}
      </div>
    </div>
  )
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg sm:text-xl font-semibold text-white">{title}</h2>
      {children}
    </section>
  )
}

// Shows a highlighted placeholder for details the owner still has to fill
// in (src/utils/legalInfo.ts), so a missing entry is impossible to overlook.
export function Fill({ value, label }: { value: string; label: string }) {
  if (value.trim() !== '') return <>{value}</>
  return <span className="bg-yellow-300 text-black px-1 rounded">[bitte eintragen: {label}]</span>
}
