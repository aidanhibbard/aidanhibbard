<script setup lang="ts">
import { useElementBounding, usePreferredReducedMotion, useWindowSize } from '@vueuse/core'

// USGS NED elevation samples projected from AWS Terrain Tiles (Terrarium).
const peaks = {
  sisters: { image: 'terrain', name: 'Three Sisters' },
  broken: { image: 'broken-top', name: 'Broken Top' },
  bachelor: { image: 'bachelor', name: 'Mount Bachelor' },
}

const props = defineProps<{ peak: keyof typeof peaks }>()
const ridge = useTemplateRef('ridge')
const motion = usePreferredReducedMotion()
const { height: viewport } = useWindowSize()
const { top, height } = useElementBounding(ridge)

const mountain = computed(() => peaks[props.peak])
const offset = computed(() => {
  if (!height.value || motion.value === 'reduce') return 0
  const distance = (viewport.value - height.value) / 2 - top.value
  return Math.max(-1, Math.min(1, distance / viewport.value)) * Math.min(100, height.value * 0.15)
})
</script>

<template>
  <div
    ref="ridge"
    class="relative flex flex-col justify-center px-[8%] py-10 md:min-h-[35vw] md:py-16"
  >
    <div
      class="relative z-10 flex max-w-lg flex-col gap-6 text-pretty md:w-[39%]"
      :class="peak === 'broken' ? 'self-end' : 'self-start'"
    >
      <slot />
    </div>
    <img
      :src="`/images/about/${mountain.image}.webp`"
      :alt="`Elevation point cloud of ${mountain.name}`"
      :width="peak === 'sisters' ? 3000 : 2600"
      :height="peak === 'sisters' ? 850 : 1250"
      :loading="peak === 'sisters' ? 'eager' : 'lazy'"
      class="pointer-events-none relative mt-5 max-w-none select-none md:absolute md:mt-0 dark:invert"
      :class="{
        'left-[-23%] w-[150%] md:top-[26%] md:left-[24%] md:w-[90%] md:[mask-image:linear-gradient(to_right,transparent_18%,black_29%)]': peak === 'sisters',
        'right-[40%] w-[142%] md:top-[4%] md:right-[30%] md:w-[94%] [mask-image:linear-gradient(to_left,transparent_12%,black_32%)]': peak === 'broken',
        'left-[-4%] w-[142%] md:top-[12%] md:left-[31%] md:w-[94%] [mask-image:linear-gradient(to_right,transparent_12%,black_32%)]': peak === 'bachelor',
      }"
      :style="{ transform: `translateY(${offset}px)` }"
    >
  </div>
</template>
