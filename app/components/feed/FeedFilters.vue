<script setup lang="ts">
import type { DateValue } from '@internationalized/date'
import type { DateRange as CalendarDateRange } from 'reka-ui'
import type { DateRange } from '~/interfaces/date-range'
import type { EntryKind } from '~/types/entry-kind'
import { CalendarRange, Tags, X } from '@lucide/vue'
import { parseDate } from '@internationalized/date'
import { cn } from 'cn'

const props = defineProps<{
  kindOptions: EntryKind[]
  bounds?: DateRange
  /** `bar` is the icon-only mobile date bar, `stack` the labelled desktop rail. */
  layout?: 'bar' | 'stack'
}>()
const range = defineModel<DateRange | undefined>('range')
const kinds = defineModel<EntryKind[]>('kinds', { default: () => [] })

const stacked = computed(() => props.layout === 'stack')
const calendarRange = ref<CalendarDateRange>()
const rangeOpen = ref(false)
const minValue = computed(() => props.bounds ? parseDate(props.bounds.start) : undefined)
const maxValue = computed(() => props.bounds ? parseDate(props.bounds.end) : undefined)

const rangeLabel = computed(() => range.value ? dateRangeLabel(range.value) : 'Any date')
const kindsLabel = computed(() => {
  const [first] = kinds.value
  if (!first) return 'All types'
  return kinds.value.length === 1 ? entryKinds[first].plural : `${kinds.value.length} types`
})
const triggerSize = computed<'sm' | 'icon-sm'>(() => stacked.value ? 'sm' : 'icon-sm')

const triggerClass = (active: boolean): string => cn(
  stacked.value && 'w-full justify-start px-2 font-normal',
  active ? 'text-foreground' : 'text-muted-foreground',
)

// Calendar values carry a date in their own calendar; the ISO day is what we store.
const calendarDay = (value: DateValue): string => value.toString().slice(0, 10)

const setCalendarRange = (value: CalendarDateRange | undefined): void => {
  calendarRange.value = value
  // Commit only once both ends are picked; a single click is a half-finished range.
  if (!value?.start || !value.end) return
  range.value = { start: calendarDay(value.start), end: calendarDay(value.end) }
  rangeOpen.value = false
}

const toggleKind = (kind: EntryKind, checked: boolean): void => {
  kinds.value = checked ? [...kinds.value, kind] : kinds.value.filter(item => item !== kind)
}

const clear = (): void => {
  range.value = undefined
  kinds.value = []
}

watch(range, (value) => {
  calendarRange.value = value
    ? { start: parseDate(value.start), end: parseDate(value.end) }
    : undefined
})
</script>

<template>
  <div :class="cn(stacked ? 'flex flex-col gap-1' : 'flex items-center gap-1')">
    <Button
      v-if="stacked && (range || kinds.length)"
      variant="outline"
      size="sm"
      class="w-full justify-start px-2"
      aria-label="Clear filters"
      @click="clear"
    >
      <X aria-hidden="true" />
      Clear
    </Button>

    <Popover v-model:open="rangeOpen">
      <PopoverTrigger as-child>
        <Button
          variant="ghost"
          :size="triggerSize"
          :class="[triggerClass(Boolean(range)), 'data-[state=open]:bg-accent']"
          :aria-label="`Date range: ${rangeLabel}`"
        >
          <CalendarRange aria-hidden="true" />
          <span
            v-if="stacked"
            class="truncate"
          >{{ rangeLabel }}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        class="w-auto p-0"
      >
        <RangeCalendar
          :model-value="calendarRange"
          :min-value="minValue"
          :max-value="maxValue"
          :default-placeholder="maxValue"
          :number-of-months="1"
          @update:model-value="setCalendarRange"
        />
        <Separator />
        <div class="flex items-center justify-between gap-2 p-1.5">
          <span class="px-1.5 font-mono text-xs text-muted-foreground">{{ rangeLabel }}</span>
          <Button
            variant="ghost"
            size="xs"
            :disabled="!range"
            @click="range = undefined"
          >
            Clear
          </Button>
        </div>
      </PopoverContent>
    </Popover>

    <DropdownMenu v-if="kindOptions.length">
      <DropdownMenuTrigger as-child>
        <Button
          variant="ghost"
          :size="triggerSize"
          :class="[triggerClass(kinds.length > 0), 'data-[state=open]:bg-accent']"
          :aria-label="`Types: ${kindsLabel}`"
        >
          <Tags aria-hidden="true" />
          <span
            v-if="stacked"
            class="truncate"
          >{{ kindsLabel }}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        class="w-44"
      >
        <DropdownMenuGroup>
          <DropdownMenuCheckboxItem
            v-for="kind in kindOptions"
            :key="kind"
            :model-value="kinds.includes(kind)"
            @update:model-value="toggleKind(kind, $event)"
            @select.prevent
          >
            <component
              :is="entryKinds[kind].icon"
              aria-hidden="true"
            />
            {{ entryKinds[kind].plural }}
          </DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  </div>
</template>
