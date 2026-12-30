<script setup lang="ts">
import { LinkIcon } from '@lucide/vue'

const props = defineProps<{
  as: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  id?: string
}>()

const anchorLinks = useRuntimeConfig().public.mdc.headings?.anchorLinks
const linked = computed(() => typeof anchorLinks === 'boolean' ? anchorLinks : anchorLinks?.[props.as])
</script>

<template>
  <component
    :is="as"
    :id="id"
    class="group/heading scroll-mt-24 text-balance tracking-tight"
  >
    <slot />
    <a
      v-if="id && linked"
      :href="`#${id}`"
      :aria-label="`Link to ${id}`"
      class="ms-2 inline-flex align-middle text-muted-foreground opacity-0 group-hover/heading:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
    >
      <LinkIcon class="size-4" />
    </a>
  </component>
</template>
