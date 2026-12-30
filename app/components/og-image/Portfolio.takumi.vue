<script setup lang="ts">
defineProps<{ title: string, siteName: string }>()
</script>

<template>
  <div class="flex h-full w-full flex-col justify-between bg-[#242e39] p-20 text-white">
    <div class="text-4xl">
      {{ siteName }}
    </div>
    <div class="text-7xl font-bold tracking-tight">
      {{ title }}
    </div>
    <div class="text-3xl">
      aidanhibbard.dev
    </div>
  </div>
</template>
