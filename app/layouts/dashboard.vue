<script setup lang="ts">
import Sidebar from "~/components/dashboard/Sidebar.vue";
import Header from "~/components/dashboard/Header.vue";

definePageMeta({
    layout: "dashboard",
    middleware: "auth",
});

const sidebarOpen = ref(false)
const sidebarCollapsed = ref(false)

const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
    sidebarOpen.value = false
}

const toggleCollapse = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
}
</script>

<template>
    <div class="min-h-screen bg-background">
        <!-- Sidebar -->
        <Sidebar :is-open="sidebarOpen" :is-collapsed="sidebarCollapsed" @close="closeSidebar" />

        <!-- Main Content -->
        <div :class="[
            'flex flex-col min-h-screen transition-all duration-300',
            sidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-64'
        ]">
            <!-- Header -->
            <Header :is-collapsed="sidebarCollapsed" @toggle-sidebar="toggleSidebar"
                @toggle-collapse="toggleCollapse" />

            <!-- Page Content -->
            <main class="flex-1">
                <slot />
            </main>

            <!-- Footer -->
            <footer class="bg-gray-100 border-t border-gray-200 py-4 px-6">
                <div class="flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p class="text-sm text-gray-500">
                        2026 Sakura Tech. All rights reserved.
                    </p>
                    <div class="flex items-center gap-4">
                        <a href="#" class="text-sm text-gray-500 hover:text-gray-700 transition-colors">Privacy
                            Policy</a>
                        <a href="#" class="text-sm text-gray-500 hover:text-gray-700 transition-colors">Terms of
                            Service</a>
                    </div>
                </div>
            </footer>
        </div>
    </div>
</template>
