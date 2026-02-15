<script setup lang="ts">
import { watch, onMounted, onUnmounted } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue: boolean;
    closeOnOverlay?: boolean;
    showCloseButton?: boolean;
    title?: string;
  }>(),
  {
    showCloseButton: true,
    closeOnOverlay: true,
  }
);

const emit = defineEmits(["update:modelValue"]);

const close = () => emit("update:modelValue", false);

/* Lock body scroll */
watch(
  () => props.modelValue,
  (open) => {
    document.body.style.overflow = open ? "hidden" : "";
  }
);

onUnmounted(() => {
  document.body.style.overflow = "";
});

/* ESC key close */
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === "Escape") close();
};

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
});

onUnmounted(() => {
  window.removeEventListener("keydown", onKeydown);
});
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-[9999] flex items-center justify-center"
      >
        <!-- Overlay -->
        <div
          class="absolute inset-0 bg-black/60 backdrop-blur-sm"
          @click="close"
        />

        <!-- Modal -->
        <div
          class="relative z-10 w-full max-w-[95%] md:max-w-lg rounded-xl bg-secondary-background max-h-[90vh] overflow-y-auto p-6 shadow-xl"
        >
          <h4 v-if="title" class="text-lg font-medium pb-5">{{ title }}</h4>
          <slot />

          <!-- Close Button -->
          <button
            v-if="showCloseButton"
            class="absolute top-3 right-3 text-xl opacity-60 hover:opacity-100 btn"
            @click="close"
          >
            ✕
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
