import { useTranslation } from 'react-i18next'
import { getShiftsForDate } from '../utils/businessHours'

// Reuses the same SHIFTS_BY_DAY data that already powers the Reservation
// page's time picker — so the hours shown here can never drift out of
// sync with the hours actually enforced when booking.
// Monday first, as is usual in Germany.
const DAY_KEYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']

// A fixed reference date for each day of the week (Jan 5-11, 2026 happens
// to be a Mon-Sun week) — only the day-of-week is used, the actual date is
// irrelevant since business hours don't vary by specific date.
const REFERENCE_DATES = [
  '2026-01-05', // Monday
  '2026-01-06', // Tuesday
  '2026-01-07', // Wednesday
  '2026-01-08', // Thursday
  '2026-01-09', // Friday
  '2026-01-10', // Saturday
  '2026-01-11', // Sunday
]

function hoursText(index: number, closed: string): string {
  const shifts = getShiftsForDate(REFERENCE_DATES[index])
  return shifts.length === 0 ? closed : shifts.map((s) => `${s.open}–${s.close}`).join(', ')
}

// compact: days in a row with the same hours share one line ("Di–Do"),
// for small spaces such as the footer.
export default function OpeningHoursList({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation()
  const closed = t('days.closed')

  if (compact) {
    const groups: { from: number; to: number; text: string }[] = []
    DAY_KEYS.forEach((_, index) => {
      const text = hoursText(index, closed)
      const last = groups[groups.length - 1]
      if (last && last.text === text) last.to = index
      else groups.push({ from: index, to: index, text })
    })
    const short = (i: number) => t(`daysShort.${DAY_KEYS[i]}`)

    return (
      <ul className="flex flex-col gap-1">
        {groups.map((g) => (
          <li key={g.from} className="flex justify-between text-[13px] gap-4">
            <span className="text-gray-400">{g.from === g.to ? short(g.from) : `${short(g.from)}–${short(g.to)}`}</span>
            <span className="font-medium text-right whitespace-nowrap">{g.text}</span>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className="flex flex-col gap-1.5">
      {DAY_KEYS.map((dayKey, index) => (
        <li key={dayKey} className="flex justify-between text-sm gap-4">
          <span className="text-gray-400">{t(`days.${dayKey}`)}</span>
          <span className="font-medium text-right whitespace-nowrap">{hoursText(index, closed)}</span>
        </li>
      ))}
    </ul>
  )
}
