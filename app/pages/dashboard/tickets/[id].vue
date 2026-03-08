<script setup lang="ts">
import { 
  ArrowLeft, 
  Send, 
  Paperclip, 
  Clock, 
  User, 
  Building2,
  AlertTriangle,
  CheckCircle2,
  X,
  MoreVertical,
  Download
} from 'lucide-vue-next'

definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

const route = useRoute()
const router = useRouter()
const ticketId = route.params.id as string

const replyMessage = ref('')
const showPriorityDropdown = ref(false)
const showStatusDropdown = ref(false)
const isSubmitting = ref(false)

// Mock ticket data
const ticket = ref({
  id: ticketId,
  subject: 'Login issue on mobile devices',
  description: 'Users are reporting that they cannot log in to the application when using mobile devices. The login button appears to be unresponsive on iOS Safari and Android Chrome browsers.',
  priority: 'High',
  status: 'Open',
  project: 'Website Redesign',
  created: '2024-02-25',
  lastUpdate: '2024-02-26',
  client: {
    name: 'John Smith',
    email: 'john.smith@acmecorp.com',
    company: 'Acme Corp'
  }
})

// Mock conversation messages
const messages = ref([
  {
    id: 1,
    sender: 'client',
    name: 'John Smith',
    avatar: null,
    message: 'Hi, I\'m experiencing a login issue on my mobile devices. When I try to tap the login button, nothing happens. This is affecting both my iPhone and Android tablet.',
    timestamp: '2024-02-25 09:30 AM',
    attachments: []
  },
  {
    id: 2,
    sender: 'support',
    name: 'Support Team',
    avatar: null,
    message: 'Hello John, thank you for reporting this issue. We\'re sorry to hear you\'re experiencing difficulties logging in on mobile devices. Could you please provide us with the following information:\n\n1. What browser are you using on each device?\n2. What is the OS version on your devices?\n3. Have you tried clearing your browser cache?',
    timestamp: '2024-02-25 10:15 AM',
    attachments: []
  },
  {
    id: 3,
    sender: 'client',
    name: 'John Smith',
    avatar: null,
    message: 'Sure! Here are the details:\n\n1. iPhone: Safari (latest), Android: Chrome (latest)\n2. iOS 17.2, Android 14\n3. Yes, I\'ve cleared the cache on both devices but the issue persists.',
    timestamp: '2024-02-25 11:00 AM',
    attachments: [
      { name: 'screenshot-ios.png', size: '245 KB' },
      { name: 'screenshot-android.png', size: '312 KB' }
    ]
  },
  {
    id: 4,
    sender: 'support',
    name: 'Support Team',
    avatar: null,
    message: 'Thank you for the detailed information. We\'ve identified the issue - it appears to be related to a recent JavaScript update that affects touch events on mobile browsers. Our development team is working on a fix and we expect to deploy it within the next 24 hours. We\'ll update you as soon as it\'s resolved.',
    timestamp: '2024-02-26 02:30 PM',
    attachments: []
  }
])

const priorities = ['Low', 'Medium', 'High', 'Critical']
const statuses = ['Open', 'In Progress', 'Pending', 'Closed']

const getPriorityClasses = (priority: string) => {
  const priorityMap: Record<string, string> = {
    critical: 'bg-red-100 text-red-700 border-red-200',
    high: 'bg-orange-100 text-orange-700 border-orange-200',
    medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    low: 'bg-green-100 text-green-700 border-green-200'
  }
  return priorityMap[priority.toLowerCase()] || 'bg-gray-100 text-gray-700 border-gray-200'
}

const getStatusClasses = (status: string) => {
  const statusMap: Record<string, string> = {
    open: 'bg-blue-100 text-blue-700 border-blue-200',
    'in progress': 'bg-purple-100 text-purple-700 border-purple-200',
    pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    closed: 'bg-gray-100 text-gray-700 border-gray-200'
  }
  return statusMap[status.toLowerCase()] || 'bg-gray-100 text-gray-700 border-gray-200'
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

const setPriority = (priority: string) => {
  ticket.value.priority = priority
  showPriorityDropdown.value = false
}

const setStatus = (status: string) => {
  ticket.value.status = status
  showStatusDropdown.value = false
}

const closeTicket = () => {
  ticket.value.status = 'Closed'
  messages.value.push({
    id: messages.value.length + 1,
    sender: 'system',
    name: 'System',
    avatar: null,
    message: 'Ticket has been closed.',
    timestamp: new Date().toLocaleString('en-US', { 
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }),
    attachments: []
  })
}

const sendReply = () => {
  if (!replyMessage.value.trim()) return
  
  isSubmitting.value = true
  
  messages.value.push({
    id: messages.value.length + 1,
    sender: 'support',
    name: 'Support Team',
    avatar: null,
    message: replyMessage.value,
    timestamp: new Date().toLocaleString('en-US', { 
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }),
    attachments: []
  })
  
  replyMessage.value = ''
  isSubmitting.value = false
}

const goBack = () => {
  router.push('/tickets')
}

// Close dropdowns when clicking outside
const closeDropdowns = () => {
  showPriorityDropdown.value = false
  showStatusDropdown.value = false
}
</script>

<template>
  <div class="min-h-screen bg-gray-50" @click="closeDropdowns">
    <!-- Header -->
    <div class="bg-white border-b border-gray-200 px-4 lg:px-6 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-4">
          <button
            @click="goBack"
            class="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft class="w-5 h-5" />
          </button>
          <div>
            <div class="flex items-center gap-3">
              <h1 class="text-lg font-semibold text-gray-900">{{ ticket.id }}</h1>
              <span
                :class="[
                  'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
                  getStatusClasses(ticket.status)
                ]"
              >
                {{ ticket.status }}
              </span>
              <span
                :class="[
                  'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
                  getPriorityClasses(ticket.priority)
                ]"
              >
                {{ ticket.priority }}
              </span>
            </div>
            <p class="text-sm text-gray-500 mt-0.5">{{ ticket.subject }}</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button
            v-if="ticket.status !== 'Closed'"
            @click="closeTicket"
            class="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <CheckCircle2 class="w-4 h-4" />
            Close Ticket
          </button>
        </div>
      </div>
    </div>

    <div class="flex flex-col lg:flex-row">
      <!-- Main Conversation Area -->
      <div class="flex-1 flex flex-col min-h-[calc(100vh-73px)]">
        <!-- Messages -->
        <div class="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
          <div
            v-for="message in messages"
            :key="message.id"
            :class="[
              'flex gap-4',
              message.sender === 'support' ? 'flex-row-reverse' : ''
            ]"
          >
            <!-- Avatar -->
            <div
              :class="[
                'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0',
                message.sender === 'client' ? 'bg-blue-100' : 
                message.sender === 'system' ? 'bg-gray-100' : 'bg-green-100'
              ]"
            >
              <User 
                :class="[
                  'w-5 h-5',
                  message.sender === 'client' ? 'text-blue-600' : 
                  message.sender === 'system' ? 'text-gray-600' : 'text-green-600'
                ]" 
              />
            </div>
            
            <!-- Message Content -->
            <div
              :class="[
                'flex-1 max-w-2xl',
                message.sender === 'support' ? 'text-right' : ''
              ]"
            >
              <div class="flex items-center gap-2 mb-1" :class="message.sender === 'support' ? 'justify-end' : ''">
                <span class="text-sm font-medium text-gray-900">{{ message.name }}</span>
                <span class="text-xs text-gray-500">{{ message.timestamp }}</span>
              </div>
              <div
                :class="[
                  'rounded-2xl px-4 py-3 inline-block text-left',
                  message.sender === 'client' ? 'bg-white border border-gray-200' :
                  message.sender === 'system' ? 'bg-gray-100 text-gray-600 italic' :
                  'bg-blue-600 text-white'
                ]"
              >
                <p class="text-sm whitespace-pre-wrap">{{ message.message }}</p>
                
                <!-- Attachments -->
                <div v-if="message.attachments.length > 0" class="mt-3 space-y-2">
                  <div
                    v-for="(attachment, index) in message.attachments"
                    :key="index"
                    :class="[
                      'flex items-center gap-2 px-3 py-2 rounded-lg text-sm',
                      message.sender === 'support' ? 'bg-blue-500' : 'bg-gray-50'
                    ]"
                  >
                    <Paperclip class="w-4 h-4" />
                    <span class="flex-1">{{ attachment.name }}</span>
                    <span class="text-xs opacity-75">{{ attachment.size }}</span>
                    <button class="p-1 hover:bg-black/10 rounded transition-colors">
                      <Download class="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Reply Box -->
        <div v-if="ticket.status !== 'Closed'" class="bg-white border-t border-gray-200 p-4 lg:p-6">
          <div class="bg-gray-50 rounded-2xl p-4">
            <textarea
              v-model="replyMessage"
              rows="3"
              placeholder="Type your reply..."
              class="w-full bg-transparent border-0 resize-none focus:ring-0 text-sm text-gray-900 placeholder:text-gray-400 outline-none"
            ></textarea>
            <div class="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
              <button class="inline-flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                <Paperclip class="w-4 h-4" />
                Attach File
              </button>
              <button
                @click="sendReply"
                :disabled="!replyMessage.trim() || isSubmitting"
                class="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send class="w-4 h-4" />
                Send Reply
              </button>
            </div>
          </div>
        </div>

        <!-- Closed Ticket Notice -->
        <div v-else class="bg-gray-100 border-t border-gray-200 p-4 lg:p-6">
          <div class="flex items-center justify-center gap-2 text-gray-500">
            <CheckCircle2 class="w-5 h-5" />
            <span>This ticket has been closed. No further replies can be added.</span>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="w-full lg:w-80 bg-white border-l border-gray-200 p-4 lg:p-6 space-y-6">
        <!-- Ticket Details -->
        <div>
          <h3 class="text-sm font-semibold text-gray-900 mb-4">Ticket Details</h3>
          <div class="space-y-4">
            <!-- Project -->
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-500">Project</span>
              <span class="text-sm font-medium text-gray-900">{{ ticket.project }}</span>
            </div>
            
            <!-- Created -->
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-500">Created</span>
              <span class="text-sm text-gray-900">{{ formatDate(ticket.created) }}</span>
            </div>
            
            <!-- Last Update -->
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-500">Last Update</span>
              <span class="text-sm text-gray-900">{{ formatDate(ticket.lastUpdate) }}</span>
            </div>
          </div>
        </div>

        <!-- Priority -->
        <div>
          <h3 class="text-sm font-semibold text-gray-900 mb-3">Priority</h3>
          <div class="relative" @click.stop>
            <button
              @click="showPriorityDropdown = !showPriorityDropdown"
              :class="[
                'w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors',
                getPriorityClasses(ticket.priority)
              ]"
            >
              {{ ticket.priority }}
              <MoreVertical class="w-4 h-4" />
            </button>
            <Transition
              enter-active-class="transition ease-out duration-100"
              enter-from-class="transform opacity-0 scale-95"
              enter-to-class="transform opacity-100 scale-100"
              leave-active-class="transition ease-in duration-75"
              leave-from-class="transform opacity-100 scale-100"
              leave-to-class="transform opacity-0 scale-95"
            >
              <div
                v-if="showPriorityDropdown"
                class="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-10"
              >
                <button
                  v-for="priority in priorities"
                  :key="priority"
                  @click="setPriority(priority)"
                  :class="[
                    'w-full px-4 py-2.5 text-sm text-left hover:bg-gray-50 transition-colors',
                    ticket.priority === priority ? 'bg-gray-50 font-medium' : ''
                  ]"
                >
                  {{ priority }}
                </button>
              </div>
            </Transition>
          </div>
        </div>

        <!-- Status -->
        <div>
          <h3 class="text-sm font-semibold text-gray-900 mb-3">Status</h3>
          <div class="relative" @click.stop>
            <button
              @click="showStatusDropdown = !showStatusDropdown"
              :class="[
                'w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors',
                getStatusClasses(ticket.status)
              ]"
            >
              {{ ticket.status }}
              <MoreVertical class="w-4 h-4" />
            </button>
            <Transition
              enter-active-class="transition ease-out duration-100"
              enter-from-class="transform opacity-0 scale-95"
              enter-to-class="transform opacity-100 scale-100"
              leave-active-class="transition ease-in duration-75"
              leave-from-class="transform opacity-100 scale-100"
              leave-to-class="transform opacity-0 scale-95"
            >
              <div
                v-if="showStatusDropdown"
                class="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-10"
              >
                <button
                  v-for="status in statuses"
                  :key="status"
                  @click="setStatus(status)"
                  :class="[
                    'w-full px-4 py-2.5 text-sm text-left hover:bg-gray-50 transition-colors',
                    ticket.status === status ? 'bg-gray-50 font-medium' : ''
                  ]"
                >
                  {{ status }}
                </button>
              </div>
            </Transition>
          </div>
        </div>

        <!-- Client Info -->
        <div>
          <h3 class="text-sm font-semibold text-gray-900 mb-4">Client Information</h3>
          <div class="bg-gray-50 rounded-xl p-4 space-y-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <User class="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p class="text-sm font-medium text-gray-900">{{ ticket.client.name }}</p>
                <p class="text-xs text-gray-500">{{ ticket.client.email }}</p>
              </div>
            </div>
            <div class="flex items-center gap-2 text-sm text-gray-600">
              <Building2 class="w-4 h-4" />
              {{ ticket.client.company }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
