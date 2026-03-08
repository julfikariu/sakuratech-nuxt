<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  title: string
  value: string | number
  icon: Component
  trend?: {
    value: number
    isPositive: boolean
  }
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple'
}>()

const colorClasses = {
  blue: 'bg-blue-100 text-blue-600',
  green: 'bg-green-100 text-green-600',
  yellow: 'bg-yellow-100 text-yellow-600',
  red: 'bg-red-100 text-red-600',
  purple: 'bg-purple-100 text-purple-600'
}
</script>

<template>
  <div class="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
    <div class="flex items-start justify-between">
      <div>
        <p class="text-sm font-medium text-gray-500">{{ title }}</p>
        <p class="mt-2 text-3xl font-bold text-gray-900">{{ value }}</p>
        <div v-if="trend" class="mt-2 flex items-center gap-1">
          <span
            :class="[
              'text-sm font-medium',
              trend.isPositive ? 'text-green-600' : 'text-red-600'
            ]"
          >
            {{ trend.isPositive ? '+' : '' }}{{ trend.value }}%
          </span>
          <span class="text-sm text-gray-500">from last month</span>
        </div>
      </div>
      <div :class="['p-3 rounded-xl', colorClasses[color || 'blue']]">
        <component :is="icon" class="w-6 h-6" />
      </div>
    </div>
  </div>
</template>
