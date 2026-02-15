<script setup lang="ts">
import { ref, onBeforeUnmount } from "vue";

interface Props {
  name: string;
  label?: string;
  required?: boolean;
  errorMessage?: string;
  error?: Record<string, string>;
  accept?: string;
  className?: string;
  placeholder?: string;
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
  placeholder: "Choose file",
  accept: "image/*",
});

const fileName = ref("");
const fileInput = ref<HTMLInputElement | null>(null);
const imagePreview = ref<string | null>(null);

const openFilePicker = () => {
  fileInput.value?.click();
};

const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  const file = target.files?.[0];

  if (file) {
    fileName.value = file.name;

    // Cleanup old preview
    if (imagePreview.value) {
      URL.revokeObjectURL(imagePreview.value);
    }

    // Only image preview
    if (file.type.startsWith("image/")) {
      imagePreview.value = URL.createObjectURL(file);
    } else {
      imagePreview.value = null;
    }
  } else {
    fileName.value = "";
    imagePreview.value = null;
  }
};

// Cleanup on component destroy
onBeforeUnmount(() => {
  if (imagePreview.value) {
    URL.revokeObjectURL(imagePreview.value);
  }
});
</script>

<template>
  <div class="flex flex-col gap-2">
    <!-- Top label -->
    <label v-if="label" class="text-stock dark:text-gray-300 font-medium">
      {{ label }}
    </label>

    <!-- CLICKABLE WRAPPER -->
    <div
      @click="openFilePicker"
      :class="[
        'px-3 md:px-5 input-shadow border rounded-xl flex items-center w-full cursor-pointer',
        errorMessage
          ? 'border-red-600'
          : 'border-stock/10 dark:border-c-gray/10',
        className,
      ]"
    >
      <!-- LEFT SLOT -->
      <div
        v-if="$slots.left"
        class="pr-3 mr-3 md:pr-5 md:mr-6 border-r border-c-gray"
      >
        <slot name="left" />
      </div>

      <!-- Fake input -->
      <input
        type="text"
        :value="fileName"
        readonly
        :placeholder="placeholder"
        class="border-0 w-full truncate py-[11px] bg-transparent pointer-events-none text-text dark:text-white placeholder:text-ash focus:outline-none"
      />

      <!-- REAL FILE INPUT -->
      <input
        ref="fileInput"
        type="file"
        :name="name"
        :required="required"
        :accept="accept"
        hidden
        @change="handleFileChange"
      />
    </div>

    <!-- Image Preview -->
    <div v-if="imagePreview" class="mt-3">
      <img
        :src="imagePreview"
        alt="Preview"
        class="max-h-40 rounded-lg border border-stock/10 object-contain"
      />
    </div>

    <!-- Error -->
    <p v-if="errorMessage || error?.[name]" class="text-red-600 text-sm">
      {{ errorMessage || error?.[name] }}
    </p>
  </div>
</template>
