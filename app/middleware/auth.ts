import { useAuthStore } from '~/stores/auth';

export default defineNuxtRouteMiddleware((to, from) => {
    const authStore = useAuthStore();

    // If user is not authenticated and trying to access a protected route
    if (!authStore.isAuthenticated) {
        return navigateTo('/auth/login');
    }
});
