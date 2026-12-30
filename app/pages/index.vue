<script setup lang="ts">
import { SearchX } from '@lucide/vue'

// One feed serves the home page and each section.
definePageMeta({ path: '/:section(articles|projects|creative)?' })

const descriptions: Record<string, string> = {
  articles: 'Engineering notes by Aidan Hibbard on Nuxt, Next.js, memory leaks and keeping background jobs running through server restarts.',
  projects: 'Open source software by Aidan Hibbard, including Nuxt Processor, a module for running BullMQ workers separately from a Nuxt app.',
  creative: 'Download McKenzie Pass for Assetto Corsa and see how Aidan Hibbard recreated a stretch of Oregon’s Old McKenzie Highway.',
}

const site = useSiteConfig()
const route = useRoute()
const section = String(route.params.section ?? '')
const heading = Object.values(entryKinds).find(kind => kind.plural.toLowerCase() === section)?.plural

usePageSeo(heading ?? 'Articles, projects and creative work', descriptions[section] ?? site.description)
useSchemaOrg([defineWebPage({ '@type': 'CollectionPage' })])

const grid = useTemplateRef('grid')
const { data, error, refresh } = await useAsyncData('home-entries', () =>
  queryCollection('entries')
    .select('path', 'kind', 'date', 'tile', 'title', 'description')
    .order('date', 'DESC')
    .order('path', 'ASC')
    .all(),
)
const entries = computed(() => data.value?.filter(entry => !section || entry.path.startsWith(`/${section}/`)))
const { range, kinds, kindOptions, bounds, filtered, clearFilters } = useFeedFilters(entries)

const dates = computed(() => filtered.value.map(entry => isoDay(entry.date)))
const layout = computed(() => feedLayout(filtered.value.length))
</script>

<template>
  <section class="mx-auto w-full max-w-7xl sm:px-6 lg:max-w-384">
    <h1 class="sr-only">
      {{ heading ?? 'Articles, projects, and creative work by Aidan Hibbard' }}
    </h1>
    <div
      v-if="error"
      class="flex flex-col items-center gap-4 py-20"
      role="alert"
    >
      Couldn't load the feed.
      <Button @click="refresh()">
        Try again
      </Button>
    </div>
    <div
      v-else-if="filtered.length"
      class="lg:grid lg:grid-cols-[7rem_minmax(0,1fr)_7rem] lg:items-start lg:gap-4"
    >
      <FeedTimeline
        v-model:range="range"
        v-model:kinds="kinds"
        :kind-options="section ? [] : kindOptions"
        :bounds="bounds"
        :dates="dates"
        :grid="grid"
      />
      <div
        ref="grid"
        class="@container grid grid-cols-2 gap-0.5 lg:grid-cols-4 lg:gap-1 [&>*:first-child]:rounded-tl-sm max-lg:[&>*:nth-child(2)]:rounded-tr-sm lg:[&>*:nth-child(4)]:rounded-tr-sm"
      >
        <FeedEntryTile
          v-for="(entry, index) in filtered"
          :key="entry.path"
          :entry="entry"
          :size="layout[index]"
        />
      </div>
      <div
        aria-hidden="true"
        class="hidden lg:block"
      />
    </div>
    <Empty v-else-if="entries?.length">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchX aria-hidden="true" />
        </EmptyMedia>
        <EmptyTitle>Nothing matches your filters.</EmptyTitle>
      </EmptyHeader>
      <EmptyContent>
        <Button
          variant="outline"
          size="sm"
          @click="clearFilters"
        >
          Clear filters
        </Button>
      </EmptyContent>
    </Empty>
    <p
      v-else
      class="py-20 text-center text-muted-foreground"
    >
      Nothing here yet.
    </p>
  </section>
</template>
