<script setup lang="ts">
import ProjectCard from "~/components/client-dashboard/ProjectCard.vue";
import StatsCard from "~/components/client-dashboard/StatsCard.vue";

definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

const stats = [
  {
    title: "Total Projects",
    value: 783,
    gradientFrom: "from-pink-400",
    gradientTo: "to-pink-500",
    icon: "fa-solid fa-briefcase",
  },
  {
    title: "Completed",
    value: 312,
    gradientFrom: "from-green-400",
    gradientTo: "to-green-500",
    icon: "fa-solid fa-check-circle",
  },
  {
    title: "Pending",
    value: 76,
    gradientFrom: "from-blue-400",
    gradientTo: "to-blue-500",
    icon: "fa-solid fa-hourglass-half",
  },
  {
    title: "Total Budget",
    value: "$56k",
    gradientFrom: "from-purple-400",
    gradientTo: "to-purple-500",
    icon: "fa-solid fa-dollar-sign",
  },
];
</script>

<template>
  <div class="bg-secondary-background p-6 rounded-xl">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-3xl font-semibold">Dashboard</h1>
      <p class="text-sm opacity-70">Overview of your project statistics</p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard v-for="(item, index) in stats" :key="index" v-bind="item" />
    </div>

    <ProjectCard />
  </div>
</template>
