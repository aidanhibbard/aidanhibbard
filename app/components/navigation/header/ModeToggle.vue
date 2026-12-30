<script setup lang="ts">
import { MoonIcon, SunIcon } from '@lucide/vue'

const colorMode = useColorMode()

const toggleMode = (): void => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <Button
    variant="ghost"
    size="icon"
    aria-label="Toggle theme"
    @click="toggleMode"
  >
    <SunIcon class="hidden size-4 dark:block" />
    <MoonIcon class="block size-4 dark:hidden" />
  </Button>
</template>
