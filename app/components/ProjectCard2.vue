<template>
  <div
    data-aos="zoom-in-up"
    data-aos-offset="60"
    class="min-h-[300px] lg:h-full flex flex-col rounded-xl overflow-hidden relative shadow-xl group"
  >
    <div class="flex-1 relative">
      <div
        class="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"
      ></div>
      <div
        class="hidden absolute right-0 top-0 rounded-bl-xl bg-secondary-background text-text px-3.5 py-2.5 flex gap-2.5 z-10"
      >
        <div
          class="absolute -left-3 top-0 size-3 bg-transparent rounded-xl shadow-[6px_-6px_0_0px_var(--background-200)]"
        ></div>
        <div
          class="absolute -top-3 right-0 size-3 bg-transparent rounded-xl shadow-[6px_-6px_0_0px_var(--background-200)]"
        ></div>
        <i class="fa-solid fa-link"></i>
        <i class="fa-brands fa-github"></i>
      </div>
      <div
        class="min-h-[200px] h-full bg-cover bg-top group-hover:bg-bottom transition-all duration-[2s] ease-in-out"
        :style="{ backgroundImage: `url(${image})` }"
      ></div>
    </div>

    <div
      class="bg-secondary-background w-full p-4 text-gray-900 dark:text-white flex gap-3 justify-between"
    >
      <div>
        <h3 class="text-[20px] font-semibold">
          {{ title }}
        </h3>
        <p class="text-sm opacity-80 mt-1">
          {{ description }}
        </p>
      </div>
      <div class="flex flex-col gap-2.5">
        <NuxtLink to="#">
          <i
            class="text-lg fa-solid fa-arrow-up text-2xl hover:text-primary rotate-45"
          ></i>
        </NuxtLink>

        <NuxtLink to="#">
          <i
            class="text-lg fa-brands fa-github text-2xl hover:text-primary"
          ></i>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
<script setup>
defineProps({
  title: {
    type: String,
    default: "Inventory Pos",
  },
  description: {
    type: String,
    default: "Inventory pos with scan and print feature.",
  },
  image: {
    type: String,
    required: true,
  },
});
</script>
