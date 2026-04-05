<script setup lang="ts">
import { Download, Search } from 'lucide-vue-next'
import DataTable from '~/components/dashboard/DataTable.vue'

definePageMeta({
  layout: "dashboard",
  middleware: "auth",
});

useHead({
  title: 'Invoices',
});

const searchQuery = ref('')

const columns = [
  { key: 'id', label: 'Invoice ID' },
  { key: 'project', label: 'Project' },
  { key: 'amount', label: 'Amount', type: 'currency' as const },
  { key: 'status', label: 'Status', type: 'status' as const },
  { key: 'issueDate', label: 'Issue Date', type: 'date' as const },
  { key: 'dueDate', label: 'Due Date', type: 'date' as const }
]

const invoices = [
  { id: 'INV-001', project: 'Website Redesign', amount: 5000, status: 'Paid', issueDate: '2024-02-01', dueDate: '2024-02-28' },
  { id: 'INV-002', project: 'Mobile App Development', amount: 12000, status: 'Unpaid', issueDate: '2024-02-15', dueDate: '2024-03-15' },
  { id: 'INV-003', project: 'API Integration', amount: 3500, status: 'Overdue', issueDate: '2024-01-20', dueDate: '2024-02-20' },
  { id: 'INV-004', project: 'E-commerce Platform', amount: 8500, status: 'Paid', issueDate: '2024-01-10', dueDate: '2024-02-10' },
  { id: 'INV-005', project: 'CRM System', amount: 6000, status: 'Unpaid', issueDate: '2024-02-20', dueDate: '2024-03-20' },
  { id: 'INV-006', project: 'Dashboard Analytics', amount: 4200, status: 'Paid', issueDate: '2024-02-05', dueDate: '2024-03-05' }
]

const filteredInvoices = computed(() => {
  if (!searchQuery.value) return invoices
  return invoices.filter(i =>
    i.project.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    i.id.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const totalUnpaid = computed(() =>
  invoices.filter(i => i.status === 'Unpaid' || i.status === 'Overdue')
    .reduce((sum, i) => sum + i.amount, 0)
)

const totalPaid = computed(() =>
  invoices.filter(i => i.status === 'Paid')
    .reduce((sum, i) => sum + i.amount, 0)
)
</script>

<template>
  <div class="p-4 lg:p-6 space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Invoices</h1>
        <p class="text-gray-500 mt-1">View and manage your invoices</p>
      </div>
      <button class="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium shadow-sm">
        <Download class="w-5 h-5" />
        Export All
      </button>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="bg-white rounded-xl border border-gray-200 p-5">
        <p class="text-sm text-gray-500 font-medium">Total Invoiced</p>
        <p class="text-2xl font-bold text-gray-900 mt-1">
          ${{ (totalPaid + totalUnpaid).toLocaleString() }}
        </p>
      </div>
      <div class="bg-white rounded-xl border border-gray-200 p-5">
        <p class="text-sm text-gray-500 font-medium">Total Paid</p>
        <p class="text-2xl font-bold text-green-600 mt-1">
          ${{ totalPaid.toLocaleString() }}
        </p>
      </div>
      <div class="bg-white rounded-xl border border-gray-200 p-5">
        <p class="text-sm text-gray-500 font-medium">Outstanding</p>
        <p class="text-2xl font-bold text-red-600 mt-1">
          ${{ totalUnpaid.toLocaleString() }}
        </p>
      </div>
    </div>

    <!-- Search and Filters -->
    <div class="flex flex-col sm:flex-row gap-4">
      <div class="relative flex-1 max-w-md">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search invoices..."
          class="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
        />
      </div>
      <select class="px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white text-gray-700">
        <option value="">All Status</option>
        <option value="paid">Paid</option>
        <option value="unpaid">Unpaid</option>
        <option value="overdue">Overdue</option>
      </select>
    </div>

    <!-- Invoices Table -->
    <DataTable
      title="All Invoices"
      :columns="columns"
      :data="filteredInvoices"
    />
  </div>
</template>
