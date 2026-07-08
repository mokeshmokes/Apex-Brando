import { createClient } from '@sanity/client';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
const dataset = import.meta.env.VITE_SANITY_DATASET;
const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || '2024-01-01';

// Check if Sanity is configured
const isSanityConfigured = projectId && dataset;

if (!isSanityConfigured) {
    console.warn(
        'Sanity project ID or dataset not configured. Using fallback data. To connect to Sanity CMS, set VITE_SANITY_PROJECT_ID and VITE_SANITY_DATASET in your .env file.'
    );
}

// Create a dummy client if not configured to prevent errors
export const client = isSanityConfigured
    ? createClient({
        projectId,
        dataset,
        apiVersion,
        useCdn: true,
        perspective: 'published',
    })
    : {
        fetch: () => Promise.reject(new Error('Sanity not configured')),
    };
