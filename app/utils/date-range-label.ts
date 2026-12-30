import type { DateRange } from '~/interfaces/date-range'

const day = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

// Tight labels for narrow triggers: "Dec 14", "Dec 10–14", "Dec 28–Jan 3".
export const dateRangeLabel = (range: DateRange): string => {
  const start = new Date(range.start)
  const end = new Date(range.end)
  if (range.start === range.end) return day.format(start)
  const sameMonth = start.getUTCFullYear() === end.getUTCFullYear()
    && start.getUTCMonth() === end.getUTCMonth()
  return sameMonth
    ? `${day.format(start)}–${end.getUTCDate()}`
    : `${day.format(start)}–${day.format(end)}`
}
