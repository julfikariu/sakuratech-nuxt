<script setup lang="ts">
interface Column {
  key: string
  label: string
  type?: 'text' | 'status' | 'date' | 'currency'
}

const props = defineProps<{
  title: string
  columns: Column[]
  data: Record<string, any>[]
  viewAllLink?: string
  rowLink?: (row: Record<string, any>) => string
}>()

const router = useRouter()

const handleRowClick = (row: Record<string, any>) => {
  if (props.rowLink) {
    router.push(props.rowLink(row))
  }
}

const getStatusClasses = (status: string) => {
  const statusMap: Record<string, string> = {
    active: 'bg-green-100 text-green-700',
    completed: 'bg-blue-100 text-blue-700',
    pending: 'bg-yellow-100 text-yellow-700',
    open: 'bg-blue-100 text-blue-700',
    'in progress': 'bg-purple-100 text-purple-700',
    closed: 'bg-gray-100 text-gray-700',
    paid: 'bg-green-100 text-green-700',
    unpaid: 'bg-red-100 text-red-700',
    overdue: 'bg-red-100 text-red-700'
  }
  return statusMap[status.toLowerCase()] || 'bg-gray-100 text-gray-700'
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(value)
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}
</script>

<template>
  <div class="bg-white rounded-xl border border-gray-200 overflow-hidden">
    <div class="flex items-center justify-between px-6 py-4 border-b border-gray-200">
      <h3 class="font-semibold text-gray-900">{{ title }}</h3>
      <NuxtLink
        v-if="viewAllLink"
        :to="viewAllLink"
        class="text-sm text-blue-600 hover:text-blue-700 font-medium"
      >
        View All
      </NuxtLink>
    </div>
    <div class="overflow-x-auto">
      <table class="w-full">
        <thead class="bg-gray-50">
          <tr>
            <th
              v-for="column in columns"
              :key="column.key"
              class="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
            >
              {{ column.label }}
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr
            v-for="(row, index) in data"
            :key="index"
            :class="[
              'hover:bg-gray-50 transition-colors',
              rowLink ? 'cursor-pointer' : ''
            ]"
            @click="handleRowClick(row)"
          >
            <td
              v-for="column in columns"
              :key="column.key"
              class="px-6 py-4 whitespace-nowrap text-sm"
            >
              <template v-if="column.type === 'status'">
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize',
                    getStatusClasses(row[column.key])
                  ]"
                >
                  {{ row[column.key] }}
                </span>
              </template>
              <template v-else-if="column.type === 'currency'">
                <span class="font-medium text-gray-900">
                  {{ formatCurrency(row[column.key]) }}
                </span>
              </template>
              <template v-else-if="column.type === 'date'">
                <span class="text-gray-600">
                  {{ formatDate(row[column.key]) }}
                </span>
              </template>
              <template v-else>
                <span class="text-gray-900">{{ row[column.key] }}</span>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
