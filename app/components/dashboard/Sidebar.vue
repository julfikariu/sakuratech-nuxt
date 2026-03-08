<script setup lang="ts">
import {
  LayoutDashboard,
  FolderKanban,
  Ticket,
  FileText,
  UserCircle,
  KeyRound,
  LogOut,
  X,
  LayoutGrid
} from 'lucide-vue-next'

defineProps<{
  isOpen: boolean
  isCollapsed: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const route = useRoute()

const menuItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Projects', href: '/dashboard/projects', icon: FolderKanban },
  { name: 'Support Tickets', href: '/dashboard/tickets', icon: Ticket },
  { name: 'Invoices', href: '/dashboard/invoices', icon: FileText },
  { name: 'Profile Settings', href: '/dashboard/profile', icon: UserCircle },
  { name: 'Change Password', href: '/dashboard/password', icon: KeyRound }
]

const isActive = (href: string) => {
  return route.path === href
}
</script>

<template>
  <!-- Mobile Overlay -->
  <Transition
    enter-active-class="transition-opacity duration-300"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition-opacity duration-300"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-40 lg:hidden"
      @click="emit('close')"
    />
  </Transition>

  <!-- Sidebar -->
  <aside
    :class="[
      'fixed inset-y-0 left-0 z-50 bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ease-in-out shadow-sm',
      'lg:translate-x-0',
      isOpen ? 'translate-x-0' : '-translate-x-full',
      isCollapsed ? 'lg:w-[72px]' : 'lg:w-64',
      'w-64'
    ]"
  >
    <!-- Logo Header -->
    <div 
      :class="[
        'flex items-center h-16 border-b border-gray-100 transition-all duration-300',
        isCollapsed ? 'lg:justify-center lg:px-3 px-4' : 'justify-between px-4'
      ]"
    >
      <NuxtLink to="/" class="flex items-center gap-3">
        <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25 flex-shrink-0">
          <LayoutGrid class="w-5 h-5 text-white" />
        </div>
        <span 
          :class="[
            'font-bold text-gray-900 text-lg whitespace-nowrap transition-all duration-300',
            isCollapsed ? 'lg:hidden lg:opacity-0 lg:w-0' : 'opacity-100'
          ]"
        >
          Client Portal
        </span>
      </NuxtLink>
      
      <!-- Mobile Close Button -->
      <button
        class="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
        @click="emit('close')"
      >
        <X class="w-5 h-5 text-gray-500" />
      </button>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
      <NuxtLink
        v-for="item in menuItems"
        :key="item.name"
        :to="item.href"
        :class="[
          'group relative flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all duration-200',
          isActive(item.href) 
            ? 'bg-blue-50 text-blue-700' 
            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
          isCollapsed ? 'lg:justify-center lg:px-0' : ''
        ]"
        @click="emit('close')"
      >
        <component 
          :is="item.icon" 
          :class="[
            'w-5 h-5 flex-shrink-0 transition-colors',
            isActive(item.href) ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'
          ]" 
        />
        <span 
          :class="[
            'whitespace-nowrap transition-all duration-300',
            isCollapsed ? 'lg:hidden lg:opacity-0 lg:w-0 lg:overflow-hidden' : 'opacity-100'
          ]"
        >
          {{ item.name }}
        </span>
        
        <!-- Tooltip for collapsed state -->
        <div 
          v-if="isCollapsed"
          class="hidden lg:block absolute left-full ml-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-lg pointer-events-none"
        >
          {{ item.name }}
          <div class="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
        </div>
      </NuxtLink>
    </nav>

    <!-- Bottom Section -->
    <div class="p-3 border-t border-gray-100">
      <!-- Logout -->
      <button 
        :class="[
          'group relative flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium w-full transition-all duration-200 text-gray-600 hover:bg-red-50 hover:text-red-600',
          isCollapsed ? 'lg:justify-center lg:px-0' : ''
        ]"
      >
        <LogOut class="w-5 h-5 flex-shrink-0 text-gray-400 group-hover:text-red-500 transition-colors" />
        <span 
          :class="[
            'whitespace-nowrap transition-all duration-300',
            isCollapsed ? 'lg:hidden lg:opacity-0 lg:w-0 lg:overflow-hidden' : 'opacity-100'
          ]"
        >
          Logout
        </span>
        
        <!-- Tooltip for collapsed state -->
        <div 
          v-if="isCollapsed"
          class="hidden lg:block absolute left-full ml-3 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 shadow-lg pointer-events-none"
        >
          Logout
          <div class="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
        </div>
      </button>
    </div>
  </aside>
</template>
