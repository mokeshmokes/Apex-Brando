import { useEffect } from 'react';
import { updatePageMeta } from '../../utils/seo';

/**
 * Declarative SEO component for React pages
 */
const SEO = ({
    title,
    description,
    keywords,
    ogTitle,
    ogDescription,
    ogImage,
    ogType = 'website',
    twitterCard = 'summary_large_image',
    canonical,
    robots = 'index, follow',
    schema
}) => {
    useEffect(() => {
        updatePageMeta({
            title,
            description,
            keywords,
            ogTitle,
            ogDescription,
            ogImage,
            ogType,
            twitterCard,
            canonical,
            robots,
            schema
        });
    }, [
        title,
        description,
        keywords,
        ogTitle,
        ogDescription,
        ogImage,
        ogType,
        twitterCard,
        canonical,
        robots,
        schema
    ]);

    return null;
};

export default SEO;
