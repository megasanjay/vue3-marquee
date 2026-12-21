<script setup lang="ts">
defineOptions({
  inheritAttrs: false
})

defineProps<{
  headline?: string
  title?: string
  description?: string
}>()
</script>

<template>
  <div class="relative flex h-full w-full overflow-hidden bg-neutral-950" data-theme="dark">
    <div class="absolute top-0 left-0 h-full w-1.5 bg-primary-400" />

    <div class="flex flex-1 flex-col justify-between px-20 py-16">
      <div />

      <div class="flex flex-col gap-5">
        <span v-if="headline" class="text-2xl font-medium text-primary-400">
          {{ headline }}
        </span>

        <h1 v-if="title" class="text-6xl font-bold text-highlighted">
          {{ title }}
        </h1>

        <p
          v-if="description"
          class="text-3xl/11 text-muted"
          :style="{ lineClamp: 2, textOverflow: 'ellipsis' }"
        >
          {{ description }}
        </p>
      </div>

      <div class="flex items-center gap-4">
        <span class="text-xl font-semibold text-highlighted">Vue 3 Marquee</span>
        <div class="h-px flex-1 bg-border" />
        <span class="text-xl text-dimmed">vue3-marquee.vercel.app</span>
      </div>
    </div>
  </div>
</template>
