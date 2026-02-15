<script setup lang="ts">
const projects = [
  {
    id: 1,
    title: "Inventory POS System",
    description:
      "POS system with barcode scan, invoice print & stock tracking.",
    image: "/images/p1.jpeg",
  },
  {
    id: 2,
    title: "Restaurant Management",
    description: "Order, table & kitchen management with real-time sync.",
    image: "/images/p2.jpeg",
  },
  {
    id: 3,
    title: "E-commerce Platform",
    description: "Full-featured eCommerce with payment & order workflow.",
    image: "/images/p3.jpeg",
  },
  {
    id: 4,
    title: "Admin Analytics Dashboard",
    description: "Role-based admin dashboard with charts & reports.",
    image: "/images/p3.jpeg",
  },
  {
    id: 5,
    title: "Warehouse Management",
    description: "Inventory, supplier & logistics tracking system.",
    image: "/images/p2.jpeg",
  },
  {
    id: 6,
    title: "CRM Application",
    description: "Customer relationship management with sales pipeline.",
    image: "/images/p1.jpeg",
  },
];

function getBentoClass(index: number) {
  if (index % 6 === 0) return "lg:col-span-2 lg:row-span-2";
  if (index % 6 === 1) return "lg:col-span-1 lg:row-span-3";
  if (index % 6 === 2) return "lg:col-span-1 lg:row-span-3";
  if (index % 6 === 3) return "lg:col-span-1 lg:row-span-3";
  if (index % 6 === 4) return "lg:col-span-1 lg:row-span-3";
  return "lg:col-span-2 lg:row-span-2";
}
</script>
<template>
  <section class="py-20 relative">
    <!-- <img
      src="/images/background.webp"
      class="absolute inset-0 object-cover w-full h-full"
    /> -->
    <div class="container">
      <SectionHeading
        badgeText="Our Projects"
        title="Recent Work by 'Sakura SoftTech'"
        description="Explore the products we've crafted, engineered, and scaled using Laravel, cutting-edge front-end technologies, and cloud solutions."
      />

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
        <div
          v-for="(project, index) in projects"
          :key="index"
          :class="getBentoClass(index)"
        >
          <ProjectCard2
            :title="project.title"
            :description="project.description"
            :image="project.image"
          />
        </div>
      </div>
    </div>
  </section>
</template>
