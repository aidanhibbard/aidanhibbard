<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })
const route = useRoute()
const path = route.path.replace(/\/$/, '')
const { data, error } = await useAsyncData(`entry:${path}`, () =>
  queryCollection('entries').path(path).first(),
)

if (error.value) throw error.value
const entry = data.value
if (!entry) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const kind = entryKinds[entry.kind]

useSeoMeta({
  title: entry.title,
  description: entry.description,
  ogType: 'article',
  articlePublishedTime: new Date(entry.date).toISOString(),
})
</script>

<template>
  <article
    aria-labelledby="headline"
    class="mx-auto w-full max-w-4xl px-5 pt-5 pb-20 wrap-anywhere sm:px-10 sm:pt-8"
  >
    <Button
      as-child
      variant="ghost"
      class="-ml-3"
    >
      <NuxtLink to="/">
        <ArrowLeft aria-hidden="true" /> Home
      </NuxtLink>
    </Button>
    <header class="mt-6 flex flex-col gap-4 sm:mt-9">
      <div class="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest uppercase">
        <component
          :is="kind.icon"
          class="size-7 rounded-md p-1.5 text-white"
          :class="kind.background"
          aria-hidden="true"
        />
        {{ kind.label }}
      </div>
      <h1
        id="headline"
        class="font-serif text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] tracking-[-0.04em] text-balance"
      >
        {{ entry.title }}
      </h1>
      <time
        :datetime="isoDay(entry.date)"
        class="text-sm"
      >{{ dateFormat.format(new Date(entry.date)) }}</time>
    </header>
    <ContentRenderer
      :value="entry"
      class="typeset mt-9 w-full min-w-0 max-w-[62ch] text-pretty [--typeset-font-body:var(--font-serif)] [--typeset-size:1.0625rem] md:mt-12 md:[--typeset-size:1.25rem]"
    />
  </article>
</template>
