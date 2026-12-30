<script setup lang="ts">
const route = useRoute()

const { data: page, error } = await useAsyncData('page-' + route.path, () => {
  return queryCollection('content').path(route.path).first()
})

if (error.value) throw error.value
if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
    fatal: true,
  })
}

usePageSeo(page.value.title, page.value.description)
if (page.value.path === '/about') {
  useHead({ titleTemplate: '%s' })
  useSchemaOrg([defineWebPage({ '@type': 'AboutPage' })])
}
</script>

<template>
  <ContentRenderer
    v-if="page"
    :value="page"
    :class="page.path === '/about'
      ? 'overflow-clip pb-16 text-lg leading-relaxed md:pb-[18vw] xl:text-xl xl:leading-9 [&_a]:decoration-muted-foreground hover:[&_a]:decoration-foreground [&_h1]:font-serif [&_h1]:text-6xl'
      : 'typeset'"
  />
</template>
