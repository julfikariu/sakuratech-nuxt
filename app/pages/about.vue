<template>
  <PageHero heroImg="/images/about-hero.webp" title="About Us" />
  <section class="py-15 lg:py-15 space-y-6 relative">
    <div
      class="bg-[#C5A8FB] absolute z-10 top-20 left-0 size-[240px] filter blur-[140px] rounded-full"
    />
    <div
      class="bg-primary absolute z-10 bottom-5 right-0 size-[240px] filter blur-[170px] rounded-full"
    />
    <section
      class="container grid md:grid-cols-2 gap-10 lg:gap-20 items-center relative z-20"
    >
      <div data-aos="zoom-in-right">
        <div>
          <h2 class="heading-2 mb-5">Our Mission</h2>
          <p>
            Our mission is to create reliable, user-focused digital solutions
            that blend Japanese precision with modern innovation. We aim to
            deliver secure, scalable, and intuitive technology that helps
            businesses grow with confidence.
          </p>
        </div>
      </div>
      <div data-aos="zoom-in-left">
        <NuxtImg src="/images/mission.png" class="scale-80" />
      </div>
    </section>
    <section
      class="container grid md:grid-cols-2 gap-7 md:gap-10 items-center relative z-20"
    >
      <div data-aos="zoom-in-left">
        <div>
          <h2 class="heading-2 mb-5 auto-show">Our vision</h2>
          <p>
            Our vision is to become Asia’s most trusted technology partner by
            shaping a future where design, engineering, and innovation work
            seamlessly together. We strive to build digital experiences that
            make organizations smarter, faster, and more connected.
          </p>
        </div>
      </div>
      <div data-aos="zoom-in-right" class="md:order-first"">
        <NuxtImg src="/images/vision.png" class="scale-80" />
      </div>
    </section>
  </section>
  <section class="container py-15">
    <div data-aos="zoom-in-up">
      <h2 class="heading-2 text-center">Our Team</h2>
    </div>

    <div ">
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        <div data-aos="zoom-in-up" class="rounded-xl relative group overflow-hidden">
          <NuxtImg
            class="aspect-square rounded-xl bg-gray-200 dark:bg-gray-800 group-hover:scale-105 transition-all duration-300"
            src="/images/team-1.png"
          />
          <div
            class="p-2 rounded-xl w-[90%] absolute bottom-4 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-700"
          >
            <h3 class="text-lg font-medium">Akiro Tanaka</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Chief Executive Officer
            </p>
          </div>
        </div>
        <div data-aos="zoom-in-up" class="rounded-xl relative group overflow-hidden">
          <NuxtImg
            class="aspect-square rounded-xl bg-gray-200 dark:bg-gray-800 group-hover:scale-105 transition-transform"
            src="/images/team-2.png"
          />
          <div
            class="p-2 rounded-xl w-[90%] absolute bottom-4 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-700"
          >
            <h3 class="text-lg font-medium">Akiro Tanaka</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Chief Executive Officer
            </p>
          </div>
        </div>
        <div data-aos="zoom-in-up" class="rounded-xl relative group overflow-hidden">
          <NuxtImg
            class="aspect-square rounded-xl bg-gray-200 dark:bg-gray-800 group-hover:scale-105 transition-transform"
            src="/images/team-3.png"
          />
          <div
            class="p-2 rounded-xl w-[90%] absolute bottom-4 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-700"
          >
            <h3 class="text-lg font-medium">Akiro Tanaka</h3>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Chief Executive Officer
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
