<script setup lang="ts">
import type { DateRange } from '~/interfaces/date-range'
import type { EntryKind } from '~/types/entry-kind'
import { useResizeObserver, useWindowScroll } from '@vueuse/core'

const props = defineProps<{
  dates: string[]
  grid: HTMLElement | null
  kindOptions: EntryKind[]
  bounds?: DateRange
}>()

const range = defineModel<DateRange | undefined>('range')
const kinds = defineModel<EntryKind[]>('kinds', { default: () => [] })

const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
const longDate = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' })
const monthDate = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })
const weekdayDate = new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'UTC' })
// Just below the sticky header and the mobile date bar: the shower names the day
// of the entry at the top of what you can see.
const ANCHOR_Y = 112

const { y } = useWindowScroll()
const current = ref(0)
// The looping feed returns to the same dates in later batches.
const days = computed(() => props.dates.flatMap((date, index) => {
  if (date === props.dates[index - 1]) return []
  const value = new Date(date)
  return [{
    date,
    label: shortDate.format(value),
    fullLabel: longDate.format(value),
    monthLabel: monthDate.format(value),
    weekdayLabel: weekdayDate.format(value),
    dayNumber: String(value.getUTCDate()),
    index,
  }]
}))
const active = computed(() => props.dates.length ? props.dates[current.value % props.dates.length] : undefined)
const activeDay = computed(() => days.value.find(day => day.date === active.value))

// Split a shared row in reading order so even a single-entry day gets a turn.
const readingStart = (tile: Element, grid: DOMRect) => {
  const rect = tile.getBoundingClientRect()
  return rect.top + rect.height * (rect.left - grid.left) / grid.width
}

const updateDay = () => {
  if (!props.grid) return
  const grid = props.grid.getBoundingClientRect()
  const tiles = props.grid.children
  let low = 0
  let high = tiles.length
  while (low < high) {
    const mid = Math.floor((low + high) / 2)
    if (readingStart(tiles[mid]!, grid) <= ANCHOR_Y) low = mid + 1
    else high = mid
  }
  current.value = Math.max(0, low - 1)
}

watch(y, updateDay, { flush: 'post' })
useResizeObserver(() => props.grid, updateDay)
</script>

<template>
  <aside
    class="sticky top-[61px] z-20 flex h-10 items-center gap-3 bg-background px-4 sm:top-[69px] lg:top-0 lg:h-svh lg:flex-col lg:items-stretch lg:gap-0 lg:justify-start lg:bg-transparent lg:px-0 lg:pt-20"
  >
    <!-- Mobile: the date you're reading, flanked by filters -->
    <Separator class="min-w-0 flex-1 lg:hidden" />
    <div class="flex min-w-0 items-center gap-2 lg:hidden">
      <time
        :datetime="active"
        class="truncate font-mono text-xs tracking-wide text-muted-foreground"
      >{{ activeDay?.fullLabel }}</time>
      <FeedFilters
        v-model:range="range"
        v-model:kinds="kinds"
        layout="bar"
        :kind-options="kindOptions"
        :bounds="bounds"
      />
    </div>
    <Separator class="min-w-0 flex-1 lg:hidden" />

    <!-- Desktop: the same date, stacked in the rail with room for the filters -->
    <div class="hidden lg:flex lg:flex-col lg:gap-4">
      <time
        :datetime="active"
        class="flex flex-col items-center"
      >
        <span class="font-mono text-xs font-semibold tracking-widest text-muted-foreground uppercase">
          {{ activeDay?.monthLabel }}
        </span>
        <span class="text-5xl leading-none font-semibold tracking-tight tabular-nums">
          {{ activeDay?.dayNumber }}
        </span>
        <span class="mt-1.5 font-mono text-xs font-medium tracking-wide text-muted-foreground">
          {{ activeDay?.weekdayLabel }}
        </span>
      </time>
      <Separator />
      <FeedFilters
        v-model:range="range"
        v-model:kinds="kinds"
        layout="stack"
        :kind-options="kindOptions"
        :bounds="bounds"
      />
    </div>
  </aside>
</template>
