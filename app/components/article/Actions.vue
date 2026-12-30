<script setup lang="ts">
import { Spinner } from '#components'
import { Check, ClipboardCopy, Link2 } from '@lucide/vue'
import { IconBrandBluesky, IconBrandLinkedin, IconBrandReddit } from '@tabler/icons-vue'
import { toast } from 'vue-sonner'

const props = defineProps<{ title: string, url: string, markdown: string }>()
const copying = ref<'markdown' | 'link' | null>(null)
const copied = ref(false)
let reset: ReturnType<typeof setTimeout> | undefined

const links = computed(() => {
  const url = encodeURIComponent(props.url)
  const title = encodeURIComponent(props.title)
  return [
    { name: 'Reddit', icon: IconBrandReddit, href: `https://www.reddit.com/submit?url=${url}&title=${title}` },
    { name: 'LinkedIn', icon: IconBrandLinkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
    { name: 'Bluesky', icon: IconBrandBluesky, href: `https://bsky.app/intent/compose?text=${title}%20${url}` },
  ]
})

const copy = async (target: 'markdown' | 'link'): Promise<void> => {
  copying.value = target
  try {
    await navigator.clipboard.writeText(target === 'link' ? props.url : props.markdown)
    if (target === 'link') {
      toast.success('Article link copied')
      return
    }
    copied.value = true
    toast.success('Article copied as Markdown')
    clearTimeout(reset)
    reset = setTimeout(() => {
      copied.value = false
    }, 2000)
  }
  catch {
    toast.error(target === 'link' ? 'Couldn’t copy the link. Use the address bar instead.' : 'Couldn’t copy the Markdown. Try again.')
  }
  finally {
    copying.value = null
  }
}

onUnmounted(() => clearTimeout(reset))
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <Button
      variant="outline"
      :disabled="!!copying"
      @click="copy('markdown')"
    >
      <component
        :is="copying === 'markdown' ? Spinner : copied ? Check : ClipboardCopy"
        aria-hidden="true"
      />
      {{ copied ? 'Copied' : 'Copy Markdown' }}
    </Button>
    <ButtonGroup aria-label="Share this article">
      <Button
        variant="outline"
        :disabled="!!copying"
        @click="copy('link')"
      >
        <component
          :is="copying === 'link' ? Spinner : Link2"
          aria-hidden="true"
        />
        Copy link
      </Button>
      <Button
        v-for="link in links"
        :key="link.name"
        as-child
        variant="outline"
        size="icon"
      >
        <NuxtLink
          :to="link.href"
          target="_blank"
          rel="noopener noreferrer"
          :title="`Share on ${link.name}`"
          :aria-label="`Share on ${link.name} (opens in a new tab)`"
        >
          <component
            :is="link.icon"
            aria-hidden="true"
          />
        </NuxtLink>
      </Button>
    </ButtonGroup>
  </div>
</template>
