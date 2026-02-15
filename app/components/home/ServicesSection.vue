<template>
  <div class="relative">
    <NuxtImg
      src="/images/gird-2.png"
      class="absolute left-0 right-0 top-15 opacity-10 dark:opacity-15 z-10 w-full"
    />

    <section class="container py-20 relative z-20">
      <SectionHeading
        badgeText="Our Services"
        title="What 'We Do' at"
        description="From idea to launch — Laravel, APIs, dashboards and DevOps."
      />

      <div class="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ServiceCard
          icon="fas fa-code"
          title="Laravel Web Development"
          description="Secure, scalable and maintainable apps powered by Laravel & PHP 8+."
          action="Start a project"
          class="lg:col-span-2"
        />

        <ServiceCard
          icon="fas fa-cubes"
          title="API Development"
          description="Build robust REST APIs that seamlessly integrate and enhance application functionality."
        />

        <ServiceCard
          icon="fas fa-shopping-cart"
          title="eCommerce Solutions"
          description="Custom carts, payments, subscriptions & marketplace features."
        />

        <ServiceCard
          icon="fas fa-laptop-code"
          title="Admin Dashboards"
          description="Feature-rich back-offices, role/permission, analytics & exports."
        />

        <ServiceCard
          icon="fas fa-mobile-alt"
          title="Quality Assurance"
          description="QA team guarantees top-notch functionality and performance for an exceptional user experience."
        />

        <ServiceCard
          icon="fas fa-drafting-compass"
          title="UI/UX & Front-end"
          description="Tailwind, Vue/React, accessibility and delightful interactions."
          class="lg:col-span-2"
        />

        <ServiceCard
          icon="fas fa-sync-alt"
          title="DevOps & CI/CD"
          description="Docker, GitHub Actions, AWS/Linode deploys, monitoring & backups."
        />

        <ServiceCard
          icon="fas fa-life-ring"
          title="Maintenance & Support"
          description="Security updates, performance tuning, bug fixes and SLA support."
        />
      </div>
    </section>
  </div>
</template>
