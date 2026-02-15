<template>
  <section class="container my-15">
    <SectionHeading
      badgeText="Work Process"
      title="6 simple steps to get your 'website' ready"
      description="We work with modern and reliable technologies to build scalable and high-performance applications."
    />

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10">
      <ProcessCard
        v-for="step in steps"
        :key="step.number"
        :number="step.number"
        :title="step.title"
        :description="step.description"
        :icon="step.icon"
        :color="step.color"
        :borderColor="step.borderColor"
        :textColor="step.textColor"
      />
    </div>
  </section>
</template>

<script setup>
import ProcessCard from "./ProcessCard.vue";

const steps = [
  {
    number: "1",
    title: "Planning",
    description: "We gather requirements and map a clear project plan.",
    icon: "/images/Planning.png",
    color: "from-purple-50 to-purple-200 ",
    borderColor: "border-purple-200 dark:border-purple-400",
    textColor: "text-purple-600 ",
  },
  {
    number: "2",
    title: "Design",
    description: "UI/UX that matches your brand and boosts conversions.",
    icon: "/images/Design.png",
    color: "from-blue-50 to-blue-200 ",
    borderColor: "border-blue-200 dark:border-blue-400",
    textColor: "text-blue-600 ",
  },
  {
    number: "3",
    title: "Development",
    description: "Laravel/PHP stack with clean code, tests, and security.",
    icon: "/images/Development.png",
    color: "from-orange-50 to-orange-200 ",
    borderColor: "border-orange-200 dark:border-orange-400",
    textColor: "text-orange-600 ",
  },
  {
    number: "4",
    title: "Testing",
    description: "Rigorous testing ensures quality and performance.",
    icon: "/images/Testing.png",
    color: "from-red-50 to-red-200 ",
    borderColor: "border-red-200 dark:border-red-400",
    textColor: "text-red-600 ",
  },
  {
    number: "5",
    title: "Launch",
    description: "Deploy your solution to the world with confidence.",
    icon: "/images/Launch.png",
    color: "from-amber-50 to-amber-200  ",
    borderColor: "border-amber-200 dark:border-amber-400",
    textColor: "text-amber-600 ",
  },
  {
    number: "6",
    title: "Support",
    description: "Ongoing assistance and maintenance for your success.",
    icon: "/images/support-2.png",
    color: "from-cyan-50 to-cyan-200 ",
    borderColor: "border-cyan-200 dark:border-cyan-400",
    textColor: "text-cyan-600 ",
  },
];
</script>
