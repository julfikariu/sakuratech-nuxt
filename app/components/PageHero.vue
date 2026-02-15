<template>
  <div
    class="grid place-items-center relative w-full h-[280px] overflow-hidden"
  >
    <!-- Background Image -->
    <img
      :src="heroImg"
      alt="hero"
      class="min-h-[280px] max-h-[280px] w-full object-cover col-start-1 row-start-1 z-0"
    />

    <!-- Content -->
    <div class="col-start-1 row-start-1 z-20">
      <h1
        class="text-white text-[32px] md:text-[80px] text-center uppercase leading-none font-vantity"
      >
        {{ title }}
      </h1>
      <p class="text-[#FF9923] text-base text-center font-bold">
        Your Trusted Bridge to Offshore Excellence.
      </p>

      <!-- <p class="mt-6 text-[#E9E9E9] text-base text-center font-bold">
        Kinggoflangisland | Danieljean56 | Dylanbriscoee Tibby.D
      </p>

      <p class="text-[#FF9923] text-base text-center font-bold">
        +Celebrity Gust
      </p> -->
    </div>

    <!-- Gradient Overlay -->
    <div class="absolute inset-0 bg-black/30 z-10 backdrop-blur-[2px]" />
    <div
      class="absolute inset-0 bg-[linear-gradient(0deg,#140327_0%,rgba(20,3,39,0)_71.34%)] z-10"
    />
  </div>
</template>

<script setup lang="ts">
interface Props {
  heroImg: string;
  title: string;
}

const props = defineProps<Props>();
</script>
