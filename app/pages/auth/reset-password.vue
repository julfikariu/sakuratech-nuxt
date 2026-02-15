<script setup lang="ts">
import Input from "~/components/client-dashboard/Input.vue";
</script>

<template>
  <div class="w-full h-[91vh] grid place-items-center">
    <div
      class="bg-secondary-background dark:bg-gray-900 rounded-2xl shadow-2xl p-6 space-y-6 md:min-w-[450px]"
    >
      <h3 class="text-2xl font-medium text-center">Reset Password</h3>
      <Input name="password" placeholder="Password">
        <template #left>
          <i class="fa-solid fa-lock text-primary"></i> </template
      ></Input>

      <button class="btn-primary w-full rounded-xl py-2.5">
        Reset Password
      </button>

      <p class="text-base text-center">
        Don’t have an account?
        <NuxtLink to="/auth/register" class="text-primary">Register!</NuxtLink>
      </p>
    </div>
  </div>
</template>
