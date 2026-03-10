<script setup lang="ts">
interface Props {
    placeholder?: string
    rows?: number | string
    required?: boolean
    disabled?: boolean
}

const model = defineModel<string>({ default: '' })

withDefaults(defineProps<Props>(), {
    placeholder: 'Enter text...',
    rows: 4,
    required: false,
    disabled: false
})
</script>

<template>
    <textarea
        v-model="model"
        :rows="rows"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        v-bind="$attrs"
        class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary outline-none transition-all resize-none disabled:bg-gray-50 disabled:text-gray-500"
    ></textarea>
</template>