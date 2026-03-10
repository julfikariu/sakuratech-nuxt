<script setup lang="ts">
import {
    Menu,
    Bell,
    ChevronDown,
    User,
    Settings,
    LogOut,
    Home,
    ChevronRight,
    PanelLeftClose,
    PanelLeft
} from 'lucide-vue-next'

const props = defineProps<{
    isCollapsed: boolean
}>()

const emit = defineEmits<{
    toggleSidebar: []
    toggleCollapse: []
}>()

const route = useRoute()

const showProfileMenu = ref(false)
const showNotifications = ref(false)

const notifications = [
    { id: 1, title: 'New project assigned', message: 'You have been added to Project Alpha', time: '5 min ago', unread: true },
    { id: 2, title: 'Invoice #1234 paid', message: 'Payment of $2,500 received', time: '1 hour ago', unread: true },
    { id: 3, title: 'Support ticket updated', message: 'Your ticket has a new response', time: '2 hours ago', unread: false }
]

const unreadCount = computed(() => notifications.filter(n => n.unread).length)

// Generate breadcrumb based on current route
const breadcrumbItems = computed(() => {
    const path = route.path
    const items: { name: string; href?: string }[] = []

    if (path === '/dashboard') {
        items.push({ name: '' })
    } else if (path === '/dashboard/projects') {
        items.push({ name: 'Projects' })
    } else if (path === '/dashboard/tickets') {
        items.push({ name: 'Support Tickets' })
    } else if (path === '/dashboard/invoices') {
        items.push({ name: 'Invoices' })
    } else if (path === '/dashboard/profile') {
        items.push({ name: 'Profile Settings' })
    } else if (path === '/dashboard/password') {
        items.push({ name: 'Change Password' })
    }

    return items
})

const closeMenus = () => {
    showProfileMenu.value = false
    showNotifications.value = false
}

// Close menus when clicking outside
if (typeof window !== 'undefined') {
    const handleClickOutside = (event: MouseEvent) => {
        const target = event.target as HTMLElement
        if (!target.closest('.profile-menu') && !target.closest('.notifications-menu')) {
            closeMenus()
        }
    }

    onMounted(() => {
        document.addEventListener('click', handleClickOutside)
    })

    onUnmounted(() => {
        document.removeEventListener('click', handleClickOutside)
    })
}
</script>

<template>
    <header class="bg-background border-b border-gray-200">
        <div class="flex items-center justify-between h-16 px-4 lg:px-6">
            <!-- Left side - Collapse, Menu and Breadcrumb -->
            <div class="flex items-center gap-2 lg:gap-4">
                <!-- Collapse Button (Desktop) -->
                <button
                    class="hidden lg:flex p-2 rounded-xl hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-700"
                    @click="emit('toggleCollapse')" :title="isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'">
                    <PanelLeftClose v-if="!isCollapsed" class="w-5 h-5" />
                    <PanelLeft v-else class="w-5 h-5" />
                </button>

                <!-- Mobile Menu Button -->
                <button class="lg:hidden p-2 -ml-2 rounded-xl hover:bg-gray-100 transition-colors"
                    @click="emit('toggleSidebar')">
                    <Menu class="w-6 h-6 text-gray-600" />
                </button>

                <!-- Breadcrumb -->
                <nav class="flex items-center gap-2">
                    <NuxtLink to="/dashboard"
                        class="flex items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors">
                        <Home class="w-4 h-4" />
                    </NuxtLink>
                    <template v-for="(item, index) in breadcrumbItems" :key="index">
                        <ChevronRight v-if="item.name !=''" class="w-4 h-4 text-gray-300" />
                        <NuxtLink v-if="item.href" :to="item.href"
                            class="text-sm text-gray-500 hover:text-gray-700 transition-colors font-medium">
                            {{ item.name }}
                        </NuxtLink>
                        <span v-else class="text-sm text-gray-600">
                            {{ item.name }}
                        </span>
                    </template>
                </nav>
            </div>

            <!-- Right side -->
            <div class="flex items-center gap-1 sm:gap-2">
                <!-- Notifications -->
                <div class="relative notifications-menu">
                    <button class="relative p-2.5 rounded-xl hover:bg-gray-100 transition-colors"
                        @click.stop="showNotifications = !showNotifications; showProfileMenu = false">
                        <Bell class="w-5 h-5 text-gray-500" />
                        <span v-if="unreadCount > 0"
                            class="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                            {{ unreadCount }}
                        </span>
                    </button>

                    <!-- Notifications Dropdown -->
                    <Transition enter-active-class="transition ease-out duration-200"
                        enter-from-class="transform opacity-0 scale-95 -translate-y-2"
                        enter-to-class="transform opacity-100 scale-100 translate-y-0"
                        leave-active-class="transition ease-in duration-150"
                        leave-from-class="transform opacity-100 scale-100 translate-y-0"
                        leave-to-class="transform opacity-0 scale-95 -translate-y-2">
                        <div v-if="showNotifications"
                            class="fixed sm:absolute right-2 sm:right-0 left-2 sm:left-auto mt-2 sm:w-96 bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden z-50">
                            <div class="px-4 py-3 border-b border-gray-100 bg-gray-50">
                                <div class="flex items-center justify-between">
                                    <h3 class="font-semibold text-gray-900">Notifications</h3>
                                    <span class="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                                        {{ unreadCount }} new
                                    </span>
                                </div>
                            </div>
                            <div class="max-h-80 overflow-y-auto">
                                <div v-for="notification in notifications" :key="notification.id" :class="[
                                    'px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-0 transition-colors',
                                    notification.unread ? 'bg-blue-50/30' : ''
                                ]">
                                    <div class="flex items-start gap-3">
                                        <div :class="[
                                            'w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0',
                                            notification.unread ? 'bg-blue-500' : 'bg-gray-300'
                                        ]" />
                                        <div class="flex-1 min-w-0">
                                            <p class="text-sm font-medium text-gray-900">{{ notification.title }}</p>
                                            <p class="text-xs text-gray-500 mt-0.5 truncate">{{ notification.message }}
                                            </p>
                                            <p class="text-xs text-gray-400 mt-1">{{ notification.time }}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="px-4 py-3 border-t border-gray-100 bg-gray-50">
                                <button
                                    class="text-sm text-blue-600 hover:text-blue-700 font-semibold w-full text-center">
                                    View all notifications
                                </button>
                            </div>
                        </div>
                    </Transition>
                </div>

                <!-- Profile Dropdown -->
                <div class="relative profile-menu">
                    <button class="flex items-center gap-2 p-1.5 sm:p-2 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                        @click.stop="showProfileMenu = !showProfileMenu; showNotifications = false">
                        <div>
                            <NuxtImg src="images/default_avatar.png" alt="User Avatar" class="w-8 h-8 rounded-full object-cover" />
                        </div>
                        <div class="hidden sm:block text-left">
                            <p class="text-sm font-semibold text-gray-500 leading-tight">John Doe</p>
                        </div>
                        <ChevronDown class="w-4 h-4 text-gray-400 hidden sm:block" />
                    </button>

                    <!-- Profile Menu -->
                    <Transition enter-active-class="transition ease-out duration-200"
                        enter-from-class="transform opacity-0 scale-95 -translate-y-2"
                        enter-to-class="transform opacity-100 scale-100 translate-y-0"
                        leave-active-class="transition ease-in duration-150"
                        leave-from-class="transform opacity-100 scale-100 translate-y-0"
                        leave-to-class="transform opacity-0 scale-95 -translate-y-2">
                        <div v-if="showProfileMenu"
                            class="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                            <!-- User Info -->
                            <div class="px-4 py-3 border-b border-gray-100 bg-gray-50">
                                <p class="text-sm font-semibold text-gray-900">John Doe</p>
                                <p class="text-xs text-gray-500">john.doe@example.com</p>
                            </div>

                            <div class="py-2">
                                <NuxtLink to="/dashboard/profile"
                                    class="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    @click="closeMenus">
                                    <User class="w-5 h-5 text-gray-400" />
                                    Profile Settings
                                </NuxtLink>
                                <NuxtLink to="/dashboard/password"
                                    class="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    @click="closeMenus">
                                    <Settings class="w-5 h-5 text-gray-400" />
                                    Change Password
                                </NuxtLink>
                            </div>

                            <div class="border-t border-gray-100 py-2">
                                <button
                                    class="flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 w-full transition-colors">
                                    <LogOut class="w-5 h-5" />
                                    Logout
                                </button>
                            </div>
                        </div>
                    </Transition>
                </div>
            </div>
        </div>
    </header>
</template>
