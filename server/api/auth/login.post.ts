export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig();
    const body = await readBody(event);

    try {
        const response = await $fetch<any>(`${config.laravelApiBase}/api/login`, {
            method: 'POST',
            body: body,
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });

        // Based on your provided JSON, the data is inside response.data
        const userData = response.data?.user;
        const token = response.data?.access_token;

        if (token) {
            // 1. Store token in httpOnly cookie (Secure, hidden from JS)
            setCookie(event, 'auth_token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7 // 1 week
            });

            // 2. Store user in a regular cookie (So the frontend knows who is logged in)
            setCookie(event, 'auth_user', JSON.stringify(userData), {
                httpOnly: false, // Must be accessible to client JS for Pinia store
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7
            });

            return {
                user: userData
            };
        }

        return response;
    } catch (error: any) {
        throw createError({
            statusCode: error.response?.status || 500,
            statusMessage: error.response?._data?.message || 'Login failed',
            data: error.response?._data
        });
    }
});
