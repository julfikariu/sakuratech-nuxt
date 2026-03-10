<script setup lang="ts">
interface Option {
    label: string
    value: string | number
}

interface Props {
    options: Option[]
    placeholder?: string
    disabled?: boolean
    loading?: boolean
}

const model = defineModel<string | number>({ default: '' })

withDefaults(defineProps<Props>(), {
    placeholder: 'Select',
    disabled: false,
    loading: false
})
</script>

<template>
  <div class="relative w-full">
    <select
      v-model="model"
      :disabled="disabled || loading"
      class="w-full appearance-none px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300 cursor-pointer disabled:bg-gray-50 disabled:cursor-not-allowed"
    >
      <option value="" disabled selected>
        {{ loading ? 'Loading...' : placeholder }}
      </option>
      
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>

    <div class="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
      <div v-if="loading" class="h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </div>
</template>