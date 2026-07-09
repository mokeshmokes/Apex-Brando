// SEO utilities for dynamic meta tags

export const updatePageMeta = ({ title, description }) => {
    // Update document title
    if (title) {
        document.title = title;
    }

    // Update or create meta description
    if (description) {
        let metaDescription = document.querySelector('meta[name="description"]');

        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.name = 'description';
            document.head.appendChild(metaDescription);
        }

        metaDescription.content = description;
    }
};

export const generateServiceMeta = (service) => {
    const title = service?.seoTitle || `${service?.title || 'Service'} | Apex Brando`;
    const description = service?.seoDescription || service?.shortDescription || 'Strategic service from Apex Brando';

    return { title, description };
};
