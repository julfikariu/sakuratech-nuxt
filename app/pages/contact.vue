<script setup lang="ts">
import ContactUs from "~/components/home/ContactUs.vue";
</script>

<template>
  <PageHero heroImg="/images/contact-hero.webp" title="Contact Us" />
  <div class="relative overflow-hidden">
    <NuxtImg
      src="/images/gird-2.png"
      class="absolute left-0 right-0 top-15 opacity-[7%] dark:opacity-15 z-10 w-full"
    />
    <ContactUs />
  </div>
</template>
