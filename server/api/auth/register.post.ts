export default defineEventHandler(async (event) => {
    const config = useRuntimeConfig();
    const body = await readBody(event);

    try {
        const response = await $fetch<any>(`${config.laravelApiBase}/api/register`, {
            method: 'POST',
            body: body,
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });

        const userData = response.data?.user;
        const token = response.data?.access_token;

        if (token) {
            setCookie(event, 'auth_token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7
            });

            setCookie(event, 'auth_user', JSON.stringify(userData), {
                httpOnly: false,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7
            });

            return { user: userData };
        }

        return response;
    } catch (error: any) {
        throw createError({
            statusCode: error.response?.status || 500,
            statusMessage: error.response?._data?.message || 'Registration failed',
            data: error.response?._data
        });
    }
});
