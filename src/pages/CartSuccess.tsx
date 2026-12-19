import { useLocation, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import SuccessScreen from '../components/ui/SuccessScreen'
import { formatDateDDMMYYYY } from '../utils/businessHours'

interface LocationState {
  customerName: string
  date: string
  time: string
  total: number
}

export default function CartSuccess() {
  const { t } = useTranslation()
  const location = useLocation()
  const state = location.state as LocationState | undefined

  if (!state) {
    return <Navigate to="/order" replace />
  }

  return (
    <SuccessScreen
      title={t('orderSuccess.title')}
      message={t('orderSuccess.message')}
      backLabel={t('orderSuccess.backToHome')}
    >
      <p className="text-sm text-gray-400 mb-1">{t('cart.fullName')}</p>
      <p className="font-semibold mb-4">{state.customerName}</p>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-gray-400 mb-1">{t('cart.pickupDate')}</p>
          <p className="font-semibold">{formatDateDDMMYYYY(state.date)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400 mb-1">{t('cart.pickupTime')}</p>
          <p className="font-semibold">{state.time}</p>
        </div>
      </div>

      <p className="text-sm text-gray-400 mt-4 mb-1">{t('cart.total')}</p>
      <p className="font-semibold text-primary text-lg">€{state.total.toFixed(2)}</p>
    </SuccessScreen>
  )
}
