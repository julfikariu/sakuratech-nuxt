<script setup lang="ts">
import { computed } from "vue";

definePageMeta({
  layout: "dashboard",
});

/* -----------------------------
  SAMPLE PROJECT DATA
------------------------------ */
const project = {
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
};

const activeTab = ref<"details" | "files" | "track">("details");

/* -----------------------------
  HELPERS
------------------------------ */
const daysRemaining = (date: string) =>
  Math.ceil((new Date(date).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

const budgetPercent = (spent: number, allocated: number) =>
  Math.min((spent / allocated) * 100, 100);
</script>

<template>
  <div class="bg-secondary-background p-4 md:p-6 rounded-xl space-y-4">
    <div class="flex gap-2.5 items-start w-full justify-between">
      <h3 class="text-lg font-semibold">{{ project.name }}</h3>
      <NuxtLink
        to="/dashboard"
        class="btn text-xs py-3.5 px-4 font-bold leading-0 bg-background shadow-inner rounded-md grid place-items-center"
      >
        Back
      </NuxtLink>
    </div>
    <div class="flex border-b border-b-gray-400">
      <span
        class="px-3 py-1.5 cursor-pointer"
        :class="
          activeTab === 'details' && 'border-b-2 border-primary font-semibold'
        "
        @click="activeTab = 'details'"
      >
        Details
      </span>

      <span
        class="px-3 py-1.5 cursor-pointer"
        :class="
          activeTab === 'files' && 'border-b-2 border-primary font-semibold'
        "
        @click="activeTab = 'files'"
      >
        Files
      </span>

      <span
        class="px-3 py-1.5 cursor-pointer"
        :class="
          activeTab === 'track' && 'border-b-2 border-primary font-semibold'
        "
        @click="activeTab = 'track'"
      >
        Track
      </span>
    </div>

    <div>
      <!-- details -->
      <div
        v-if="activeTab === 'details'"
        class="rounded-lg bg-gray-50 dark:bg-gray-700 p-3 md:p-6 transition-all shadow-lg"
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
                budgetPercent(project.budget.spent, project.budget.allocated) <
                70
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
                  budgetPercent(
                    project.budget.spent,
                    project.budget.allocated
                  ) + '%',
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
              v-for="(tech, i) in project.technologies"
              :key="i"
              class="px-2 py-1 text-xs rounded-md bg-blue-100 text-blue-700"
            >
              {{ tech }}
            </span>
          </div>
        </div>

        <!-- Features -->
        <div>
          <p class="text-xs font-semibold opacity-60 mb-2">KEY FEATURES</p>
          <p v-for="(feature, i) in project.features" :key="i" class="text-sm">
            • {{ feature }}
          </p>
        </div>
      </div>

      <!-- Files -->
      <div
        v-if="activeTab === 'files'"
        class="bg-gray-50 dark:bg-gray-700 space-y-6 p-4 md:p-6 rounded-lg"
      >
        <div class="flex gap-4 items-center">
          <NuxtImg src="/images/file.png" />
          <div>
            <h3 class="font-bold">Project-Documentation.pdf</h3>
            <p class="text-sm opacity-70">2.3 MB • PDF Document</p>
          </div>
        </div>
        <div class="flex gap-4 items-center">
          <NuxtImg src="/images/file.png" />
          <div>
            <h3 class="font-bold">Project-Documentation.pdf</h3>
            <p class="text-sm opacity-70">2.3 MB • PDF Document</p>
          </div>
        </div>
        <div class="flex gap-4 items-center">
          <NuxtImg src="/images/file.png" />
          <div>
            <h3 class="font-bold">Project-Documentation.pdf</h3>
            <p class="text-sm opacity-70">2.3 MB • PDF Document</p>
          </div>
        </div>
      </div>

      <!-- Track -->
      <div
        v-if="activeTab === 'track'"
        class="bg-gray-50 dark:bg-gray-700 space-y-6 p-4 md:p-6 rounded-lg"
      >
        <div
          class="flex flex-col md:flex-row-reverse justify-between md:items-center mb-6 gap-2"
        >
          <span
            class="max-w-min px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium whitespace-nowrap"
          >
            <i class="fas fa-spinner fa-spin mr-1"></i> Active
          </span>
          <h2 class="text-base md:text-xl font-bold">
            Example 1: E-Commerce Website
          </h2>
        </div>

        <p class="mb-8">
          This project is currently in the Development phase with Design
          completed and Testing upcoming.
        </p>

        <!-- Progress Bar -->
        <div class="mb-10">
          <div class="flex justify-between text-sm mb-2">
            <span>Progress: 50%</span>
            <span>Development Phase</span>
          </div>
          <div class="h-2 rounded-full bg-gray-500 overflow-hidden">
            <div
              class="h-full bg-green-500 rounded-full"
              style="width: 50%"
            ></div>
          </div>
        </div>

        <!-- Tracking Steps -->
        <div class="relative">
          <!-- Connecting Line -->
          <div
            class="absolute left-0 right-0 top-5 h-0.5 bg-gray-300 hidden md:block"
          ></div>

          <div
            class="grid grid-cols-2 md:flex md:justify-between relative z-10"
          >
            <!-- Step 1: Planning -->
            <div class="flex flex-col items-center mb-8 md:mb-0">
              <div
                class="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg mb-3"
              >
                <i class="fas fa-clipboard-list text-lg"></i>
              </div>
              <span class="text-sm font-medium text-gray-800">Planning</span>
              <div class="flex items-center mt-1">
                <i class="fas fa-check text-green-500 text-xs mr-1"></i>
                <span class="text-xs">Completed</span>
              </div>
            </div>

            <!-- Step 2: Design -->
            <div class="flex flex-col items-center mb-8 md:mb-0">
              <div
                class="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center shadow-lg mb-3"
              >
                <i class="fas fa-palette text-lg"></i>
              </div>
              <span class="text-sm font-medium text-gray-800">Design</span>
              <div class="flex items-center mt-1">
                <i class="fas fa-check text-green-500 text-xs mr-1"></i>
                <span class="text-xs">Completed</span>
              </div>
            </div>

            <!-- Step 3: Development -->
            <div class="flex flex-col items-center mb-8 md:mb-0">
              <div
                class="w-12 h-12 rounded-full bg-yellow-500 text-white flex items-center justify-center shadow-lg mb-3 relative"
              >
                <i class="fas fa-code text-lg"></i>
                <div
                  class="absolute -top-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center"
                >
                  <i class="fas fa-spinner fa-spin text-xs"></i>
                </div>
              </div>
              <span class="text-sm font-medium text-gray-800">Development</span>
              <div class="flex items-center mt-1">
                <i
                  class="fas fa-spinner fa-spin text-yellow-500 text-xs mr-1"
                ></i>
                <span class="text-xs">In Progress</span>
              </div>
            </div>

            <!-- Step 4: Testing -->
            <div class="flex flex-col items-center mb-8 md:mb-0">
              <div
                class="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center mb-3"
              >
                <i class="fas fa-vial text-lg"></i>
              </div>
              <span class="text-sm font-medium">Testing</span>
              <div class="flex items-center mt-1">
                <span class="text-xs text-gray-400">Up Next</span>
              </div>
            </div>

            <!-- Step 5: Launch -->
            <div class="flex flex-col items-center mb-8 md:mb-0">
              <div
                class="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center mb-3"
              >
                <i class="fas fa-rocket text-lg"></i>
              </div>
              <span class="text-sm font-medium">Launch</span>
              <div class="flex items-center mt-1">
                <span class="text-xs text-gray-400">Pending</span>
              </div>
            </div>

            <!-- Step 6: Support -->
            <div class="flex flex-col items-center">
              <div
                class="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center mb-3"
              >
                <i class="fas fa-headset text-lg"></i>
              </div>
              <span class="text-sm font-medium">Support</span>
              <div class="flex items-center mt-1">
                <span class="text-xs text-gray-400">Pending</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
