<script setup lang="ts">
import { IconBrandGithub, IconBrandLinkedin, IconMoon, IconSun } from '@tabler/icons-vue'
import { useWindowScroll } from '@vueuse/core'
import { cn } from 'cn'

const links = [
  { label: 'Articles', to: '/articles' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Resume', to: '/resume' },
]

const colorMode = useColorMode()
const { y } = useWindowScroll()

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <header
    :class="cn(
      'sticky top-0 z-40 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-200 motion-reduce:transition-none',
      y > 0 && 'border-border/60 bg-background/80 backdrop-blur-lg',
    )"
  >
    <div class="mx-auto grid max-w-7xl grid-cols-2 items-center gap-y-1 px-4 py-2 md:h-16 md:grid-cols-[1fr_auto_1fr] md:px-8">
      <NuxtLink
        to="/"
        class="justify-self-start rounded-sm font-[Inter,ui-sans-serif,system-ui,sans-serif] text-lg font-semibold tracking-tight md:text-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        Aidan Hibbard
      </NuxtLink>

      <nav
        aria-label="Main"
        class="col-span-2 row-start-2 flex justify-center gap-4 text-sm font-medium sm:gap-7 md:col-span-1 md:row-start-1 md:col-start-2"
      >
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="rounded-sm py-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-[current=page]:text-foreground"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center justify-self-end gap-0.5">
        <Button
          variant="ghost"
          size="icon"
          as-child
        >
          <a
            href="https://github.com/aidanhibbard"
            aria-label="GitHub"
          >
            <IconBrandGithub
              class="size-5"
              aria-hidden="true"
            />
          </a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          as-child
        >
          <a
            href="https://www.linkedin.com/in/aidan-hibbard/"
            aria-label="LinkedIn"
          >
            <IconBrandLinkedin
              class="size-5"
              aria-hidden="true"
            />
          </a>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          type="button"
          @click="toggleTheme"
        >
          <IconMoon
            class="size-5 dark:hidden"
            aria-hidden="true"
          />
          <IconSun
            class="hidden size-5 dark:block"
            aria-hidden="true"
          />
          <span class="sr-only dark:hidden">Switch to dark mode</span>
          <span class="sr-only hidden dark:block">Switch to light mode</span>
        </Button>
      </div>
    </div>
  </header>
</template>
