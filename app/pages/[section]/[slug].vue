<script setup lang="ts">
import { ArrowLeft, Download } from '@lucide/vue'

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })
const route = useRoute()
const path = route.path.replace(/\/$/, '')
const url = withSiteUrl(path)
const { data, error } = await useAsyncData(`entry:${path}`, () =>
  queryCollection('entries').path(path).first(),
)

if (error.value) throw error.value
const entry = data.value
if (!entry) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const kind = entryKinds[entry.kind]
const published = new Date(entry.date)
const updated = entry.updated ? new Date(entry.updated) : undefined
const body = entry.rawbody.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, '').trim()
const markdown = [
  `# ${entry.title}`,
  entry.download && `[${entry.download.label}](${entry.download.url})`,
  body,
].filter(Boolean).join('\n\n')

const author = entry.author ?? useSiteConfig().name
usePageSeo(entry.title, entry.description)
useSeoMeta({
  author,
  ogType: 'article',
  articleSection: kind.plural,
  articlePublishedTime: published.toISOString(),
  articleModifiedTime: updated?.toISOString(),
})
useSchemaOrg([
  defineArticle({
    '@type': entry.kind === 'article' ? 'BlogPosting' : 'Article',
    'headline': entry.title,
    'author': { '@type': 'Person', 'name': author },
    'datePublished': published.toISOString(),
    'dateModified': (updated ?? published).toISOString(),
  }),
  defineBreadcrumb({
    itemListElement: [
      { name: 'Home', item: '/' },
      { name: kind.plural, item: `/${kind.plural.toLowerCase()}` },
      { name: entry.title, item: path },
    ],
  }),
])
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
      <div class="flex flex-wrap items-center justify-between gap-4 py-2">
        <div class="flex flex-col gap-1 text-sm">
          <span
            v-if="entry.author"
            class="font-medium"
          >By {{ entry.author }}</span>
          <time :datetime="isoDay(entry.date)">{{ dateFormat.format(published) }}</time>
          <time
            v-if="updated"
            :datetime="updated.toISOString()"
          >Updated {{ dateFormat.format(updated) }}</time>
        </div>
        <ArticleActions
          :title="entry.title"
          :url="url"
          :markdown="markdown"
        />
        <Button
          v-if="entry.download"
          as-child
        >
          <NuxtLink
            :to="entry.download.url"
            external
          >
            <Download aria-hidden="true" /> {{ entry.download.label }}
          </NuxtLink>
        </Button>
      </div>
      <img
        v-if="entry.tile?.backgroundImage"
        :src="entry.tile.backgroundImage"
        alt=""
        class="h-40 w-full rounded-lg object-cover sm:h-60"
      >
    </header>
    <ContentRenderer
      :value="entry"
      class="typeset mx-auto my-9 w-full min-w-0 max-w-[62ch] text-pretty [--typeset-font-body:var(--font-serif)] [--typeset-size:1.0625rem] md:my-12 md:[--typeset-size:1.25rem]"
    />
  </article>
</template>
