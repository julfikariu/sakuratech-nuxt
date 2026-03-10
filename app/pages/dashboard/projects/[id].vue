<script setup lang="ts">
import {
    AlertCircle,
    ArrowLeft,
    Calendar,
    Clock,
    Download,
    FileText,
    TicketCheck,
    User
} from 'lucide-vue-next'
import { onMounted, ref, watch } from 'vue'

definePageMeta({
    layout: "dashboard",
    middleware: "auth",
});

const route = useRoute()
const router = useRouter()

const activeTab = ref<'info' | 'files' | 'tasks'>('info')
const project = ref<any>(null)
const files = ref<any[]>([])
const tasks = ref<any[]>([])
const loading = ref(false)

// fetch all data at once when page mounts
const loadData = async () => {
  loading.value = true
  const id = route.params.id
  try {
    const [pRes, fRes, tRes] = await Promise.all([
      $fetch(`/api/project/${id}`),
      $fetch(`/api/project/files/${id}`),
      $fetch(`/api/project/task/${id}`)
    ])
    project.value = pRes.data
    files.value = fRes.data || []
    tasks.value = tRes.data || []
  } catch (err) {
    console.error('Failed to load project details', err)
  } finally {
    loading.value = false
  }
}

onMounted(loadData)

// re-run when the id param changes (router may reuse the same component instance)
watch(
  () => route.params.id,
  () => {
    if (route.params.id) {
      loadData()
    }
  }
)

const switchTab = (tab: 'info'|'files'|'tasks') => {
  activeTab.value = tab
}

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    'Active': 'bg-green-100 text-green-700',
    'On Hold': 'bg-yellow-100 text-yellow-700',
    'Completed': 'bg-blue-100 text-blue-700',
    'Open': 'bg-orange-100 text-orange-700',
    'Replied': 'bg-blue-100 text-blue-700',
    'Closed': 'bg-gray-100 text-gray-700'
  }
  return colors[status] || 'bg-gray-100 text-gray-700'
}

const getPriorityColor = (priority: string) => {
  const colors: Record<string, string> = {
    'High': 'bg-red-100 text-red-700',
    'Medium': 'bg-yellow-100 text-yellow-700',
    'Low': 'bg-green-100 text-green-700'
  }
  return colors[priority] || 'bg-gray-100 text-gray-700'
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<template>
  <div class="p-4 lg:p-6 space-y-6">
    <div v-if="loading" class="text-center text-gray-500">Loading project…</div>
    <!-- Page Header -->
    <div class="flex items-center gap-4">
      <button 
        @click="router.push('/dashboard/projects')"
        class="p-2 hover:bg-gray-100 rounded-xl transition-colors"
      >
        <ArrowLeft class="w-5 h-5 text-gray-600" />
      </button>
      <div class="flex-1">
        <div class="flex flex-wrap items-center gap-3">
          <h1 class="text-2xl font-bold text-gray-900">{{ project?.name || '...' }}</h1>
          <span v-if="project" :class="['px-3 py-1 rounded-full text-sm font-medium', getStatusColor(project.status)]">
            {{ project.status }}
          </span>
        </div>
        <p class="text-gray-500 mt-1">Project ID: #{{ project?.id }}</p>
      </div>
    </div>

    <!-- Tabs -->
    <div class="mt-4 border-b flex space-x-6">
      <button
        @click="switchTab('info')"
        :class="activeTab === 'info' ? 'border-b-2 border-blue-600 pb-2 text-blue-600' : 'text-gray-600 pb-2'"
      >Info</button>
      <button
        @click="switchTab('files')"
        :class="activeTab === 'files' ? 'border-b-2 border-blue-600 pb-2 text-blue-600' : 'text-gray-600 pb-2'"
      >Files</button>
      <button
        @click="switchTab('tasks')"
        :class="activeTab === 'tasks' ? 'border-b-2 border-blue-600 pb-2 text-blue-600' : 'text-gray-600 pb-2'"
      >Tasks</button>
    </div>

    <!-- Tab Content -->
    <div v-if="activeTab === 'info'">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Project Details Card -->
          <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">Project Details</h2>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <User class="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-500">Client</p>
                  <p class="font-medium text-gray-900">{{ project?.client_name }}</p>
                </div>
              </div>
              
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Calendar class="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-500">Start Date</p>
                  <p class="font-medium text-gray-900">{{ formatDate(project?.start_date) }}</p>
                </div>
              </div>
              
              <div class="flex items-start gap-3">
                <div class="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock class="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-500">Deadline</p>
                  <p class="font-medium text-gray-900">{{ formatDate(project?.deadline) }}</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <AlertCircle class="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p class="text-sm text-gray-500">Status</p>
                  <p class="font-medium text-gray-900">{{ project?.status }}</p>
                </div>
              </div>
            </div>

            <div class="mt-6 pt-6 border-t border-gray-100">
              <h3 class="text-sm font-medium text-gray-700 mb-2">Description</h3>
              <p class="text-gray-600 leading-relaxed">{{ project?.description }}</p>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <!-- empty or future overview -->
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'files'">
      <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
            <FileText class="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 class="text-lg font-semibold text-gray-900">Attached Files</h2>
            <p class="text-sm text-gray-500">{{ files.length }} files</p>
          </div>
        </div>

        <div class="space-y-3">
          <div
            v-for="(file, index) in files"
            :key="index"
            class="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200">
                <FileText class="w-5 h-5 text-gray-500" />
              </div>
              <div class="min-w-0">
                <p class="text-sm font-medium text-gray-700 truncate">{{ file.name }}</p>
                <p class="text-xs text-gray-400">{{ file.size }}</p>
              </div>
            </div>
            <button class="p-2 hover:bg-white rounded-lg transition-colors">
              <Download class="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="activeTab === 'tasks'">
      <div class="bg-white rounded-2xl border border-gray-200 shadow-sm">
        <div class="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
              <TicketCheck class="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <h2 class="text-lg font-semibold text-gray-900">Tasks</h2>
              <p class="text-sm text-gray-500">{{ tasks.length }} task(s)</p>
            </div>
          </div>
          <!-- potential create task button could go here -->
        </div>

        <div class="divide-y divide-gray-100">
          <div
            v-for="task in tasks"
            :key="task.id"
            class="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <div class="flex flex-col sm:flex-row sm:items-center gap-3">
              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-2 mb-1">
                  <span class="text-sm font-medium text-blue-600">{{ task.id }}</span>
                  <span :class="['px-2 py-0.5 rounded-full text-xs font-medium', getPriorityColor(task.priority)]">
                    {{ task.priority }}
                  </span>
                </div>
                <p class="font-medium text-gray-900 truncate">{{ task.subject }}</p>
              </div>
              <div class="flex items-center gap-3">
                <span :class="['px-3 py-1 rounded-full text-xs font-medium', getStatusColor(task.status)]">
                  {{ task.status }}
                </span>
                <span class="text-sm text-gray-500">{{ formatDate(task.created) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
