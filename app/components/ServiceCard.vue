<template>
  <div data-aos="zoom-in-up">
    <div
      class="h-full bg-secondary-background rounded-2xl transition-all duration-300 hover:scale-105 p-[3px] pt-[10px]"
    >
      <!-- Card Content -->
      <div
        class="rounded-xl p-6 h-full flex flex-col bg-gray-100 dark:bg-gray-900"
        :class="isCentered ? 'grid place-items-center text-center' : ''"
      >
        <!-- ICON -->
        <div class="flex-shrink-0 mb-4">
          <div
            :class="[
              'relative w-15 h-15 rounded-xl flex items-center justify-center',
              'card-3d shadow-lg transition-all duration-300',
              colorClasses[service.type],
            ]"
            :style="{
              boxShadow: `
                0 10px 30px -5px ${getColorWithOpacity(service.type, 0.4)},
                0 20px 40px -10px ${getColorWithOpacity(service.type, 0.2)},
                inset 0 -4px 8px rgba(0, 0, 0, 0.15)
              `,
            }"
          >
            <NuxtImg :src="service.icon" class="w-10 h-10 object-contain" />
          </div>
        </div>

        <!-- TITLE -->
        <h3 class="text-lg font-semibold mb-2 text-balance">
          {{ service.title }}
        </h3>

        <!-- DESCRIPTION -->
        <p class="text-text text-sm flex-grow mb-4">
          {{ service.description }}
        </p>

        <!-- DETAILS -->
        <div
          v-if="service.details?.length"
          class="space-y-4 border-t border-gray-400 py-5"
        >
          <div
            v-for="(detail, i) in service.details"
            :key="i"
            class="text-sm text-muted-foreground flex gap-2.5 items-center"
          >
            <div
              :class="[
                'size-[22px] grid place-items-center rounded-full',
                colorClasses[service.type],
              ]"
            >
              <i class="fa-solid fa-check text-white text-xs"></i>
            </div>
            <span>{{ detail }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
type ServiceType =
  | "planning"
  | "design"
  | "development"
  | "testing"
  | "launch"
  | "support"
  | "frontend"
  | "api";

interface ServiceItem {
  id?: number;
  title: string;
  description: string;
  icon: string;
  type: ServiceType;
  details?: string[];
}

defineProps<{
  service: ServiceItem;
  isCentered?: boolean;
}>();

const colorClasses: Record<ServiceType, string> = {
  planning: "bg-[var(--stage-planning)]",
  design: "bg-[var(--stage-design)]",
  development: "bg-[var(--stage-development)]",
  testing: "bg-[var(--stage-testing)]",
  launch: "bg-[var(--stage-launch)]",
  support: "bg-[var(--stage-support)]",
  api: "bg-[var(--stage-api)]",
  frontend: "bg-[var(--stage-frontend)]",
};

function getColorWithOpacity(type: ServiceType, opacity: number): string {
  const colors: Record<ServiceType, string> = {
    planning: `rgba(99, 102, 241, ${opacity})`,
    design: `rgba(139, 92, 246, ${opacity})`,
    development: `rgba(34, 211, 238, ${opacity})`,
    testing: `rgba(74, 222, 128, ${opacity})`,
    launch: `rgba(251, 146, 60, ${opacity})`,
    support: `rgba(244, 63, 94, ${opacity})`,
    frontend: `rgba(56, 189, 248, ${opacity})`,
    api: `rgba(249, 115, 22, ${opacity})`,
  };
  return colors[type];
}
</script>
