// SEO utilities for dynamic meta tags

/**
 * Update page meta tags for SEO
 * @param {Object} options - SEO options
 * @param {string} options.title - Page title
 * @param {string} options.description - Meta description
 * @param {string} options.ogTitle - Open Graph title (defaults to title)
 * @param {string} options.ogDescription - Open Graph description (defaults to description)
 * @param {string} options.ogImage - Open Graph image URL
 * @param {string} options.ogType - Open Graph type (default: 'website')
 * @param {string} options.twitterCard - Twitter card type (default: 'summary_large_image')
 * @param {string} options.canonical - Canonical URL
 */
export const updatePageMeta = ({
    title,
    description,
    ogTitle,
    ogDescription,
    ogImage,
    ogType = 'website',
    twitterCard = 'summary_large_image',
    canonical,
}) => {
    // Update document title
    if (title) {
        document.title = title;
    }

    // Update or create meta description
    if (description) {
        updateMetaTag('name', 'description', description);
    }

    // Open Graph tags
    if (title || ogTitle) {
        updateMetaTag('property', 'og:title', ogTitle || title);
    }
    if (description || ogDescription) {
        updateMetaTag('property', 'og:description', ogDescription || description);
    }
    if (ogImage) {
        updateMetaTag('property', 'og:image', ogImage);
    }
    if (ogType) {
        updateMetaTag('property', 'og:type', ogType);
    }
    // Always set og:url to current URL
    updateMetaTag('property', 'og:url', window.location.href);

    // Twitter Card tags
    if (twitterCard) {
        updateMetaTag('name', 'twitter:card', twitterCard);
    }
    if (title || ogTitle) {
        updateMetaTag('name', 'twitter:title', ogTitle || title);
    }
    if (description || ogDescription) {
        updateMetaTag('name', 'twitter:description', ogDescription || description);
    }
    if (ogImage) {
        updateMetaTag('name', 'twitter:image', ogImage);
    }

    // Canonical URL
    if (canonical) {
        updateCanonicalLink(canonical);
    }
};

/**
 * Helper function to update or create a meta tag
 */
const updateMetaTag = (attributeName, attributeValue, content) => {
    let metaTag = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);

    if (!metaTag) {
        metaTag = document.createElement('meta');
        metaTag.setAttribute(attributeName, attributeValue);
        document.head.appendChild(metaTag);
    }

    metaTag.setAttribute('content', content);
};

/**
 * Helper function to update or create canonical link
 */
const updateCanonicalLink = (href) => {
    let linkTag = document.querySelector('link[rel="canonical"]');

    if (!linkTag) {
        linkTag = document.createElement('link');
        linkTag.setAttribute('rel', 'canonical');
        document.head.appendChild(linkTag);
    }

    linkTag.setAttribute('href', href);
};

/**
 * Generate SEO metadata for service pages
 */
export const generateServiceMeta = (service) => {
    const title = service?.seoTitle || `${service?.title || 'Service'} | Apex Brando`;
    const description =
        service?.seoDescription ||
        service?.shortDescription ||
        'Strategic service from Apex Brando';

    return {
        title,
        description,
        ogTitle: title,
        ogDescription: description,
        ogImage: service?.imageUrl || null,
        ogType: 'article',
        canonical: `https://www.apexbrando.com/services/${service?.slug || ''}`,
    };
};

/**
 * Generate SEO metadata for case study pages
 */
export const generateCaseStudyMeta = (caseStudy) => {
    const title =
        caseStudy?.seoTitle || `${caseStudy?.title || 'Case Study'} | Apex Brando Results`;
    const description =
        caseStudy?.seoDescription ||
        caseStudy?.shortDescription ||
        'Client success story from Apex Brando';

    return {
        title,
        description,
        ogTitle: title,
        ogDescription: description,
        ogImage: caseStudy?.coverImageUrl || null,
        ogType: 'article',
        canonical: `https://www.apexbrando.com/results/${caseStudy?.slug || ''}`,
    };
};

/**
 * Generate SEO metadata for package pages
 */
export const generatePackageMeta = (packageData) => {
    const title =
        packageData?.seoTitle ||
        `${packageData?.packageName || 'Package'} | Apex Brando Pricing`;
    const description =
        packageData?.seoDescription || packageData?.tagline || 'Pricing package from Apex Brando';

    return {
        title,
        description,
        ogTitle: title,
        ogDescription: description,
        ogType: 'product',
        canonical: `https://www.apexbrando.com/pricing`,
    };
};

/**
 * Default SEO configuration
 */
export const defaultSEO = {
    title: 'Apex Brando | 10X Revenue Through Social Media Marketing',
    description:
        'Premium social media marketing agency focused on scaling businesses through strategic content, video production, and performance marketing. The 10X Revenue Blueprint.',
    ogImage: 'https://www.apexbrando.com/og-image.jpg', // Add this image to public folder
    ogType: 'website',
    twitterCard: 'summary_large_image',
};
