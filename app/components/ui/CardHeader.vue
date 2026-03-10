<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    data-slot="card-header"
    :class="[
      '@container/card-header grid auto-rows-min bg-gray-50 dark:bg-gray-900 grid-rows-[auto_auto] items-start pt-3 pb-3 px-6 border-b has-data-[slot=card-action]:grid-cols-[1fr_auto]',
      props.class
    ]"
  >
    <slot />
  </div>
</template>