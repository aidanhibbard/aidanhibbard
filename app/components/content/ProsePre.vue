<script setup lang="ts">
defineOptions({ inheritAttrs: false })
defineProps<{
  code?: string
  language?: string
  filename?: string
  highlights?: number[]
  meta?: string
}>()
</script>

<template>
  <CodeBlock>
    <CodeBlockHeader v-if="filename || language || code">
      <CodeBlockTitle class="truncate">
        {{ filename || language }}
      </CodeBlockTitle>
      <CodeBlockActions
        v-if="code"
        class="ms-auto"
      >
        <CodeBlockCopyButton :value="code" />
      </CodeBlockActions>
    </CodeBlockHeader>
    <!-- MDC already supplies the code element and highlighted spans. -->
    <pre
      v-bind="$attrs"
      tabindex="0"
      dir="ltr"
      class="overflow-x-auto p-3 leading-relaxed [&_.line]:block [&_.line]:min-h-lh [&_.highlight]:bg-muted"
    ><slot /></pre>
  </CodeBlock>
</template>
