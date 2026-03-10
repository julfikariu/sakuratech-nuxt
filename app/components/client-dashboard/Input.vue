<script setup lang="ts">
interface Props {
    type?: string;
    placeholder?: string;
    name: string;
    errorMessage?: string;

    className?: string;
    required?: boolean;
    label?: string;
}

const props = withDefaults(defineProps<Props>(), {
    type: "text",
    placeholder: "",
    required: false,
});

const modelValue = defineModel<string | number>();
</script>

<template>
    <div class="flex flex-col gap-2">
        <label for="" v-if="label" class="text-stock dark:text-gray-300 font-medium">{{ label }}</label>
        <label :for="name" :class="[
            'px-3 md:px-5 input-shadow border rounded-xl flex items-center w-full focus:border-spacing-1.5 focus-within:border-primary',

            errorMessage
                ? 'border-red-600'
                : 'border-stock/10 dark:border-c-gray/10',
            className,
        ]">
            <!-- LEFT ICON SLOT -->
            <div v-if="$slots.left" class="pr-3 mr-3 md:pr-5 md:mr-6 border-r border-c-gray">
                <slot name="left" />
            </div>

            <input :id="name" v-model="modelValue" :type="type" :name="name" :placeholder="placeholder"
                :required="required" @wheel="($event.target as HTMLInputElement).blur()" :class="[
                    ['date', 'file'].includes(type) && 'py-[10px]',
                    'border-0 focus:ring-0 w-full truncate h-full py-3 placeholder:text-ash focus:outline-0',
                ]" v-bind="$attrs" />

            <!-- RIGHT ICON SLOT -->
            <div v-if="$slots.right" class="pl-3 ml-3 md:pl-5 md:ml-6">
                <slot name="right" />
            </div>
        </label>

        <p v-if="errorMessage" class="text-red-600">
            {{ errorMessage }}
        </p>
    </div>
</template>
