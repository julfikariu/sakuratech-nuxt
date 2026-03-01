import { useAuthStore } from '~/stores/auth';

export default defineNuxtRouteMiddleware((to, from) => {
    const authStore = useAuthStore();

    // If user is already authenticated and trying to access login/register
    if (authStore.isAuthenticated) {
        return navigateTo('/dashboard');
    }
});
