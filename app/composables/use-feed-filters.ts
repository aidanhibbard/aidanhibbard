import type { DateRange } from '~/interfaces/date-range'
import type { FeedEntry } from '~/interfaces/feed-entry'
import type { EntryKind } from '~/types/entry-kind'

export default (entries: Readonly<Ref<readonly FeedEntry[] | undefined>>) => {
  const range = ref<DateRange>()
  const kinds = ref<EntryKind[]>([])

  const kindOptions = computed(() => (Object.keys(entryKinds) as EntryKind[])
    .filter(kind => entries.value?.some(entry => entry.kind === kind)))
  // Days the feed can actually show, so the calendar can't offer an empty range.
  const bounds = computed<DateRange | undefined>(() => {
    const days = (entries.value ?? []).map(entry => isoDay(entry.date)).sort()
    if (!days.length) return undefined
    return { start: days[0]!, end: days[days.length - 1]! }
  })
  const filtered = computed(() => (entries.value ?? []).filter((entry) => {
    const day = isoDay(entry.date)
    if (range.value && (day < range.value.start || day > range.value.end)) return false
    return !kinds.value.length || kinds.value.includes(entry.kind)
  }))

  const clearFilters = (): void => {
    range.value = undefined
    kinds.value = []
  }

  return { range, kinds, kindOptions, bounds, filtered, clearFilters }
}
