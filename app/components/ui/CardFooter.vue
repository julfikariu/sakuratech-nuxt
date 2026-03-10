<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    data-slot="card-footer"
    :class="['flex items-center px-6 py-4 border-t', props.class]"
  >
    <slot />
  </div>
</template>