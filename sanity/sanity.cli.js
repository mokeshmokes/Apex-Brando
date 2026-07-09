import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
    api: {
        projectId: process.env.SANITY_STUDIO_PROJECT_ID || '7q284a1l',
        dataset: process.env.SANITY_STUDIO_DATASET || 'production',
    },
});
