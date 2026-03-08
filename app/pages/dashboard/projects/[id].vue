<script setup lang="ts">
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  FileText, 
  Download, 
  Plus, 
  X, 
  Upload,
  TicketCheck,
  Clock,
  AlertCircle
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

// Mock project data
const project = ref({
  id: route.params.id,
  name: 'Website Redesign',
  client: 'Acme Corporation',
  status: 'Active',
  startDate: '2024-01-15',
  deadline: '2024-03-15',
  description: 'Complete redesign of the corporate website including new branding, improved user experience, mobile responsiveness, and integration with the new CRM system. The project includes homepage redesign, product pages, about section, and contact forms.',
  files: [
    { name: 'project-brief.pdf', size: '2.4 MB', type: 'pdf' },
    { name: 'wireframes.fig', size: '8.1 MB', type: 'fig' },
    { name: 'brand-guidelines.pdf', size: '5.2 MB', type: 'pdf' }
  ]
})

const tickets = ref([
  { id: 'TKT-001', subject: 'Homepage banner not displaying', priority: 'High', status: 'Open', created: '2024-02-20' },
  { id: 'TKT-002', subject: 'Mobile navigation issue', priority: 'Medium', status: 'Replied', created: '2024-02-18' },
  { id: 'TKT-003', subject: 'Contact form validation', priority: 'Low', status: 'Closed', created: '2024-02-15' }
])

// Modal state
const showTicketModal = ref(false)
const ticketForm = ref({
  subject: '',
  description: '',
  priority: 'Medium',
  files: [] as File[]
})

const priorities = ['Low', 'Medium', 'High']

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

const handleFileSelect = (e: Event) => {
  const input = e.target as HTMLInputElement
  if (input.files) {
    ticketForm.value.files = [...ticketForm.value.files, ...Array.from(input.files)]
  }
}

const removeFile = (index: number) => {
  ticketForm.value.files.splice(index, 1)
}

const submitTicket = () => {
  console.log('Ticket submitted:', ticketForm.value)
  showTicketModal.value = false
  ticketForm.value = { subject: '', description: '', priority: 'Medium', files: [] }
}

const goToTicket = (ticketId: string) => {
  router.push(`/projects/${route.params.id}/tickets/${ticketId}`)
}
</script>

<template>
  <div class="p-4 lg:p-6 space-y-6">
    <!-- Page Header -->
    <div class="flex items-center gap-4">
      <button 
        @click="router.push('/projects')"
        class="p-2 hover:bg-gray-100 rounded-xl transition-colors"
      >
        <ArrowLeft class="w-5 h-5 text-gray-600" />
      </button>
      <div class="flex-1">
        <div class="flex flex-wrap items-center gap-3">
          <h1 class="text-2xl font-bold text-gray-900">{{ project.name }}</h1>
          <span :class="['px-3 py-1 rounded-full text-sm font-medium', getStatusColor(project.status)]">
            {{ project.status }}
          </span>
        </div>
        <p class="text-gray-500 mt-1">Project ID: #{{ project.id }}</p>
      </div>
    </div>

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
                <p class="font-medium text-gray-900">{{ project.client }}</p>
              </div>
            </div>
            
            <div class="flex items-start gap-3">
              <div class="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Calendar class="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p class="text-sm text-gray-500">Start Date</p>
                <p class="font-medium text-gray-900">{{ formatDate(project.startDate) }}</p>
              </div>
            </div>
            
            <div class="flex items-start gap-3">
              <div class="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock class="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p class="text-sm text-gray-500">Deadline</p>
                <p class="font-medium text-gray-900">{{ formatDate(project.deadline) }}</p>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <div class="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle class="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p class="text-sm text-gray-500">Status</p>
                <p class="font-medium text-gray-900">{{ project.status }}</p>
              </div>
            </div>
          </div>

          <div class="mt-6 pt-6 border-t border-gray-100">
            <h3 class="text-sm font-medium text-gray-700 mb-2">Description</h3>
            <p class="text-gray-600 leading-relaxed">{{ project.description }}</p>
          </div>
        </div>

        <!-- Support Tickets Section -->
        <div class="bg-white rounded-2xl border border-gray-200 shadow-sm">
          <div class="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center">
                <TicketCheck class="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h2 class="text-lg font-semibold text-gray-900">Support Tickets</h2>
                <p class="text-sm text-gray-500">{{ tickets.length }} tickets for this project</p>
              </div>
            </div>
            <button
              @click="showTicketModal = true"
              class="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-sm"
            >
              <Plus class="w-5 h-5" />
              Create Ticket
            </button>
          </div>

          <div class="divide-y divide-gray-100">
            <div
              v-for="ticket in tickets"
              :key="ticket.id"
              @click="goToTicket(ticket.id)"
              class="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div class="flex flex-col sm:flex-row sm:items-center gap-3">
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2 mb-1">
                    <span class="text-sm font-medium text-blue-600">{{ ticket.id }}</span>
                    <span :class="['px-2 py-0.5 rounded-full text-xs font-medium', getPriorityColor(ticket.priority)]">
                      {{ ticket.priority }}
                    </span>
                  </div>
                  <p class="font-medium text-gray-900 truncate">{{ ticket.subject }}</p>
                </div>
                <div class="flex items-center gap-3">
                  <span :class="['px-3 py-1 rounded-full text-xs font-medium', getStatusColor(ticket.status)]">
                    {{ ticket.status }}
                  </span>
                  <span class="text-sm text-gray-500">{{ formatDate(ticket.created) }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="p-4 border-t border-gray-100">
            <NuxtLink
              :to="`/projects/${route.params.id}/tickets`"
              class="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              View All Tickets →
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Attached Files -->
        <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
              <FileText class="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <h2 class="text-lg font-semibold text-gray-900">Attached Files</h2>
              <p class="text-sm text-gray-500">{{ project.files.length }} files</p>
            </div>
          </div>

          <div class="space-y-3">
            <div
              v-for="(file, index) in project.files"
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
    </div>

    <!-- Create Ticket Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition ease-in duration-150"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="showTicketModal"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          @click.self="showTicketModal = false"
        >
          <Transition
            enter-active-class="transition ease-out duration-200"
            enter-from-class="transform scale-95 opacity-0"
            enter-to-class="transform scale-100 opacity-100"
            leave-active-class="transition ease-in duration-150"
            leave-from-class="transform scale-100 opacity-100"
            leave-to-class="transform scale-95 opacity-0"
          >
            <div
              v-if="showTicketModal"
              class="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <!-- Modal Header -->
              <div class="p-6 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h3 class="text-lg font-semibold text-gray-900">Create Support Ticket</h3>
                  <p class="text-sm text-gray-500">Submit a new support request</p>
                </div>
                <button
                  @click="showTicketModal = false"
                  class="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <X class="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <!-- Modal Body -->
              <form @submit.prevent="submitTicket" class="p-6 space-y-5">
                <div class="space-y-2">
                  <label class="block text-sm font-medium text-gray-700">
                    Subject <span class="text-red-500">*</span>
                  </label>
                  <input
                    v-model="ticketForm.subject"
                    type="text"
                    required
                    placeholder="Brief description of the issue"
                    class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  />
                </div>

                <div class="space-y-2">
                  <label class="block text-sm font-medium text-gray-700">
                    Description <span class="text-red-500">*</span>
                  </label>
                  <textarea
                    v-model="ticketForm.description"
                    rows="4"
                    required
                    placeholder="Detailed description of your issue"
                    class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <div class="space-y-2">
                  <label class="block text-sm font-medium text-gray-700">Priority</label>
                  <select
                    v-model="ticketForm.priority"
                    class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                  >
                    <option v-for="priority in priorities" :key="priority" :value="priority">
                      {{ priority }}
                    </option>
                  </select>
                </div>

                <div class="space-y-2">
                  <label class="block text-sm font-medium text-gray-700">Attachment (optional)</label>
                  <div class="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-gray-300 transition-colors">
                    <input
                      type="file"
                      multiple
                      @change="handleFileSelect"
                      class="hidden"
                      id="ticket-file-upload"
                    />
                    <label for="ticket-file-upload" class="cursor-pointer">
                      <Upload class="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p class="text-sm text-gray-600">
                        Click to upload files
                      </p>
                    </label>
                  </div>

                  <div v-if="ticketForm.files.length > 0" class="space-y-2 mt-3">
                    <div
                      v-for="(file, index) in ticketForm.files"
                      :key="index"
                      class="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                    >
                      <span class="text-sm text-gray-700 truncate">{{ file.name }}</span>
                      <button
                        type="button"
                        @click="removeFile(index)"
                        class="p-1 hover:bg-gray-200 rounded transition-colors"
                      >
                        <X class="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  </div>
                </div>

                <div class="flex gap-3 pt-4">
                  <button
                    type="submit"
                    class="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
                  >
                    Submit Ticket
                  </button>
                  <button
                    type="button"
                    @click="showTicketModal = false"
                    class="px-4 py-3 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
