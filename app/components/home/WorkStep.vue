<script setup>
const steps = [
  {
    number: "1",
    title: "Planning",
    description: "We gather requirements and map a clear project plan.",
    icon: "/images/Planning.png",
    color: "from-purple-200 to-purple-400",
    textColor: "text-purple-600",
  },
  {
    number: "2",
    title: "Design",
    description: "UI/UX that matches your brand and boosts conversions.",
    icon: "/images/Design.png",
    color: "from-blue-200 to-blue-400",
    textColor: "text-blue-600",
  },
  {
    number: "3",
    title: "Development",
    description: "Laravel/PHP stack with clean code, tests, and security.",
    icon: "/images/Development.png",
    color: "from-orange-200 to-orange-400",
    textColor: "text-orange-600",
  },
  {
    number: "4",
    title: "Testing",
    description: "Rigorous testing ensures quality and performance.",
    icon: "/images/Testing.png",
    color: "from-red-200 to-red-400",
    textColor: "text-red-600",
  },
  {
    number: "5",
    title: "Launch",
    description: "Deploy your solution to the world with confidence.",
    icon: "/images/Launch.png",
    color: "from-pink-200 to-pink-400",
    textColor: "text-pink-600",
  },
  {
    number: "6",
    title: "Support",
    description: "Ongoing assistance and maintenance for your success.",
    icon: "/images/support-2.png",
    color: "from-fuchsia-200 to-fuchsia-400",
    textColor: "text-fuchsia-600",
  },
];
</script>

<template>
  <div class="container mx-auto py-15">
    <SectionHeading
      badgeText="Work Process"
      title="6 simple steps to get your 'website' ready"
      description="We work with modern and reliable technologies to build scalable and high-performance applications."
    />
    <div class="flex justify-center flex-wrap gap-10 mt-15">
      <div
        data-aos="zoom-in-up"
        v-for="step in steps"
        :key="step.number"
        class="w-full sm:w-[48%] lg:w-[31%] max-w-[300px]"
      >
        <div
          class="grid place-items-center rounded-b-[50%] rounded-t-[40px] bg-gradient-to-r p-[2px]"
          :class="step.color"
        >
          <div
            class="grid place-items-center w-full h-full bg-background dark:bg-slate-800 rounded-b-[52%] rounded-t-[38px] p-5"
          >
            <div
              class="rounded-b-[50%] rounded-t-[38px] bg-gradient-to-b from-white dark:from-gray-400 via-gray-100 dark:via-gray-800 to-gray-100 dark:to-gray-800 w-full h-full shadow-xl p-[3px] relative overflow-hidden pb-16"
            >
              <!-- Content -->
              <div
                class="rounded-t-[36px] bg-gray-100 dark:bg-gray-800 w-full h-full text-center grid place-items-center gap-3 relative pt-4 pb-12"
              >
                <NuxtImg :src="step.icon" class="w-14 h-14" />
                <h4 class="text-xl font-medium">{{ step.title }}</h4>
                <p class="w-[85%] mx-auto text-sm opacity-80">
                  {{ step.description }}
                </p>
              </div>

              <!-- Bottom Number -->
              <div
                class="absolute bottom-0 w-full h-20 rounded-t-[50%] bg-gradient-to-r grid place-items-center"
                :class="step.color"
              >
                <span
                  class="text-7xl -mt-1 font-extrabold opacity-20"
                  :class="step.textColor"
                >
                  {{ step.number }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
