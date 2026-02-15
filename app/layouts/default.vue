<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const mobileMenuOpen = ref(false);

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};

let lastScrollY = 0;

const handleScroll = () => {
  if (Math.abs(window.scrollY - lastScrollY) > 8) {
    mobileMenuOpen.value = false;
  }
  lastScrollY = window.scrollY;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  lastScrollY = window.scrollY;
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <nav class="sticky z-[999] top-0 bg-background backdrop-blur-xs shadow-xs">
    <div
      class="container flex justify-between items-center gap-2 p-2.5 rounded-full relative"
    >
      <!-- Left: Logo + Mobile DarkToggle -->
      <NuxtImg
        src="/images/white-text-logo.svg"
        class="hidden dark:block w-[170px]"
        alt="logo"
      />
      <NuxtImg
        src="/images/dark-text-logo.svg"
        class="block dark:hidden w-[170px]"
        alt="logo"
      />

      <!-- Nav links (desktop) -->
      <div class="hidden lg:flex items-center gap-8">
        <NuxtLink to="/" class="nav__link">Home</NuxtLink>
        <NuxtLink to="/about" class="nav__link">About</NuxtLink>
        <NuxtLink to="/services" class="nav__link">Services</NuxtLink>
        <NuxtLink to="/project" class="nav__link">Project</NuxtLink>
        <NuxtLink to="/contact" class="nav__link">Contact</NuxtLink>
        <NuxtLink to="/dashboard" class="nav__link">Dashboard</NuxtLink>
      </div>

      <!-- Right side (desktop) + Hamburger (mobile) -->

      <!-- Desktop: Login and DarkToggle -->
      <div class="hidden lg:flex items-center gap-2">
        <NuxtLink to="/auth/login" class="btn-primary">Login</NuxtLink>
        <ThemeToggle />
      </div>

      <!-- Mobile: Hamburger and DarkToggle -->
      <div class="flex lg:hidden items-center gap-2">
        <button
          @click="toggleMobileMenu"
          class="lg:hidden flex items-center justify-center p-2 rounded-full bg-black/10 cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="w-6 h-6"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <ThemeToggle />
      </div>

      <!-- Mobile menu dropdown -->
    </div>
    <div
      v-if="mobileMenuOpen"
      @click="mobileMenuOpen = false"
      class="fixed w-full z-20 h-screen top-[200px] left-0 bg-black/80 backdrop-blur-[4px]"
    ></div>
    <div
      v-if="mobileMenuOpen"
      class="absolute top-full left-0 w-full bg-white dark:bg-gray-900 backdrop-blur-2xl shadow-lg flex flex-col gap-4 p-4 lg:hidden z-[1000]"
    >
      <NuxtLink to="/" class="nav__link" @click="mobileMenuOpen = false"
        >Home</NuxtLink
      >
      <NuxtLink
        to="/about"
        class="nav__link"
        activeClass="text-primary"
        @click="mobileMenuOpen = false"
        >About</NuxtLink
      >
      <NuxtLink to="/services" class="nav__link" @click="mobileMenuOpen = false"
        >Services</NuxtLink
      >
      <NuxtLink to="/project" class="nav__link" @click="mobileMenuOpen = false"
        >Project</NuxtLink
      >
      <NuxtLink to="/contact" class="nav__link" @click="mobileMenuOpen = false"
        >Contact</NuxtLink
      >
      <NuxtLink
        to="/dashboard"
        class="nav__link"
        @click="mobileMenuOpen = false"
        >Dashboard</NuxtLink
      >
      <NuxtLink
        to="/auth/login"
        class="px-6 py-2 font-bold rounded-full text-white bg-primary mt-2 text-center"
        @click="mobileMenuOpen = false"
      >
        Login
      </NuxtLink>
    </div>
  </nav>
  <main class="overflow-x-clip">
    <slot />
    <GoToTop />
  </main>

  <footer class="bg-gray-900 text-gray-300 pt-12 pb-6 [&_a]:hover:text-primary">
    <div class="flex gap-10 flex-wrap container justify-between [&_li]:mb-2.5">
      <!-- Company Info -->
      <div class="lg:pr-20">
        <h3 class="text-2xl font-bold text-white mb-4">Sakura SoftTech</h3>
        <p class="text-gray-400 text-sm max-w-[400px]">
          We craft high-performance web solutions with Laravel, PHP, and modern
          DevOps practices.
        </p>
        <div class="flex space-x-4 mt-4">
          <a href="#" class=""><i class="fab fa-facebook-f"></i></a>
          <a href="#" class=""><i class="fab fa-twitter"></i></a>
          <a href="#" class=""><i class="fab fa-linkedin-in"></i></a>
          <a href="#" class=""><i class="fab fa-github"></i></a>
        </div>
      </div>

      <!-- Quick Links -->
      <div class="">
        <div class="mb-6 w-fit">
          <h3 class="text-lg font-semibold text-white">Quick Links</h3>
          <div class="flex justify-between mt-2">
            <div
              class="w-[75%] border-[1.5px] border-gray-50 rounded-full"
            ></div>
            <div
              class="w-[20%] border-[1.5px] border-gray-50 rounded-full"
            ></div>
          </div>
        </div>
        <ul class="space-y-2">
          <li><NuxtLink to="/" class="">Home</NuxtLink></li>
          <li><NuxtLink to="/about" class="">About</NuxtLink></li>
          <li>
            <NuxtLink to="/services" class="">Services</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/project" class="">Projects</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/contact" class="">Contact</NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Services -->
      <div>
        <div class="mb-6 w-fit">
          <h3 class="text-lg font-semibold text-white">Our Services</h3>
          <div class="flex justify-between mt-2">
            <div
              class="w-[75%] border-[1.5px] border-gray-50 rounded-full"
            ></div>
            <div
              class="w-[20%] border-[1.5px] border-gray-50 rounded-full"
            ></div>
          </div>
        </div>

        <ul class="space-y-2">
          <li>
            <NuxtLink to="/services" class="">Laravel Development</NuxtLink>
          </li>
          <li><NuxtLink to="/services" class="">PHP Solutions</NuxtLink></li>
          <li>
            <NuxtLink to="/services" class="">DevOps & Deployment</NuxtLink>
          </li>
          <li><NuxtLink to="/services" class="">UI/UX Design</NuxtLink></li>
          <li><NuxtLink to="/services" class="">Cloud Hosting</NuxtLink></li>
        </ul>
      </div>

      <!-- Contact Info -->
      <div>
        <div class="mb-6 w-fit">
          <h3 class="text-lg font-semibold text-white">Get in Touch</h3>
          <div class="flex justify-between mt-2">
            <div
              class="w-[75%] border-[1.5px] border-gray-50 rounded-full"
            ></div>
            <div
              class="w-[20%] border-[1.5px] border-gray-50 rounded-full"
            ></div>
          </div>
        </div>

        <ul class="space-y-3 text-sm">
          <li class="flex items-start space-x-2">
            <i class="fas fa-map-marker-alt mt-1"></i>
            <span>123 Sakura Street, Dhaka, Bangladesh</span>
          </li>
          <li class="flex items-start space-x-2">
            <i class="fas fa-phone-alt mt-1"></i>
            <span>+880 1234 567 890</span>
          </li>
          <li class="flex items-start space-x-2">
            <i class="fas fa-envelope mt-1"></i>
            <span>info@sakurait.com</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div
      class="container border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500"
    >
      <p>© <span id="year">2025</span> Sakura SoftTech. All rights reserved.</p>
    </div>
  </footer>
</template>
