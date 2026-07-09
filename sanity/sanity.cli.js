import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
    api: {
<<<<<<< HEAD
        projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'cbwnf781',
=======
        projectId: process.env.SANITY_STUDIO_PROJECT_ID || '7q284a1l',
>>>>>>> c2582ab9ed9ece73c584951e5bc0eaec2ca0fdb1
        dataset: process.env.SANITY_STUDIO_DATASET || 'production',
    },
});
