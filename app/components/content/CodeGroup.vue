<script setup lang="ts">
const slots = useSlots()

// Evaluate the Markdown slot once during render, keeping MDC's highlighted nodes.
const getPanes = () => (slots.default?.() ?? [])
  .filter(node => typeof node.props?.code === 'string')
  .map((node, index) => ({
    node,
    label: node.props?.filename || node.props?.language || `Code ${index + 1}`,
    value: String(index),
  }))
</script>

<template>
  <Tabs
    default-value="0"
    class="min-w-0"
  >
    <template
      v-for="panes in [getPanes()]"
      :key="panes.length"
    >
      <TabsList
        class="max-w-full justify-start overflow-x-auto"
        aria-label="Code examples"
      >
        <TabsTrigger
          v-for="pane in panes"
          :key="pane.value"
          :value="pane.value"
        >
          {{ pane.label }}
        </TabsTrigger>
      </TabsList>
      <TabsContent
        v-for="pane in panes"
        :key="pane.value"
        :value="pane.value"
        class="min-w-0"
      >
        <component :is="pane.node" />
      </TabsContent>
    </template>
  </Tabs>
</template>
