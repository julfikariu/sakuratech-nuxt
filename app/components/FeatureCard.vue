<template>
  <div
    class="relative bg-white dark:bg-gray-900 rounded-xl p-6 pt-12 text-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
    data-aos="fade-up"
  >
    <!-- Icon Wrap -->
    <div
      class="size-[80px] bg-white dark:bg-gray-800 shadow-lg grid place-items-center absolute left-1/2 top-0 -translate-y-1/2 -translate-x-1/2 rounded-md transition-all duration-300 group-hover:scale-110"
    >
      <NuxtImg
        :src="icon"
        width="55"
        height="55"
        class="transition-transform duration-300 group-hover:scale-110"
      />
    </div>

    <!-- Title -->
    <h3 class="text-lg font-semibold text-gray-800 dark:text-gray-100 mt-2">
      {{ title }}
    </h3>

    <!-- Description -->
    <p class="mt-2 text-gray-600 dark:text-gray-400">
      {{ description }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  icon: String, // "/images/icon-code.png"
  title: String,
  description: String,
});
</script>
