<script setup lang="ts">
definePageMeta({
  layout: "dashboard",
});
import FileInput from "~/components/client-dashboard/FileInput.vue";
import Input from "~/components/client-dashboard/Input.vue";
const activeTab = ref<"personal" | "password">("personal");
const showOldPassword = ref(false);
const showNewPassword = ref(false);
</script>

<template>
  <section class="space-y-7">
    <div
      className="rounded-lg md:rounded-[20px] grid place-items-center bg-[linear-gradient(111deg,_rgba(135,50,227,0.5)_41.17%,_rgba(255,21,185,0.5)_100.77%)] backdrop-blur-[100px] h-[110px] md:h-[200px]"
    >
      <div className="grid place-items-center ">
        <NuxtImg
          src="/images/user-3d.png"
          class="size-[50px] md:size-[80px] rounded-full"
        />
      </div>
    </div>

    <div class="flex flex-col md:flex-row items-start gap-7">
      <div
        className="w-full md:w-[300px] overflow-x-auto md:overflow-hidden rounded-lg md:rounded-[20px]  flex flex-row md:flex-col bg-secondary-background divide-x-2 md:divide-x-0 md:divide-y-2 divide-primary"
      >
        <span
          @click="activeTab = 'personal'"
          class="p-3 md:p-4 px-5 md:px-3 cursor-pointer text-center md:text-left transition-all duration-200 w-full text-sm hover:text-text-lg md:hover:text-text-xl md:text-base text-text whitespace-nowrap font-extrabold"
          :class="
            activeTab === 'personal' &&
            'bg-primary text-white hover:text-scale-105 '
          "
        >
          Personal Info
        </span>
        <span
          @click="activeTab = 'password'"
          class="p-3 md:p-4 px-5 md:px-3 cursor-pointer text-center md:text-left hover:text-scale-105 transition-all duration-200 w-full text-sm md:text-base text-text whitespace-nowrap font-extrabold"
          :class="activeTab === 'password' && 'bg-primary text-white  '"
        >
          Password
        </span>
      </div>
      <div
        v-if="activeTab === 'personal'"
        class="w-full space-y-6 flex-1 bg-secondary-background p-4 md:p-7 rounded-lg md:rounded-[20px]"
      >
        <div class="grid md:grid-cols-2 gap-6">
          <Input name="name" label="Name" placeholder="Enter Name" />
          <Input name="email" label="Email" placeholder="Enter Email" />
        </div>
        <FileInput
          label="Image Upload"
          name="file"
          placeholder="Profile image upload"
        />

        <div class="flex justify-end">
          <button class="btn-primary">Save Info</button>
        </div>
      </div>
      <div
        v-if="activeTab === 'password'"
        class="w-full space-y-6 flex-1 bg-secondary-background p-4 md:p-7 rounded-lg md:rounded-[20px]"
      >
        <div class="grid md:grid-cols-2 gap-6">
          <Input
            label="Old Password"
            name="old_password"
            :type="showOldPassword ? 'text' : 'password'"
            placeholder="******"
          >
            <template #left>
              <i class="fa-solid fa-lock text-primary"></i>
            </template>

            <template #right>
              <i
                :class="[
                  'fa-solid cursor-pointer',
                  showOldPassword
                    ? 'fa-eye-slash text-primary'
                    : 'fa-eye text-gray-400',
                ]"
                role="button"
                tabindex="0"
                aria-label="Toggle password visibility"
                @click="showOldPassword = !showOldPassword"
              />
            </template>
          </Input>
          <Input
            label="New Password"
            name="new_password"
            :type="showNewPassword ? 'text' : 'password'"
            placeholder="******"
          >
            <template #left>
              <i class="fa-solid fa-lock text-primary"></i>
            </template>

            <template #right>
              <i
                :class="[
                  'fa-solid cursor-pointer',
                  showNewPassword
                    ? 'fa-eye-slash text-primary'
                    : 'fa-eye text-gray-400',
                ]"
                role="button"
                tabindex="0"
                aria-label="Toggle password visibility"
                @click="showNewPassword = !showNewPassword"
              />
            </template>
          </Input>
        </div>

        <div class="flex justify-end">
          <button class="btn-primary">Change Password</button>
        </div>
      </div>
    </div>
  </section>
</template>
