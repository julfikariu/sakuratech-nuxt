<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    :class="[
      'rounded-xl border border-gray-200 bg-white text-gray-950 shadow-sm transition-all',
      props.class
    ]"
  >
    <slot />
  </div>
</template>