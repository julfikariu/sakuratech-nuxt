<template>
  <div class="min-h-screen bg-background relative pt-20">
    <!-- Background  -->
    <NuxtImg
      src="/images/gird-2.png"
      class="absolute left-0 right-0 top-15 opacity-[7%] dark:opacity-15 z-10 w-full"
    />
    <div class="absolute inset-0 opacity-30 z-10">
      <div
        class="absolute top-20 left-10 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-[240px]"
      ></div>
      <div
        class="absolute top-40 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-[240px] delay-2000"
      ></div>
      <div
        class="absolute -bottom-8 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-[240px] delay-4000"
      ></div>
    </div>

    <div class="container">
      <!-- Section Heading -->
      <SectionHeading
        badgeText="Our Services"
        title="What 'We Do' at"
        description="From idea to launch — Laravel, APIs, dashboards and DevOps."
      />

      <!-- Services card -->
      <div class="relative z-20 py-20">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ServiceCard
            v-for="service in services"
            :key="service.id"
            :service="service"
            isCentered
          />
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
  id: number;
  title: string;
  description: string;
  icon: string;
  type: ServiceType;
}
const services: ServiceItem[] = [
  {
    id: 1,
    title: "Laravel Web Development",
    description:
      "Secure, scalable and maintainable apps powered by Laravel & PHP 8+.",
    icon: "/images/code.gif",

    type: "development",
  },
  {
    id: 2,
    title: "API Development",
    description:
      "Build robust REST APIs that seamlessly integrate and enhance application functionality.",
    icon: "/images/API.gif",

    type: "api",
  },
  {
    id: 3,
    title: "eCommerce Solutions",
    description:
      "Custom carts, payments, subscriptions & marketplace features.",
    icon: "/images/eCommerce.gif",

    type: "design",
  },
  {
    id: 4,
    title: "Admin Dashboards",
    description:
      "Feature-rich back-offices, role/permission, analytics & exports.",
    icon: "/images/analytics.gif",

    type: "planning",
  },
  {
    id: 5,
    title: "Quality Assurance",
    description:
      "QA team guarantees top-notch functionality and performance for an exceptional user experience.",
    icon: "/images/quality.gif",

    type: "testing",
  },
  {
    id: 6,
    title: "UI/UX & Front-end",
    description:
      "Tailwind, Vue/React, accessibility and delightful interactions.",
    icon: "/images/ui.gif",

    type: "frontend",
  },
  {
    id: 7,
    title: "DevOps & CI/CD",
    description:
      "Docker, GitHub Actions, AWS/Linode deploys, monitoring & backups.",
    icon: "/images/restart.gif",

    type: "launch",
  },
  {
    id: 8,
    title: "Maintenance & Support",
    description:
      "Security updates, performance tuning, bug fixes and SLA support.",
    icon: "/images/Service.gif",

    type: "support",
  },
];
</script>
