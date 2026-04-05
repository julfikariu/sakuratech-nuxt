export default defineEventHandler(async (event) => {
 
    try {
        
        
        // Parse request body
        const body = await readBody(event);
        console.log('Request body:', body);

        // Validate required fields
        if (!body.name || !body.email || !body.subject || !body.message) {
            throw createError({
                statusCode: 400,
                statusMessage: 'Missing required fields'
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(body.email)) {
            throw createError({
                statusCode: 400,
                statusMessage: 'Invalid email format'
            });
        }

        // Here you can add your logic to save the contact message
        // For example:
        // - Save to database
        // - Send email notification
        // - Call external service

        // Example: Log the submission (in production, save to DB)
        console.log('Contact form submission:', {
            name: body.name,
            email: body.email,
            subject: body.subject,
            message: body.message,
            submittedAt: new Date().toISOString()
        });
        const config = useRuntimeConfig();
         const response = await $fetch<any>(`${config.laravelApiBase}/api/contact/submit`, {
            method: 'POST',
            body: body,
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });

        console.log('Response:', response);
        
        // if (response.status !== 'success') {
        //     throw createError({
        //         statusCode: 400,
        //         statusMessage: response.data?.message || 'Failed to submit message'
        //     });
        // }

        // Return success response
        return {
            success: true,
            message: response.data?.message || 'Your message has been received successfully',
            data: {
                name: body.name,
                email: body.email,
                subject: body.subject,
            }
        };

    } catch (error: any) {
        console.error('Contact submission error:', error);
        
        // If it's already a thrown error with statusCode, re-throw it
        if (error.statusCode) {
            throw error;
        }

        // Otherwise, return a generic error
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to process your request'
        });
    }
});
