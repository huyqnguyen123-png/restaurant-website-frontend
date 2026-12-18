import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

// Impressum and privacy links — must be reachable from every page.
export default function LegalLinks({ onNavigate, className = '' }: { onNavigate?: () => void; className?: string }) {
  const { t } = useTranslation()

  return (
    <div className={`flex items-center gap-3 text-xs text-gray-500 ${className}`}>
      <Link to="/impressum" onClick={onNavigate} className="py-1 hover:text-white transition-colors">
        {t('legal.impressum')}
      </Link>
      <span className="select-none">·</span>
      <Link to="/datenschutz" onClick={onNavigate} className="py-1 hover:text-white transition-colors">
        {t('legal.privacy')}
      </Link>
    </div>
  )
}

// Short note under the order and reservation forms.
export function FormPrivacyNotice() {
  const { t } = useTranslation()

  return (
    <p className="text-xs text-gray-500">
      {t('legal.formNotice')}{' '}
      <Link to="/datenschutz" className="underline hover:text-white">
        {t('legal.privacyLink')}
      </Link>
      .
    </p>
  )
}
