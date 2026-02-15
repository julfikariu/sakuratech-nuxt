<script setup lang="ts">
import { ref } from "vue";
import Input from "~/components/client-dashboard/Input.vue";

const showPassword = ref(false);
</script>

<template>
  <div class="w-full h-[91vh] grid place-items-center">
    <div
      class="bg-secondary-background dark:bg-gray-900 rounded-2xl shadow-2xl p-6 space-y-6 md:min-w-[450px]"
    >
      <h3 class="text-2xl font-medium text-center">Register</h3>

      <!-- EMAIL / USERNAME -->
      <Input name="Name" placeholder="Enter your name">
        <template #left>
          <i class="fa-solid fa-user text-primary"></i>
        </template>
      </Input>
      <!-- EMAIL / USERNAME -->
      <Input name="email" placeholder="Email or username">
        <template #left>
          <i class="fa-solid fa-envelope text-primary"></i>
        </template>
      </Input>

      <!-- PASSWORD -->
      <Input
        name="password"
        :type="showPassword ? 'text' : 'password'"
        placeholder="Password"
      >
        <template #left>
          <i class="fa-solid fa-lock text-primary"></i>
        </template>

        <template #right>
          <i
            :class="[
              'fa-solid cursor-pointer',
              showPassword
                ? 'fa-eye-slash text-primary'
                : 'fa-eye text-gray-400',
            ]"
            role="button"
            tabindex="0"
            aria-label="Toggle password visibility"
            @click="showPassword = !showPassword"
          />
        </template>
      </Input>

      <!-- BUTTON -->
      <button class="btn-primary w-full rounded-xl py-2.5">Login</button>

      <!-- LINKS -->
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <NuxtLink to="/auth/reset-password" class="text-primary">
          Forgot Password?
        </NuxtLink>

        <p class="text-base">
          Don’t have an account?
          <NuxtLink to="/auth/register" class="text-primary">
            Register!
          </NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>
