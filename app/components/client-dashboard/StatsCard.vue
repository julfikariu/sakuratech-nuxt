<script setup lang="ts">
defineProps<{
  title: string;
  value: string | number;
  subtitle?: string;
  gradientFrom: string;
  gradientTo: string;
  icon: string;
}>();
</script>

<template>
  <div
    class="relative btn overflow-hidden rounded-2xl p-4 text-white shadow-lg hover:shadow-xl transition-all duration-200"
    :class="`bg-gradient-to-br ${gradientFrom} ${gradientTo}`"
  >
    <div class="flex items-start justify-between">
      <div>
        <p class="text-sm font-medium opacity-90">{{ title }}</p>

        <div class="flex items-baseline gap-2 mt-1">
          <h2 class="text-4xl font-bold">{{ value }}</h2>
          <span v-if="subtitle" class="text-lg font-semibold opacity-80">
            {{ subtitle }}
          </span>
        </div>
      </div>

      <!-- Font Awesome Icon -->
      <div class="rounded-xl bg-white/20 p-3 backdrop-blur-sm">
        <i :class="`text-xl ${icon}`"></i>
      </div>
    </div>

    <div
      class="absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10"
    />
  </div>
</template>
