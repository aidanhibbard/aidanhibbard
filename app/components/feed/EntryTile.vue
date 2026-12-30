<script setup lang="ts">
import type { FeedEntry } from '~/interfaces/feed-entry'
import type { FeedTileSize } from '~/types/feed-tile-size'
import { ArrowUpRight } from '@lucide/vue'

const props = defineProps<{
  entry: FeedEntry
  size?: FeedTileSize
}>()

const featured = computed(() => props.size === 'wide')
const kind = computed(() => entryKinds[props.entry.kind])
const date = computed(() => new Date(props.entry.date).toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
}))
</script>

<template>
  <Card
    class="group relative isolate @container min-w-0 cursor-pointer gap-0 rounded-none border-0 p-0 text-white shadow-none transition-[filter] select-none hover:brightness-110 focus-within:outline-2 focus-within:-outline-offset-4"
    :class="[
      kind.background,
      featured ? 'col-span-2 min-h-[min(60cqw,20rem)]' : 'min-h-[75cqw]',
      featured || size === 'beside' ? 'lg:min-h-[32cqw]' : 'lg:min-h-[37.5cqw]',
    ]"
  >
    <NuxtImg
      v-if="entry.tile?.backgroundImage"
      :src="entry.tile.backgroundImage"
      :sizes="featured ? '100vw lg:50vw' : '50vw lg:25vw'"
      alt=""
      loading="lazy"
      class="pointer-events-none absolute inset-0 -z-10 size-full rounded-[inherit] object-cover object-[65%_55%]"
    />
    <div
      class="flex flex-1 flex-col rounded-[inherit]"
      :class="[
        featured ? 'p-[min(4cqw,1.5rem)]' : 'p-[min(7cqw,1.375rem)]',
        entry.tile?.backgroundImage && 'bg-black/50 backdrop-blur-[1.5px]',
      ]"
    >
      <div class="flex items-center justify-between">
        <span class="flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] uppercase sm:text-[13px]">
          <component
            :is="kind.icon"
            class="size-3.5 sm:size-4"
            aria-hidden="true"
          />
          {{ kind.label }}
        </span>
        <ArrowUpRight
          class="size-4 opacity-75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-5"
          aria-hidden="true"
        />
      </div>
      <h2
        class="font-serif leading-[1.1] tracking-[-0.06em] wrap-anywhere"
        :class="featured ? 'mt-4 text-[min(9.75cqw,3.375rem)]' : 'mt-[min(7.5cqw,1.5rem)] text-[min(13.5cqw,2.8125rem)]'"
      >
        <NuxtLink
          :to="entry.path"
          class="outline-none after:absolute after:inset-0 after:z-10"
          :aria-label="entry.tile?.name ? `${entry.tile.name}: ${entry.title}` : entry.title"
        >
          {{ entry.tile?.name ?? entry.title }}
        </NuxtLink>
      </h2>
      <p
        v-if="entry.tile?.edition"
        class="mt-[clamp(0.625rem,5cqw,1rem)] font-mono font-semibold leading-tight tracking-tight"
        :class="featured ? 'text-[min(4.75cqw,1.3125rem)]' : 'text-[clamp(0.9375rem,7.5cqw,1.3125rem)]'"
      >
        {{ entry.tile.edition }}
      </p>
      <p
        class="mt-[clamp(0.75rem,6cqw,1.125rem)] leading-[1.45] text-pretty opacity-90"
        :class="featured ? 'max-w-prose text-[clamp(1rem,4cqw,1.1875rem)]' : 'text-[clamp(0.9375rem,6cqw,1.125rem)]'"
      >
        {{ entry.description }}
      </p>
      <div class="mt-auto pt-3">
        <time
          class="font-mono text-xs opacity-75 sm:text-[13px]"
          :datetime="isoDay(entry.date)"
        >{{ date }}</time>
      </div>
    </div>
  </Card>
</template>
