<script setup lang="ts">
import { computed } from "vue";

/* -----------------------------
  SAMPLE PROJECT DATA
------------------------------ */
const projects = [
  {
    id: 1,
    name: "Inventory POS System",
    team: 5,
    status: "in-progress",
    progress: 68,
    dueDate: "2025-01-30",
    budget: {
      allocated: 5000,
      spent: 3450,
    },
    technologies: ["Vue", "Nuxt", "Tailwind", "Laravel"],
    features: [
      "Barcode scanner integration",
      "POS printer support",
      "Role-based access",
      "Sales report",
    ],
  },
  {
    id: 2,
    name: "Bus Ticket Booking Platform",
    team: 4,
    status: "completed",
    progress: 100,
    dueDate: "2024-12-10",
    budget: {
      allocated: 3200,
      spent: 2980,
    },
    technologies: ["Next.js", "REST API", "JWT", "MySQL"],
    features: ["Seat selection", "Dynamic fare", "Admin dashboard"],
  },
];

/* -----------------------------
  HELPERS
------------------------------ */
const daysRemaining = (date: string) =>
  Math.ceil((new Date(date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

const budgetPercent = (spent: number, allocated: number) =>
  Math.min((spent / allocated) * 100, 100);
</script>

<template>
  <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3 mt-10">
    <NuxtLink
      to="/dashboard/project-details"
      v-for="project in projects"
      :key="project.id"
      class="rounded-lg bg-gray-50 dark:bg-gray-700 p-6 btn shadow-lg"
    >
      <!-- Header -->
      <div class="mb-4 flex items-start justify-between">
        <div>
          <h3 class="text-lg font-semibold">
            {{ project.name }}
          </h3>
          <p class="text-sm opacity-70">{{ project.team }} team members</p>
        </div>

        <!-- Status Badge -->
        <span
          class="px-3 py-1 rounded-full text-xs font-medium text-nowrap"
          :class="{
            'bg-green-100 text-green-700': project.status === 'completed',
            'bg-yellow-100 text-yellow-700': project.status === 'in-progress',
            'bg-gray-200 text-gray-700': project.status === 'on-hold',
          }"
        >
          {{ project.status }}
        </span>
      </div>

      <!-- Progress -->
      <div class="mb-4">
        <div class="flex justify-between text-sm mb-1">
          <span class="opacity-70">Progress</span>
          <span class="font-medium">{{ project.progress }}%</span>
        </div>
        <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            class="h-full bg-blue-500 transition-all"
            :style="{ width: project.progress + '%' }"
          ></div>
        </div>
      </div>

      <!-- Budget -->
      <div class="mb-4 rounded-md bg-gray-100 dark:bg-gray-600 p-3">
        <div class="flex justify-between text-sm">
          <span class="opacity-70">Budget</span>
          <span class="font-medium">
            ${{ project.budget.spent }} / ${{ project.budget.allocated }}
          </span>
        </div>

        <div class="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            class="h-full transition-all"
            :class="
              budgetPercent(project.budget.spent, project.budget.allocated) < 70
                ? 'bg-red-500'
                : budgetPercent(
                    project.budget.spent,
                    project.budget.allocated
                  ) < 70
                ? 'bg-orange-500'
                : 'bg-green-500'
            "
            :style="{
              width:
                budgetPercent(project.budget.spent, project.budget.allocated) +
                '%',
            }"
          ></div>
        </div>
      </div>

      <!-- Timeline -->
      <p class="text-sm mb-4 opacity-80">
        Due in
        <span class="font-semibold">
          {{ daysRemaining(project.dueDate) }} days
        </span>
      </p>

      <!-- Technologies -->
      <div class="mb-4">
        <p class="text-xs font-semibold opacity-60 mb-2">TECHNOLOGIES</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(tech, i) in project.technologies.slice(0, 3)"
            :key="i"
            class="px-2 py-1 text-xs rounded-md bg-blue-100 text-blue-700"
          >
            {{ tech }}
          </span>
          <span
            v-if="project.technologies.length > 3"
            class="text-xs opacity-60"
          >
            +{{ project.technologies.length - 3 }}
          </span>
        </div>
      </div>

      <!-- Features -->
      <div>
        <p class="text-xs font-semibold opacity-60 mb-2">KEY FEATURES</p>
        <p
          v-for="(feature, i) in project.features.slice(0, 2)"
          :key="i"
          class="text-sm"
        >
          • {{ feature }}
        </p>
        <p v-if="project.features.length > 2" class="text-sm opacity-60">
          +{{ project.features.length - 2 }} more
        </p>
      </div>
    </NuxtLink>
  </div>
</template>
