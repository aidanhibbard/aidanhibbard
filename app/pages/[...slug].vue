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
    class="typeset"
  />
</template>
