<template>
  <section class="container py-15">
    <SectionHeading
      badgeText="Technologies"
      title="Our 'Technologies' Stack"
      description="We work with modern and reliable technologies to build scalable and high-performance applications."
    />

    <!-- TECHNOLOGY MARQUEE -->
    <div class="max-w-7xl mx-auto px-6 mt-14 space-y-10">
      <!-- Row 1 -->
      <div class="relative overflow-hidden marquee-mask">
        <div class="flex gap-6 md:gap-8 lg:gap-12 py-4 animate-marquee-left">
          <div
            v-for="(tech, i) in [...row1, ...row1]"
            :key="i"
            class="group flex flex-col items-center min-w-fit md:min-w-[90px]"
          >
            <i :class="`${tech.icon} text-2xl lg:text-5xl`"></i>
            <span class="mt-3 text-sm text-text">{{ tech.name }}</span>
          </div>
        </div>
      </div>

      <!-- Row 2 -->
      <div class="relative overflow-hidden marquee-mask">
        <div class="flex gap-6 md:gap-8 lg:gap-12 py-4 animate-marquee-right">
          <div
            v-for="(tech, i) in [...row2, ...row2]"
            :key="i"
            class="group flex flex-col items-center min-w-fit md:min-w-[90px]"
          >
            <i :class="`${tech.icon}  text-2xl lg:text-5xl`"></i>
            <span class="mt-3 text-sm text-text">{{ tech.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const row1 = [
  { name: "HTML5", icon: "devicon-html5-plain colored" },
  { name: "CSS3", icon: "devicon-css3-plain colored" },
  { name: "JavaScript", icon: "devicon-javascript-plain colored" },
  { name: "jQuery", icon: "devicon-jquery-plain colored" },
  { name: "PHP", icon: "devicon-php-plain colored" },
  { name: "Laravel", icon: "devicon-laravel-plain colored" },
  { name: "MySQL", icon: "devicon-mysql-plain colored" },
  { name: "Vue.js", icon: "devicon-vuejs-plain colored" },
];

const row2 = [
  { name: "TypeScript", icon: "devicon-typescript-plain colored" },
  { name: "Tailwind CSS", icon: "devicon-tailwindcss-plain colored" },
  { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" },
  { name: "Git", icon: "devicon-git-plain colored" },
  { name: "Docker", icon: "devicon-docker-plain colored" },
  { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark colored" },
];
</script>
