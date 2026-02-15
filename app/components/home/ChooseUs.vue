<template>
  <section class="py-10 relative">
    <!-- float image -->
    <NuxtImg
      src="/images/flat-icon-1.png"
      class="absolute left-20 -top-10 opacity-10"
    />

    <!-- Section Heading -->
    <div class="container">
      <SectionHeading
        title="Why Choose 'Sakura SoftTech'"
        description="At Sakura SoftTech, we combine innovation, expertise, and a client-first approach to deliver high-quality digital solutions."
        badgeText="Why Choose Us"
      />

      <!-- Feature Cards -->
      <div
        class="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 gap-y-20"
      >
        <FeatureCard
          icon="/images/coading.png"
          title="Expert Developers"
          description="Skilled Laravel, PHP, and full-stack developers delivering secure, scalable solutions."
          bgColor="bg-indigo-100"
          textColor="text-indigo-600"
        />

        <FeatureCard
          icon="/images/Innovative.png"
          title="Innovative Approach"
          description="We craft creative solutions that align with your business goals and brand identity."
          bgColor="bg-pink-100"
          textColor="text-pink-600"
        />

        <FeatureCard
          icon="/images/Client-Centered.png"
          title="Client-Centered"
          description="Your success is our priority. We maintain clear communication and transparency."
          bgColor="bg-green-100"
          textColor="text-green-600"
        />

        <FeatureCard
          icon="/images/process.png"
          title="Proven Process"
          description="We follow a clear working process from analysis to support for consistent results."
          bgColor="bg-yellow-100"
          textColor="text-yellow-600"
        />

        <FeatureCard
          icon="/images/Scalable.png"
          title="Scalable Solutions"
          description="Our systems are built to grow with your business, ensuring long-term value."
          bgColor="bg-blue-100"
          textColor="text-blue-600"
        />

        <FeatureCard
          icon="/images/supoort.png"
          title="Ongoing Support"
          description="We provide continuous maintenance and support so your systems never stop running."
          bgColor="bg-teal-100"
          textColor="text-teal-600"
        />
      </div>
    </div>
  </section>
</template>
