<script setup lang="ts">
import {
  FolderKanban,
  Ticket,
  FileText,
  BarChart3
} from 'lucide-vue-next'
import StatCard from '~/components/dashboard/StatCard.vue'
// import ChartCard from '~/components/dashboard/ChartCard.vue'
import DataTable from '~/components/dashboard/DataTable.vue'


definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

useHead({
  title: "Dashboard",
  meta: [
    {
      name: "description",
      content: "Overview of your projects, tickets, and invoices.",
    },
  ],
});

const stats = [
  {
    title: 'Active Projects',
    value: 12,
    icon: FolderKanban,
    color: 'blue' as const,
    trend: { value: 8, isPositive: true }
  },
  {
    title: 'Pending Tickets',
    value: 5,
    icon: Ticket,
    color: 'yellow' as const,
    trend: { value: 12, isPositive: false }
  },
  {
    title: 'Unpaid Invoices',
    value: 3,
    icon: FileText,
    color: 'red' as const,
    trend: { value: 5, isPositive: false }
  },
  {
    title: 'Total Projects',
    value: 48,
    icon: BarChart3,
    color: 'green' as const,
    trend: { value: 15, isPositive: true }
  }
]

const projectColumns = [
  { key: 'name', label: 'Project Name' },
  { key: 'status', label: 'Status', type: 'status' as const },
  { key: 'deadline', label: 'Deadline', type: 'date' as const },
  { key: 'progress', label: 'Progress' }
]

const projectData = [
  { name: 'Website Redesign', status: 'Active', deadline: '2024-03-15', progress: '75%' },
  { name: 'Mobile App Development', status: 'In Progress', deadline: '2024-04-20', progress: '45%' },
  { name: 'E-commerce Platform', status: 'Pending', deadline: '2024-05-01', progress: '20%' },
  { name: 'API Integration', status: 'Completed', deadline: '2024-02-28', progress: '100%' }
]

const ticketColumns = [
  { key: 'id', label: 'Ticket ID' },
  { key: 'subject', label: 'Subject' },
  { key: 'status', label: 'Status', type: 'status' as const },
  { key: 'created', label: 'Created', type: 'date' as const }
]

const ticketData = [
  { id: '#TKT-001', subject: 'Login issue on mobile', status: 'Open', created: '2024-02-25' },
  { id: '#TKT-002', subject: 'Payment gateway error', status: 'In Progress', created: '2024-02-24' },
  { id: '#TKT-003', subject: 'Feature request: Dark mode', status: 'Closed', created: '2024-02-20' }
]

const invoiceColumns = [
  { key: 'id', label: 'Invoice ID' },
  { key: 'project', label: 'Project' },
  { key: 'amount', label: 'Amount', type: 'currency' as const },
  { key: 'status', label: 'Status', type: 'status' as const },
  { key: 'dueDate', label: 'Due Date', type: 'date' as const }
]

const invoiceData = [
  { id: 'INV-001', project: 'Website Redesign', amount: 5000, status: 'Paid', dueDate: '2024-02-28' },
  { id: 'INV-002', project: 'Mobile App', amount: 12000, status: 'Unpaid', dueDate: '2024-03-15' },
  { id: 'INV-003', project: 'API Integration', amount: 3500, status: 'Overdue', dueDate: '2024-02-20' }
]

const projectChartData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      label: 'Projects',
      data: [4, 6, 8, 7, 10, 12],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
      tension: 0.4
    }
  ]
}

const statusChartData = {
  labels: ['Active', 'Completed', 'Pending', 'On Hold'],
  datasets: [
    {
      data: [12, 25, 8, 3],
      backgroundColor: ['#3b82f6', '#22c55e', '#eab308', '#ef4444'],
      borderWidth: 0
    }
  ]
}
</script>

<template>
  <div class="p-4 lg:p-6 space-y-6">
    <!-- Stats Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      <StatCard
        v-for="stat in stats"
        :key="stat.title"
        :title="stat.title"
        :value="stat.value"
        :icon="stat.icon"
        :color="stat.color"
        :trend="stat.trend"
      />
    </div>

    <!-- Charts Section -->
  <!--   <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ChartCard
        title="Project Activity"
        type="line"
        :chart-data="projectChartData"
      />
      <ChartCard
        title="Project Status Distribution"
        type="doughnut"
        :chart-data="statusChartData"
      />
    </div> -->

    <!-- Recent Projects -->
    <DataTable
      title="Recent Projects"
      :columns="projectColumns"
      :data="projectData"
      view-all-link="/projects"
    />

    <!-- Two Column Grid for Tickets and Invoices -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <DataTable
        title="Recent Support Tickets"
        :columns="ticketColumns"
        :data="ticketData"
        view-all-link="/tickets"
      />
      <DataTable
        title="Recent Invoices"
        :columns="invoiceColumns"
        :data="invoiceData"
        view-all-link="/invoices"
      />
    </div>
  </div>
</template>
