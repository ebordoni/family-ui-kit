import type { FamilyStatusTone } from './FamilyStatusBadge'

export type FamilyCalendarDay = { date: string; label: string; tone?: FamilyStatusTone; disabled?: boolean; marker?: string }
export type FamilyMonthCalendarProps = {
  month: string
  label: string
  weekdays: readonly [string, string, string, string, string, string, string]
  days?: readonly FamilyCalendarDay[]
  selectedDate?: string
  today?: string
  onSelect: (date: string) => void
  dateLabel?: (date: string) => string
}

/** Date are ISO calendar days. Weekdays and grid start on Monday. */
export function FamilyMonthCalendar({ month, label, weekdays, days = [], selectedDate, today, onSelect, dateLabel = (date) => date }: FamilyMonthCalendarProps) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month) || month.startsWith('0000-')) throw new RangeError('month must be YYYY-MM, years 0001–9999')
  const [year, monthNumber] = month.split('-').map(Number)
  const first = new Date(0)
  first.setUTCFullYear(year, monthNumber - 1, 1)
  first.setUTCHours(0, 0, 0, 0)
  const leading = (first.getUTCDay() + 6) % 7
  const last = new Date(first)
  last.setUTCMonth(monthNumber, 0)
  const dayCount = last.getUTCDate()
  const cells = Math.ceil((leading + dayCount) / 7) * 7
  const byDate = new Map(days.map((day) => [day.date, day]))
  return <div className="family-month-grid" role="group" aria-label={label}>
    {weekdays.map((day, index) => <span className="family-weekday" key={index} aria-hidden="true">{day}</span>)}
    {Array.from({ length: cells }, (_, cell) => {
      const dayNumber = cell - leading + 1
      if (dayNumber < 1 || dayNumber > dayCount) return <span key={cell} aria-hidden="true" />
      const date = `${month}-${String(dayNumber).padStart(2, '0')}`
      const day = byDate.get(date)
      return <button key={cell} type="button" className="family-calendar-day" data-tone={day?.tone} data-marked={Boolean(day) || undefined}
        aria-current={date === today ? 'date' : undefined} aria-pressed={selectedDate === date} aria-label={[dateLabel(date), day?.label].filter(Boolean).join(', ')}
        disabled={day?.disabled} onClick={() => onSelect(date)}><span>{dayNumber}</span>{day?.marker && <span className="family-calendar-marker" aria-hidden="true">{day.marker}</span>}</button>
    })}
  </div>
}
