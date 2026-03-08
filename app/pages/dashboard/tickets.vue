<script setup lang="ts">
import { Plus, Search, X, Eye, AlertCircle } from 'lucide-vue-next'

definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

const router = useRouter()
const searchQuery = ref('')
const showNewTicketModal = ref(false)
const statusFilter = ref('')
const priorityFilter = ref('')

// New Ticket Form
const newTicket = ref({
  subject: '',
  priority: 'Medium',
  project: '',
  description: ''
})

const projects = [
  { id: 'PRJ-001', name: 'Website Redesign' },
  { id: 'PRJ-002', name: 'Mobile App Development' },
  { id: 'PRJ-003', name: 'E-commerce Platform' },
  { id: 'PRJ-004', name: 'API Integration' },
  { id: 'PRJ-005', name: 'CRM System' },
  { id: 'PRJ-006', name: 'Dashboard Analytics' }
]

const tickets = ref([
  { id: 'TKT-001', subject: 'Login issue on mobile devices', priority: 'High', status: 'Open', project: 'Website Redesign', created: '2024-02-25', lastUpdate: '2024-02-26' },
  { id: 'TKT-002', subject: 'Payment gateway error during checkout', priority: 'Critical', status: 'In Progress', project: 'E-commerce Platform', created: '2024-02-24', lastUpdate: '2024-02-25' },
  { id: 'TKT-003', subject: 'Feature request: Dark mode support', priority: 'Low', status: 'Closed', project: 'Mobile App Development', created: '2024-02-20', lastUpdate: '2024-02-22' },
  { id: 'TKT-004', subject: 'Dashboard loading slowly', priority: 'Medium', status: 'Open', project: 'Dashboard Analytics', created: '2024-02-23', lastUpdate: '2024-02-24' },
  { id: 'TKT-005', subject: 'Email notifications not working', priority: 'High', status: 'In Progress', project: 'CRM System', created: '2024-02-22', lastUpdate: '2024-02-25' },
  { id: 'TKT-006', subject: 'Unable to export reports', priority: 'Medium', status: 'Pending', project: 'Dashboard Analytics', created: '2024-02-21', lastUpdate: '2024-02-21' }
])

const filteredTickets = computed(() => {
  return tickets.value.filter(t => {
    const matchesSearch = !searchQuery.value || 
      t.subject.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      t.id.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesStatus = !statusFilter.value || t.status.toLowerCase() === statusFilter.value.toLowerCase()
    const matchesPriority = !priorityFilter.value || t.priority.toLowerCase() === priorityFilter.value.toLowerCase()
    return matchesSearch && matchesStatus && matchesPriority
  })
})

const getStatusClasses = (status: string) => {
  const statusMap: Record<string, string> = {
    open: 'bg-blue-100 text-blue-700',
    'in progress': 'bg-purple-100 text-purple-700',
    pending: 'bg-yellow-100 text-yellow-700',
    closed: 'bg-gray-100 text-gray-700'
  }
  return statusMap[status.toLowerCase()] || 'bg-gray-100 text-gray-700'
}

const getPriorityClasses = (priority: string) => {
  const priorityMap: Record<string, string> = {
    critical: 'bg-red-100 text-red-700',
    high: 'bg-orange-100 text-orange-700',
    medium: 'bg-yellow-100 text-yellow-700',
    low: 'bg-green-100 text-green-700'
  }
  return priorityMap[priority.toLowerCase()] || 'bg-gray-100 text-gray-700'
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

const openNewTicketModal = () => {
  newTicket.value = {
    subject: '',
    priority: 'Medium',
    project: '',
    description: ''
  }
  showNewTicketModal.value = true
}

const closeNewTicketModal = () => {
  showNewTicketModal.value = false
}

const submitNewTicket = () => {
  const ticketId = `TKT-${String(tickets.value.length + 1).padStart(3, '0')}`
  const today = new Date().toISOString().split('T')[0]
  
  tickets.value.unshift({
    id: ticketId,
    subject: newTicket.value.subject,
    priority: newTicket.value.priority,
    status: 'Open',
    project: newTicket.value.project,
    created: today,
    lastUpdate: today
  })
  
  closeNewTicketModal()
}

const viewTicket = (ticketId: string) => {
  router.push(`/dashboard/tickets/${ticketId}`)
}
</script>

<template>
  <div class="p-4 lg:p-6 space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Support Tickets</h1>
        <p class="text-gray-500 mt-1">View and manage your support requests</p>
      </div>
      <button
        @click="openNewTicketModal"
        class="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-sm"
      >
        <Plus class="w-5 h-5" />
        New Ticket
      </button>
    </div>

    <!-- Search and Filters -->
    <div class="flex flex-col sm:flex-row gap-4">
      <div class="relative flex-1 max-w-md">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search tickets..."
          class="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
        />
      </div>
      <select
        v-model="statusFilter"
        class="px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white text-gray-700"
      >
        <option value="">All Status</option>
        <option value="open">Open</option>
        <option value="in progress">In Progress</option>
        <option value="pending">Pending</option>
        <option value="closed">Closed</option>
      </select>
      <select
        v-model="priorityFilter"
        class="px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white text-gray-700"
      >
        <option value="">All Priority</option>
        <option value="critical">Critical</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
    </div>

    <!-- Tickets Table -->
    <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200">
        <h3 class="font-semibold text-gray-900">All Tickets</h3>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Ticket ID</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Subject</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Project</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Priority</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Created</th>
              <th class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr
              v-for="ticket in filteredTickets"
              :key="ticket.id"
              class="hover:bg-gray-50 transition-colors"
            >
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {{ ticket.id }}
              </td>
              <td class="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                {{ ticket.subject }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {{ ticket.project }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize',
                    getPriorityClasses(ticket.priority)
                  ]"
                >
                  {{ ticket.priority }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize',
                    getStatusClasses(ticket.status)
                  ]"
                >
                  {{ ticket.status }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                {{ formatDate(ticket.created) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <button
                  @click="viewTicket(ticket.id)"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Eye class="w-4 h-4" />
                  Details
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- New Ticket Modal -->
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
          v-if="showNewTicketModal"
          class="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <!-- Backdrop -->
          <div
            class="absolute inset-0 bg-black/50"
            @click="closeNewTicketModal"
          ></div>
          
          <!-- Modal Content -->
          <div class="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-hidden">
            <!-- Modal Header -->
            <div class="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <AlertCircle class="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-gray-900">Create New Ticket</h3>
                  <p class="text-sm text-gray-500">Submit a new support request</p>
                </div>
              </div>
              <button
                @click="closeNewTicketModal"
                class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X class="w-5 h-5" />
              </button>
            </div>
            
            <!-- Modal Body -->
            <div class="p-6 space-y-5 overflow-y-auto max-h-[calc(90vh-180px)]">
              <!-- Subject -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
                <input
                  v-model="newTicket.subject"
                  type="text"
                  placeholder="Brief description of the issue"
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              
              <!-- Project -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Related Project *</label>
                <select
                  v-model="newTicket.project"
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                >
                  <option value="">Select a project</option>
                  <option v-for="project in projects" :key="project.id" :value="project.name">
                    {{ project.name }}
                  </option>
                </select>
              </div>
              
              <!-- Priority -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Priority *</label>
                <div class="grid grid-cols-4 gap-2">
                  <button
                    v-for="priority in ['Low', 'Medium', 'High', 'Critical']"
                    :key="priority"
                    @click="newTicket.priority = priority"
                    :class="[
                      'px-3 py-2 text-sm font-medium rounded-lg border transition-all',
                      newTicket.priority === priority
                        ? priority === 'Critical' ? 'bg-red-100 border-red-300 text-red-700'
                          : priority === 'High' ? 'bg-orange-100 border-orange-300 text-orange-700'
                          : priority === 'Medium' ? 'bg-yellow-100 border-yellow-300 text-yellow-700'
                          : 'bg-green-100 border-green-300 text-green-700'
                        : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                    ]"
                  >
                    {{ priority }}
                  </button>
                </div>
              </div>
              
              <!-- Description -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                <textarea
                  v-model="newTicket.description"
                  rows="4"
                  placeholder="Provide detailed information about your issue..."
                  class="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                ></textarea>
              </div>
            </div>
            
            <!-- Modal Footer -->
            <div class="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-gray-50">
              <button
                @click="closeNewTicketModal"
                class="px-4 py-2.5 text-gray-700 font-medium hover:bg-gray-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                @click="submitNewTicket"
                :disabled="!newTicket.subject || !newTicket.project || !newTicket.description"
                class="px-4 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Ticket
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
