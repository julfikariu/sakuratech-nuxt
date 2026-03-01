import { defineStore } from 'pinia';
import type { User } from '~/types/auth';

export const useAuthStore = defineStore('auth', () => {
    const user = useCookie<User | null>('auth_user', {
        maxAge: 60 * 60 * 24 * 7, // 1 week
        sameSite: 'lax',
    });

    const isAuthenticated = computed(() => !!user.value);

    const setUser = (userData: User | null) => {
        user.value = userData;
    };

    const logout = async () => {
        const { $api } = useNuxtApp();
        try {
            await $api('/auth/logout', { method: 'POST' });
        } catch (e) {
            console.error('Logout failed', e);
        } finally {
            user.value = null;
            navigateTo('/auth/login');
        }
    };

    return {
        user,
        isAuthenticated,
        setUser,
        logout,
    };
});
