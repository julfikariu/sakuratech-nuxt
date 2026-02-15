<template>
  <div
    class="group relative rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 ease-in border-1 border-gray-100 dark:border-gray-800"
    :class="[`bg-gradient-to-br ${color} `, borderColor]"
    data-aos="fade-up"
  >
    <div class="p-6 space-y-4 relative">
      <!-- Watermark Number -->
      <span
        class="absolute top-0 right-2 text-9xl font-bold opacity-20 pointer-events-none select-none"
        :class="textColor"
      >
        {{ number }}
      </span>

      <!-- Icon -->

      <NuxtImg :src="icon" class="w-20" />

      <!-- Content -->
      <div class="-mt-2.5">
        <h3 class="text-2xl font-semibold text-gray-900">
          {{ title }}
        </h3>

        <p class="mt-2 text-gray-600 leading-relaxed">
          {{ description }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  number: { type: Number, required: true },
  icon: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  textColor: { type: String, required: false },
  color: { type: String, default: "from-white to-white" }, // gradient color
  borderColor: {
    type: String,
    default: "border-gray-100 dark:border-gray-800",
  },
});
</script>
