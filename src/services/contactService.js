// Contact form submission service

/**
 * Submit contact form to secure server-side API
 * @param {Object} formData - Normalized form data
 * @returns {Promise<Object>} API response
 */
export const submitContactForm = async (formData) => {
    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });

        // Parse JSON response
        const data = await response.json();

        // Handle non-2xx responses
        if (!response.ok) {
            throw new Error(data.message || 'Failed to submit contact form');
        }

        return data;
    } catch (error) {
        // Network errors or JSON parse errors
        if (error.message === 'Failed to fetch') {
            throw new Error('Network error. Please check your connection and try again.');
        }
        throw error;
    }
};
