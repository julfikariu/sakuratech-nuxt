<template>
  <PageHero heroImg="/images/services-hero.webp" title="Our Services" />
  <div class="min-h-screen bg-background relative pt-20">
    <!-- Background blobs -->
    <NuxtImg
      src="/images/gird-2.png"
      class="absolute left-0 right-0 top-15 opacity-10 dark:opacity-20 z-10 w-full"
    />
    <NuxtImg
      src="/images/gird-2.png"
      class="absolute left-0 right-0 bottom-0 opacity-10 dark:opacity-20 z-10 w-full"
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

    <!-- Services Grid -->
    <div class="relative z-20 container py-20">
      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10"
      >
        <ServiceCard
          v-for="service in services"
          :key="service.id"
          :service="service"
        />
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
  | "api"
  | "frontend";

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  type: ServiceType; // ✅ REQUIRED
  gradient?: string;
  neonColor?: string;
  details?: string[];
}

const services: ServiceItem[] = [
  {
    id: 1,
    title: "Laravel Web Development",
    description:
      "Secure, scalable and maintainable apps powered by Laravel & PHP 8+.",
    icon: "/images/code.gif",
    gradient: "from-cyan-400 to-blue-500",
    neonColor: "cyan",
    type: "development",
    details: [
      "Secure & scalable architecture",
      "Clean, maintainable PHP code",
      "RESTful backend development",
      "Optimized database queries",
      "Modular feature implementation",
      "Production-ready deployments",
    ],
  },
  {
    id: 2,
    title: "API Development",
    description:
      "Build robust REST APIs that seamlessly integrate and enhance application functionality.",
    icon: "/images/API.gif",
    gradient: "from-purple-400 to-violet-500",
    neonColor: "purple",
    type: "api",
    details: [
      "RESTful API architecture",
      "Secure authentication systems",
      "Fast response handling",
      "Third-party API integration",
      "Clear API documentation",
      "Scalable endpoint structure",
    ],
  },
  {
    id: 3,
    title: "eCommerce Solutions",
    description:
      "Custom carts, payments, subscriptions & marketplace features.",
    icon: "/images/eCommerce.gif",
    gradient: "from-pink-400 to-rose-500",
    neonColor: "pink",
    type: "design",
    details: [
      "Custom shopping cart system",
      "Secure payment gateway integration",
      "Subscription billing solutions",
      "Order and inventory management",
      "Multi-vendor marketplace features",
      "User-friendly checkout flow",
    ],
  },
  {
    id: 4,
    title: "Admin Dashboards",
    description:
      "Feature-rich back-offices, role/permission, analytics & exports.",
    icon: "/images/analytics.gif",
    gradient: "from-green-400 to-emerald-500",
    neonColor: "green",
    type: "planning",
    details: [
      "Role-based access control",
      "Interactive analytics dashboard",
      "Advanced data filtering",
      "CSV and Excel exports",
      "Real-time system monitoring",
      "Responsive admin interface",
    ],
  },
  {
    id: 5,
    title: "Quality Assurance",
    description:
      "QA team guarantees top-notch functionality and performance for an exceptional user experience.",
    icon: "/images/quality.gif",
    gradient: "from-amber-400 to-orange-500",
    neonColor: "orange",
    type: "testing",
    details: [
      "Manual and automated testing",
      "Bug detection and reporting",
      "Performance and load testing",
      "Cross-browser compatibility checks",
      "UI and UX validation",
      "Stable release assurance",
    ],
  },
  {
    id: 6,
    title: "UI/UX & Front-end",
    description:
      "Tailwind, Vue/React, accessibility and delightful interactions.",
    icon: "/images/ui.gif",
    gradient: "from-indigo-400 to-blue-500",
    neonColor: "indigo",
    type: "frontend",
    details: [
      "Modern responsive UI design",
      "Tailwind CSS implementation",
      "Vue and React development",
      "Smooth animations and transitions",
      "Accessibility-friendly layouts",
      "Pixel-perfect component build",
    ],
  },
  {
    id: 7,
    title: "DevOps & CI/CD",
    description:
      "Docker, GitHub Actions, AWS/Linode deploys, monitoring & backups.",
    icon: "/images/restart.gif",
    gradient: "from-teal-400 to-cyan-500",
    neonColor: "teal",
    type: "launch",
    details: [
      "Automated CI/CD pipelines",
      "Dockerized application setup",
      "Cloud server deployments",
      "Monitoring and alert systems",
      "Automated backup solutions",
      "Scalable infrastructure management",
    ],
  },
  {
    id: 8,
    title: "Maintenance & Support",
    description:
      "Security updates, performance tuning, bug fixes and SLA support.",
    icon: "/images/Service.gif",
    gradient: "from-lime-400 to-green-500",
    neonColor: "lime",
    type: "support",
    details: [
      "Regular security updates",
      "Performance optimization tasks",
      "Bug fixing and improvements",
      "Server health monitoring",
      "Ongoing technical support",
      "SLA-based maintenance plans",
    ],
  },
];
</script>
