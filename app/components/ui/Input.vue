<script setup lang="ts">
interface Props {
    type?: string;
    placeholder?: string;
    required?: boolean;
}

// defineModel handles both the prop and the emit automatically
const model = defineModel<string>({ default: "" });

withDefaults(defineProps<Props>(), {
    type: "text",
    placeholder: "",
    required: false,
});
</script>

<template>
  <input
    v-model="model"
    :type="type"
    :required="required"
    :placeholder="placeholder"
    v-bind="$attrs"
    class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300"
  />
</template>
