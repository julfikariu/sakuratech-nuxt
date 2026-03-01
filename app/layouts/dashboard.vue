<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import SidebarLink from "~/components/client-dashboard/SidebarLink.vue";
import Modal from "~/components/Modal.vue";
import { useAuthStore } from "~/stores/auth";

const authStore = useAuthStore();
const open = ref(false);
const dropdownOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);

// ✅ outside click handler
const handleClickOutside = (e: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target as Node)) {
    dropdownOpen.value = false;
  }
};

const handleLogout = async () => {
  await authStore.logout();
  open.value = false;
};

onMounted(() => {
  document.addEventListener("mousedown", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("mousedown", handleClickOutside);
});
</script>

<template>
  <div
    class="min-h-screen bg-background text-text flex items-start gap-3 md:gap-5 lg:gap-8 p-2 md:p-6 lg:p-8"
  >
    <!-- <Sidebar /> -->
    <aside
      class="bg-secondary-background min-h-fit shadow-xl p-2 md:p-3 lg:p-4 rounded-xl sticky z-[200] top-2 md:top-6 lg:top-8 left-2 md:left-6 lg:left-8 flex flex-col gap-15 justify-between"
    >
      <!-- Links -->
      <div>
        <div class="px-1.5 py-1.5 md:px-2">
          <ThemeToggle />
        </div>

        <div class="mt-6 space-y-1.5">
          <SidebarLink to="/" label="home">
            <template #icon>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                viewBox="0 0 640 640"
                fill="currentColor"
              >
                <path
                  d="M341.8 72.6C329.5 61.2 310.5 61.2 298.3 72.6L74.3 280.6C64.7 289.6 61.5 303.5 66.3 315.7C71.1 327.9 82.8 336 96 336L112 336L112 512C112 547.3 140.7 576 176 576L464 576C499.3 576 528 547.3 528 512L528 336L544 336C557.2 336 569 327.9 573.8 315.7C578.6 303.5 575.4 289.5 565.8 280.6L341.8 72.6zM304 384L336 384C362.5 384 384 405.5 384 432L384 528L256 528L256 432C256 405.5 277.5 384 304 384z"
                />
              </svg>
            </template>
          </SidebarLink>
          <SidebarLink to="/dashboard" label="Dashboard">
            <template #icon>
              <svg
                width="24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
              >
                <path
                  d="M128 128C92.7 128 64 156.7 64 192L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 192C576 156.7 547.3 128 512 128L128 128zM224 384C224 401.7 209.7 416 192 416C174.3 416 160 401.7 160 384C160 366.3 174.3 352 192 352C209.7 352 224 366.3 224 384zM192 288C174.3 288 160 273.7 160 256C160 238.3 174.3 224 192 224C209.7 224 224 238.3 224 256C224 273.7 209.7 288 192 288zM312 232L456 232C469.3 232 480 242.7 480 256C480 269.3 469.3 280 456 280L312 280C298.7 280 288 269.3 288 256C288 242.7 298.7 232 312 232zM312 360L456 360C469.3 360 480 370.7 480 384C480 397.3 469.3 408 456 408L312 408C298.7 408 288 397.3 288 384C288 370.7 298.7 360 312 360z"
                />
              </svg>
            </template>
          </SidebarLink>
          <SidebarLink to="/dashboard/contracts" label="contracts">
            <template #icon>
              <svg
                fill="currentColor"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
              >
                <path
                  d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM216 128C202.7 128 192 138.7 192 152C192 165.3 202.7 176 216 176L264 176C277.3 176 288 165.3 288 152C288 138.7 277.3 128 264 128L216 128zM216 224C202.7 224 192 234.7 192 248C192 261.3 202.7 272 216 272L264 272C277.3 272 288 261.3 288 248C288 234.7 277.3 224 264 224L216 224zM286.3 384C275 384 264.4 389.1 257.4 397.9L197.3 473C189 483.3 190.7 498.5 201 506.7C211.3 514.9 226.5 513.3 234.7 502.9L281.8 444.1L297 494.8C300 505 309.4 511.9 320 511.9L424 511.9C437.3 511.9 448 501.2 448 487.9C448 474.6 437.3 463.9 424 463.9L337.9 463.9L321.8 410.3C317.1 394.6 302.7 383.9 286.3 383.9z"
                /></svg
            ></template>
          </SidebarLink>
        </div>
      </div>

      <!-- Profile Dropdown -->
      <div class="relative" ref="dropdownRef">
        <div
          @click="dropdownOpen = !dropdownOpen"
          class="btn w-full px-1.5 py-1.5 md:px-2 flex items-center gap-2.5 text-lg font-bold hover:text-white hover:bg-primary rounded-lg transition sm:flex-col sm:justify-center lg:flex-row lg:justify-start text-[#2a1f0b] dark:text-text"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="lucide lucide-settings-icon lucide-settings"
          >
            <path
              d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"
            />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span class="hidden lg:block">Setting</span>
        </div>
        <div
          v-if="dropdownOpen"
          class="absolute z-[200] bottom-0 space-y-2.5 shadow-2xl border border-gray-300 dark:border-gray-600 left-full rounded-lg p-4 w-[200px] bg-white dark:bg-gray-700"
        >
          <div
            class="flex items-center gap-2.5 pb-2.5 border-b border-gray-300 dark:border-gray-600"
          >
            <div class="size-7 lg:size-8 rounded-full bg-gray-400"></div>
            <NuxtLink
              to="/dashboard/profile"
              @click="dropdownOpen = false"
              class=""
            >
              <p class="font-medium text-sm">{{ authStore.user?.name || 'User' }}</p>
              <p class="text-xs text-ash">{{ authStore.user?.email || 'email@example.com' }}</p>
            </NuxtLink>
          </div>
          <button
            class="btn flex items-center gap-2.5"
            @click="
              dropdownOpen = false;
              open = true;
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="text-primary cursor-pointer"
            >
              <path d="m16 17 5-5-5-5" />
              <path d="M21 12H9" />
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            </svg>
            Logout
          </button>
        </div>
      </div>
    </aside>
    <main class="w-full overflow-x-hidden">
      <slot />
    </main>
  </div>

  <!-- Logout modal -->
  <Modal v-model="open" title="Are you sure to logout?">
    <div class="flex gap-4 items-center justify-between">
      <Button @click="open = false" class="flex-1 btn-close rounded-lg py-2"
        >Close</Button
      >
      <Button @click="handleLogout" class="flex-1 btn-primary rounded-lg py-2">Logout</Button>
    </div>
  </Modal>
</template>
