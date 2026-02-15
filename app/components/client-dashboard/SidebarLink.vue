<!-- components/SidebarLink.vue -->
<script setup lang="ts">
defineProps<{
  to: string;
  label: string;
}>();
</script>

<template>
  <NuxtLink
    :to="to"
    active-class="text-white bg-primary rounded-lg"
    class="group w-full px-1.5 py-1.5 md:px-2 relative flex items-center gap-2.5 text-lg font-bold hover:text-white hover:bg-primary rounded-lg transition sm:flex-col sm:justify-center lg:flex-row lg:justify-start text-[#2a1f0b] dark:text-text"
  >
    <!-- Icon slot -->

    <slot name="icon" />

    <!-- Label -->
    <span class="hidden lg:inline-block">
      {{ label }}
    </span>

    <div class="hidden">
      <span
        class="hidden group-hover:inline absolute top-1/2 -translate-y-1/2 -right-5 ml-1.5 lg:hidden text-left"
      >
        {{ label }}
      </span>
    </div>
  </NuxtLink>
</template>
