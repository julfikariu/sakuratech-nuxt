<template>
  <div
    :class="[
      'group rounded-3xl overflow-hidden shadow-md transition-all duration-500',
      isSticky ? 'sticky-card' : 'hover:shadow-2xl ',
      'border border-white/10 dark:border-white/5 backdrop-blur-xl',
      stickyClass.bg,
      stickyClass.text,
    ]"
    :style="isSticky ? `top: ${stickyOffset}px; margin-bottom: 70px;` : ''"
  >
    <div
      :class="
        isSticky
          ? 'md:flex flex-row gap-8 h-full p-5 md:p-8 relative'
          : 'w-full h-full'
      "
    >
      <!-- IMAGE -->
      <NuxtLink
        :href="link"
        :class="
          isSticky ? 'w-1/2 h-full rounded-2xl overflow-hidden' : 'rounded-xl'
        "
      >
        <div class="relative h-full overflow-hidden">
          <img
            :src="image"
            :alt="title"
            loading="lazy"
            decoding="async"
            :class="[
              'object-cover transition-transform duration-700 group-hover:scale-110',
              isSticky ? 'h-full w-full ' : 'w-full h-full aspect-[16/10] ',
            ]"
          />

          <div
            class="absolute inset-0 bg-gradient-to-t from-black/30 via-black/0 to-transparent opacity-30 group-hover:opacity-50 transition duration-500"
          ></div>
        </div>
      </NuxtLink>

      <!-- CONTENT -->
      <div
        :class="
          isSticky
            ? 'md:w-1/2  p-2 md:p-4 flex flex-col justify-center text-black'
            : 'text-text p-2 md:p-4'
        "
      >
        <h3 class="text-3xl font-extrabold tracking-tight leading-tight">
          {{ title }}
        </h3>

        <p class="mt-2 text-base opacity-90 leading-relaxed">
          {{ description }}
        </p>

        <div class="mt-4 flex flex-wrap gap-2">
          <span
            v-for="tech in techs"
            :key="tech"
            class="px-3 py-1 text-xs rounded-full bg-white/30 dark:bg-white/20 border border-white/40 hover:bg-white/50 transition"
          >
            {{ tech }}
          </span>
        </div>

        <!-- Button Style Links -->
        <div class="mt-6 flex gap-6">
          <!-- LIVE DEMO BUTTON -->
          <NuxtLink
            v-if="demoLink"
            :href="demoLink"
            class="flex items-center gap-2 hover:text-primary"
          >
            <!-- SVG ICON -->
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                d="M13 5l7 7-7 7M5 12h14"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Live Demo
          </NuxtLink>

          <!-- GITHUB BUTTON -->
          <NuxtLink
            v-if="githubLink"
            :href="githubLink"
            class="flex items-center gap-2 hover:text-primary"
          >
            <!-- GITHUB ICON -->
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.92.58.11.79-.25.79-.56
              0-.27-.01-1.17-.02-2.12-3.2.69-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.7.08-.7
              1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.75-1.56-2.55-.29-5.23-1.28-5.23-5.71
              0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18
              .63 1.58.23 2.75.11 3.04.74.81 1.19 1.84 1.19 3.1 0 4.44-2.69 5.41-5.25 5.69.42.36.8 1.09.8 2.21
              0 1.6-.02 2.89-.02 3.29 0 .31.21.68.8.56A10.99 10.99 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"
              />
            </svg>
            GitHub
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string;
  description: string;
  image: string;
  techs: string[];
  link?: string;
  demoLink?: string;
  githubLink?: string;
  isSticky?: boolean;
  stickyIndex?: number;
}

interface StickyColor {
  bg: string;
  text: string;
}

const props = defineProps<Props>();

const isSticky = props.isSticky ?? false;
const stickyIndex = props.stickyIndex ?? 0;

const stickyColors: StickyColor[] = [
  { bg: "bg-[#C6CFFF] dark:bg-purple-200", text: "text-purple-900" },
  { bg: "bg-[#FFB8B0] dark:bg-green-200", text: "text-green-900" },
  { bg: "bg-[#FBE8A4] dark:bg-yellow-200", text: "text-yellow-900" },
  { bg: "bg-[#ABF5FF] dark:bg-pink-200", text: "text-pink-900" },
];

const stickyClass: StickyColor = isSticky
  ? stickyColors[stickyIndex % stickyColors.length] ?? {
      bg: "bg-gray-50 dark:bg-dark-600",
      text: "text-text",
    }
  : { bg: "bg-gray-50 dark:bg-dark-600", text: "text-text" };

const baseOffset = 80;
const stickyOffset = baseOffset + stickyIndex * 50;
</script>

<style scoped>
.sticky-card {
  position: sticky;
  z-index: 20;
  transition: top 0.4s ease, transform 0.4s ease, background-color 0.4s ease,
    color 0.4s ease, box-shadow 0.4s ease;
  box-shadow: 0 10px 40px rgba(94, 23, 235, 0.2), 0 4px 15px rgba(0, 0, 0, 0.08);
}
</style>
