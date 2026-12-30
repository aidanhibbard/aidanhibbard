<script setup lang="ts">
import { Menu } from '@lucide/vue'
import { IconBrandGithub, IconBrandLinkedin } from '@tabler/icons-vue'
import { useWindowScroll } from '@vueuse/core'
import navLinks from '@/constants/navigation/links'

const profiles = [
  { label: 'GitHub', href: 'https://github.com/aidanhibbard', icon: IconBrandGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aidan-hibbard/', icon: IconBrandLinkedin },
]

const { y } = useWindowScroll()

const scrolled = computed(() => y.value > 8)
</script>

<template>
  <header
    class="sticky top-0 z-50 w-full border-b transition-colors duration-300"
    :class="scrolled
      ? 'border-border/50 bg-white/85 backdrop-blur-xl dark:bg-black/85'
      : 'border-transparent bg-transparent'"
  >
    <div class="relative flex h-15 w-full items-center justify-between px-3 sm:h-17 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-2 lg:px-10">
      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button
            variant="ghost"
            size="icon"
            class="md:hidden"
            aria-label="Open menu"
          >
            <Menu aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          class="w-44"
        >
          <DropdownMenuItem
            v-for="link in navLinks"
            :key="link.to"
            as-child
          >
            <NuxtLink :to="link.to">
              {{ link.label }}
            </NuxtLink>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <NuxtLink
        to="/"
        class="inline-flex justify-self-start font-serif text-xl tracking-[-0.04em] whitespace-nowrap max-md:absolute max-md:left-1/2 max-md:-translate-x-1/2 sm:text-2xl"
      >
        Aidan Hibbard
      </NuxtLink>

      <nav
        aria-label="Main"
        class="hidden items-center gap-1 md:flex"
      >
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          active-class="text-foreground"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center justify-end">
        <Button
          v-for="profile in profiles"
          :key="profile.href"
          as-child
          variant="ghost"
          size="icon"
        >
          <a
            :href="profile.href"
            :aria-label="profile.label"
          >
            <component
              :is="profile.icon"
              aria-hidden="true"
            />
          </a>
        </Button>
        <NavigationHeaderModeToggle />
      </div>
    </div>
  </header>
</template>
