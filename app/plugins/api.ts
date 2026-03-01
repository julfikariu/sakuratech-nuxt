import { useAuthStore } from '~/stores/auth';

export default defineNuxtPlugin((nuxtApp) => {
    const config = useRuntimeConfig();
    const authStore = useAuthStore();

    /**
   * Create a custom fetch instance with interceptors
   */
    const api = $fetch.create({
        baseURL: config.public.apiBase || '/api',
        onRequest({ options }) {
            const headers = new Headers(options.headers);
            // In SSR, we might want to forward headers like cookie
            if (import.meta.server) {
                const reqHeaders = useRequestHeaders(['cookie']);
                if (reqHeaders.cookie) {
                    headers.set('cookie', reqHeaders.cookie);
                }
            }
            headers.set('Accept', 'application/json');
            options.headers = headers;
        },
        onResponseError({ response }) {
            if (response.status === 401) {
                authStore.logout();
            }
        },
    });

    // Provide the api instance as $api
    return {
        provide: {
            api,
        },
    };
});

declare module '#app' {
    interface NuxtApp {
        $api: typeof $fetch;
    }
}

declare module 'vue' {
    interface ComponentCustomProperties {
        $api: typeof $fetch;
    }
}
