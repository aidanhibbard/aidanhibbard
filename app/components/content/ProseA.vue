<script setup lang="ts">
defineProps<{ href?: string, target?: string }>()
</script>

<template>
  <NuxtLink
    :href="href"
    :target="target"
    class="underline underline-offset-4"
  >
    <slot />
  </NuxtLink>
</template>
