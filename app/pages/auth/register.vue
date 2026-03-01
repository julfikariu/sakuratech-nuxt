<script setup lang="ts">
import { ref, reactive } from "vue";
import Input from "~/components/client-dashboard/Input.vue";
import { useAuthStore } from "~/stores/auth";
import type { AuthResponse, ValidationErrors } from "~/types/auth";

definePageMeta({
    middleware: "guest",
});

const { $api } = useNuxtApp();
const authStore = useAuthStore();

const showPassword = ref(false);
const isLoading = ref(false);
const errorMessage = ref("");
const errors = reactive<ValidationErrors>({});

const form = reactive({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
});

const handleRegister = async () => {
    isLoading.value = true;
    errorMessage.value = "";
    // Clear old errors
    Object.keys(errors).forEach((key) => delete errors[key]);

    try {
        const data = await $api<AuthResponse>("/auth/register", {
            method: "POST",
            body: form,
        });

        authStore.setUser(data.user);

        // Redirect to dashboard
        navigateTo("/dashboard");
    } catch (error: any) {
        const data = error.data || error.response?._data;

        // Handle validation errors (422)
        if (error.statusCode === 422 || error.response?.status === 422) {
            if (data?.errors) {
                // Merge errors into the reactive object
                Object.assign(errors, data.errors);
            } else if (data?.message) {
                errorMessage.value = data.message;
            }
        } else {
            // Other errors (server/network)
            errorMessage.value = data?.message || "An error occurred during registration.";
        }
    } finally {
        isLoading.value = false;
    }
};
</script>

<template>
    <div class="w-full h-[91vh] grid place-items-center">
        <div class="bg-secondary-background dark:bg-gray-900 rounded-2xl shadow-2xl p-6 space-y-6 md:min-w-[450px]">
            <h3 class="text-2xl font-medium text-center">Register</h3>

            <!-- GENERAL ERROR ALERT -->
            <div v-if="errorMessage"
                class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl relative text-sm text-center">
                {{ errorMessage }}
            </div>

            <form @submit.prevent="handleRegister" class="space-y-4">
                <!-- NAME -->
                <Input v-model="form.name" name="name" placeholder="Enter your name" :error-message="errors.name?.[0]"
                    required>
                    <template #left>
                        <i class="fa-solid fa-user text-primary"></i>
                    </template>
                </Input>

                <!-- EMAIL -->
                <Input v-model="form.email" name="email" type="email" placeholder="Enter your email"
                    :error-message="errors.email?.[0]" required>
                    <template #left>
                        <i class="fa-solid fa-envelope text-primary"></i>
                    </template>
                </Input>

                <!-- PASSWORD -->
                <Input v-model="form.password" name="password" :type="showPassword ? 'text' : 'password'"
                    placeholder="Password" :error-message="errors.password?.[0]" required>
                    <template #left>
                        <i class="fa-solid fa-lock text-primary"></i>
                    </template>

                    <template #right>
                        <i :class="[
                            'fa-solid cursor-pointer',
                            showPassword ? 'fa-eye-slash text-primary' : 'fa-eye text-gray-400',
                        ]" role="button" tabindex="0" aria-label="Toggle password visibility" @click="showPassword = !showPassword" />
                    </template>
                </Input>

                <!-- PASSWORD CONFIRMATION -->
                <Input v-model="form.password_confirmation" name="password_confirmation"
                    :type="showPassword ? 'text' : 'password'" placeholder="Confirm Password"
                    :error-message="errors.password_confirmation?.[0]" required>
                    <template #left>
                        <i class="fa-solid fa-lock text-primary"></i>
                    </template>
                </Input>

                <!-- BUTTON -->
                <button type="submit" :disabled="isLoading"
                    class="btn-primary w-full rounded-xl py-2.5 flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed">
                    <i v-if="isLoading" class="fa-solid fa-circle-notch fa-spin"></i>
                    {{ isLoading ? "Creating account..." : "Register" }}
                </button>
            </form>

            <!-- LINKS -->
            <div class="flex flex-col md:flex-row justify-center items-center gap-4">
                <p class="text-base text-center">
                    Already have an account?
                    <NuxtLink to="/auth/login" class="text-primary font-medium">
                        Login!
                    </NuxtLink>
                </p>
            </div>
        </div>
    </div>
</template>