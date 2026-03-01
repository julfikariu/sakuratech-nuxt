export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig();
    const token = getCookie(event, 'auth_token');

    // Get the path prefix is /api
    const path = event.path.replace(/^\/api/, '');

    // Target Laravel API URL
    const target = `${config.laravelApiBase}/api${path}`;

    return proxyRequest(event, target, {
        headers: {
            'Authorization': token ? `Bearer ${token}` : '',
            'Accept': 'application/json'
        }
    });
});
