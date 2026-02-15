<template>
  <section class="py-15 container">
    <SectionHeading
      badgeText="Our Projects"
      title="Recent Work by 'Sakura SoftTech'"
      description="Explore the products we've crafted, engineered, and scaled using Laravel, cutting-edge front-end technologies, and cloud solutions."
    />

    <div class="6 mt-10">
      <ProjectCard
        v-for="(item, i) in projects"
        :key="i"
        v-bind="item"
        :isSticky="true"
        :stickyIndex="i"
      />
    </div>
  </section>
</template>

<script setup>
const projects = [
  {
    title: "CommerceHub",
    description:
      "Multi-vendor ecommerce with subscriptions and custom checkout.",
    image: "/images/ecom_admin.png",

    techs: ["Laravel", "Livewire", "MySQL", "Docker"],
    link: "#",
    demoLink: "#",
    githubLink: "#",
  },
  {
    title: "ClinicPro",
    description: "Appointments, EMR and billing for multi-branch clinics.",
    image: "/images/ecom_admin.png",

    techs: ["Laravel", "Vue", "PostgreSQL", "AWS"],
    link: "#",
    demoLink: "#",
    githubLink: "#",
  },
  {
    title: "EduFlow",
    description: "Courses, quizzes, payments and instructor dashboards.",
    image: "/images/ecom_admin.png",

    techs: ["Laravel", "Inertia", "React", "Stripe"],
    link: "#",
    demoLink: "#",
    githubLink: "#",
  },
  {
    title: "LogiTrack",
    description: "Fleet, route optimization and live shipment tracking.",
    image: "/images/ecom_admin.png",

    techs: ["Laravel", "Redis", "Maps API", "Docker"],
    link: "#",
    demoLink: "#",
    githubLink: "#",
  },
  {
    title: "HRSpace",
    description: "Attendance, payroll and performance management.",
    image: "/images/ecom_admin.png",

    techs: ["Laravel", "Alpine", "MySQL", "S3"],
    link: "#",
    demoLink: "#",
    githubLink: "#",
  },
  {
    title: "Eventix",
    description: "Event pages, seat maps and QR-based check-ins.",
    image: "/images/ecom_admin.png",

    techs: ["Laravel", "Vue", "Stripe", "Redis"],
    link: "#",
    demoLink: "#",
    githubLink: "#",
  },
];
</script>
