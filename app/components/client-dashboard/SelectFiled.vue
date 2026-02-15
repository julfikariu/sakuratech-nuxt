<script setup>
import { ref, watch, onBeforeUnmount } from "vue";
import Input from "./Input.vue";

const props = defineProps({
  options: {
    type: Array,
    required: true,
  },
  label: String,
  className: String,
  errorMessage: String,
  name: {
    type: String,
    default: "custom-select",
  },
});

const hiddenOption = props.options.find((o) => o.value === "hidden");
const defaultOption = hiddenOption ||
  props.options[0] || { value: "", label: "" };

const selectedValue = ref(defaultOption);
const isOpen = ref(false);
const wrapperRef = ref(null);

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

const handleSelectChange = (option) => {
  selectedValue.value = option;
  isOpen.value = false;
};

const handleClickOutside = (e) => {
  if (wrapperRef.value && !wrapperRef.value.contains(e.target)) {
    isOpen.value = false;
  }
};

watch(isOpen, (val) => {
  if (val) {
    // delay adding listener to prevent immediate closing from the same click
    setTimeout(() => {
      document.addEventListener("click", handleClickOutside);
    }, 0);
  } else {
    document.removeEventListener("click", handleClickOutside);
  }
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>

<template>
  <div ref="wrapperRef" class="relative w-full">
    <div class="cursor-pointer">
      <div ref="wrapperRef" class="relative w-full">
        <div class="cursor-pointer" @click.stop="toggleDropdown">
          <Input
            :name="name"
            :label="label"
            :errorMessage="errorMessage"
            :value="selectedValue.label"
            :placeholder="hiddenOption?.label"
            readonly
            className="cursor-pointer"
          >
            <template #right>
              <svg
                @click.stop="isOpen = isOpen"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-chevron-down"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </template>
          </Input>
        </div>

        <ul
          v-if="isOpen"
          class="absolute z-30 mt-2 p-2 min-w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-500 shadow-lg rounded-xl max-h-[30vh] overflow-auto"
        >
          <li
            v-for="(option, i) in options.filter((o) => o.value !== 'hidden')"
            :key="i"
            @click="handleSelectChange(option)"
            class="px-3 py-2 text-sm font-medium rounded-lg cursor-pointer hover:bg-primary hover:text-white"
            :class="
              option.value === selectedValue.value && 'bg-primary text-white'
            "
          >
            {{ option.label }}
          </li>
        </ul>
      </div>
    </div>

    <ul
      v-if="isOpen"
      class="absolute z-30 mt-2 p-2 min-w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-500 shadow-lg rounded-xl max-h-[30vh] overflow-auto"
    >
      <li
        v-for="(option, i) in options.filter((o) => o.value !== 'hidden')"
        :key="i"
        @click="handleSelectChange(option)"
        class="px-3 py-2 text-sm font-medium rounded-lg cursor-pointer hover:bg-primary hover:text-white"
        :class="option.value === selectedValue.value && 'bg-primary text-white'"
      >
        {{ option.label }}
      </li>
    </ul>
  </div>
</template>
