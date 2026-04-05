<template>
    <section class="container py-15">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10 relative">
            <div class="absolute right-0 bg-fuchsia-400 size-[180px] rounded-full -z-1 filter blur-[200px]"></div>
            <!-- Contact Info -->
            <div class="space-y-6" data-aos="fade-right">
                <SectionHeading title="Contact Us"
                    description="We’d love to hear from you. Let’s build something amazing together."
                    textAlign="text-left" />
                <div class="flex items-start space-x-4 mt-8">
                    <div class="w-12 h-12 flex items-center justify-center bg-primary/20 text-primary rounded-lg">
                        <i class="fas fa-map-marker-alt text-xl"></i>
                    </div>
                    <div>
                        <h3 class="text-lg font-semibold">Our Office</h3>
                        <p class="">123 Sakura Street, Dhaka, Bangladesh</p>
                    </div>
                </div>

                <div class="flex items-start space-x-4">
                    <div class="w-12 h-12 flex items-center justify-center bg-primary/20 text-primary rounded-lg">
                        <i class="fas fa-phone-alt text-xl"></i>
                    </div>
                    <div>
                        <h3 class="text-lg font-semibold">Call Us</h3>
                        <p class="">+880 1234 567 890</p>
                    </div>
                </div>

                <div class="flex items-start space-x-4">
                    <div class="w-12 h-12 flex items-center justify-center bg-primary/20 text-primary rounded-lg">
                        <i class="fas fa-envelope text-xl"></i>
                    </div>
                    <div>
                        <h3 class="text-lg font-semibold">Email Us</h3>
                        <p class="">info@sakurait.com</p>
                    </div>
                </div>

                <!-- <div class="flex gap-4 mt-6">
          <a href="#" class=""><i class="fab fa-facebook-f"></i></a>
          <a href="#" class=""><i class="fab fa-twitter"></i></a>
          <a href="#" class=""><i class="fab fa-linkedin-in"></i></a>
          <a href="#" class=""><i class="fab fa-github"></i></a>
        </div> -->
            </div>

            <!-- Contact Form -->
            <form @submit.prevent="submitForm"
                class="bg-black/5 dark:bg-gray-800 backdrop-blur-sm rounded-lg p-3 md:p-6 lg:p-8 space-y-6 relative z-10"
                data-aos="fade-left">
                <!-- Success Message -->
                <ClientOnly>
                    <Transition name="fade">
                        <div v-if="successMessage" class="bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 px-4 py-3 rounded-md flex items-center justify-between">
                            <span class="flex items-center gap-2">
                                <i class="fas fa-check-circle"></i>
                                {{ successMessage }}
                            </span>
                            <button type="button" @click="successMessage = ''" class="text-green-700 dark:text-green-300 hover:text-green-900 dark:hover:text-green-100">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    </Transition>
                </ClientOnly>

                <!-- Error Message -->
                <ClientOnly>
                    <Transition name="fade">
                        <div v-if="errorMessage" class="bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 px-4 py-3 rounded-md flex items-center justify-between">
                            <span class="flex items-center gap-2">
                                <i class="fas fa-exclamation-circle"></i>
                                {{ errorMessage }}
                            </span>
                            <button type="button" @click="errorMessage = ''" class="text-red-700 dark:text-red-300 hover:text-red-900 dark:hover:text-red-100">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    </Transition>
                </ClientOnly>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input 
                        v-model="formData.name"
                        type="text" 
                        placeholder="Your Name"
                        required
                        :disabled="isLoading"
                        class="bg-white/40 dark:bg-transparent w-full border border-gray-300 dark:border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 ease-in-out disabled:opacity-60 disabled:cursor-not-allowed" />
                    <input 
                        v-model="formData.email"
                        type="email" 
                        placeholder="Your Email"
                        required
                        :disabled="isLoading"
                        class="bg-white/40 dark:bg-transparent w-full border border-gray-300 dark:border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 ease-in-out disabled:opacity-60 disabled:cursor-not-allowed" />
                </div>

                <input 
                    v-model="formData.subject"
                    type="text" 
                    placeholder="Subject"
                    required
                    :disabled="isLoading"
                    class="bg-white/40 dark:bg-transparent w-full border border-gray-300 dark:border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 ease-in-out disabled:opacity-60 disabled:cursor-not-allowed" />

                <textarea 
                    v-model="formData.message"
                    rows="5" 
                    placeholder="Your Message"
                    required
                    :disabled="isLoading"
                    class="bg-white/40 dark:bg-transparent w-full border border-gray-300 dark:border-gray-600 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-300 ease-in-out disabled:opacity-60 disabled:cursor-not-allowed"></textarea>

                <button 
                    type="submit" 
                    :disabled="isLoading"
                    class="btn-primary rounded-md w-full py-3 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed transition-all">
                    <i v-if="isLoading" class="fas fa-spinner animate-spin"></i>
                    <span>{{ isLoading ? 'Sending...' : 'Send Message' }}</span>
                </button>
            </form>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue';

interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

const { $api } = useNuxtApp();

const formData = ref<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
});

const isLoading = ref(false);
const successMessage = ref('');
const errorMessage = ref('');

const submitForm = async () => {
    // Validate form data
    if (!formData.value.name.trim() || !formData.value.email.trim() || !formData.value.subject.trim() || !formData.value.message.trim()) {
        errorMessage.value = 'All fields are required';
        return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.value.email)) {
        errorMessage.value = 'Please enter a valid email address';
        return;
    }

    isLoading.value = true;
    errorMessage.value = '';
    successMessage.value = '';

    try {
        await $api('/contact/submit', {
            method: "POST",
            body: {
                name: formData.value.name,
                email: formData.value.email,
                subject: formData.value.subject,
                message: formData.value.message,
            },
        });


        // Success
        successMessage.value = 'Thank you! Your message has been sent successfully. We will get back to you soon.';
        
        // Clear form
        formData.value = {
            name: '',
            email: '',
            subject: '',
            message: '',
        };

        // Auto-hide success message after 5 seconds
        setTimeout(() => {
            successMessage.value = '';
        }, 5000);
    } catch (error: any) {
        // Handle error
        const errorText = error?.data?.message || error?.message || 'Failed to send message. Please try again later.';
        errorMessage.value = errorText;
    } finally {
        isLoading.value = false;
    }
};
</script>
