// SEO utilities for dynamic meta tags and structured data
import { siteConfig } from '../data/site';

/**
 * Update page meta tags for SEO
 * @param {Object} options - SEO options
 * @param {string} options.title - Page title
 * @param {string} options.description - Meta description
 * @param {string} [options.keywords] - Comma-separated keywords or array
 * @param {string} [options.ogTitle] - Open Graph title (defaults to title)
 * @param {string} [options.ogDescription] - Open Graph description (defaults to description)
 * @param {string} [options.ogImage] - Open Graph image URL
 * @param {string} [options.ogType] - Open Graph type (default: 'website')
 * @param {string} [options.twitterCard] - Twitter card type (default: 'summary_large_image')
 * @param {string} [options.canonical] - Canonical URL
 * @param {string} [options.robots] - Robots directive (default: 'index, follow')
 * @param {Object} [options.schema] - Optional JSON-LD structured data object
 */
export const updatePageMeta = ({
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
    schema,
} = {}) => {
    const fullTitle = title
        ? (title.includes('Apex Brando') ? title : `${title} | Apex Brando`)
        : siteConfig.seo?.defaultTitle || 'Apex Brando | Social Media Growth & Brand Strategy';

    const fullDescription = description || siteConfig.seo?.defaultDescription || 'Strategic social media growth and brand development agency.';
    const defaultImage = siteConfig.seo?.defaultOgImage || '/assets/module5/card1.jpg';
    const finalOgImage = ogImage
        ? (ogImage.startsWith('http') ? ogImage : `https://www.apexbrando.com${ogImage.startsWith('/') ? '' : '/'}${ogImage}`)
        : `https://www.apexbrando.com${defaultImage}`;

    // Update document title
    document.title = fullTitle;

    // Primary Meta tags
    updateMetaTag('name', 'title', fullTitle);
    updateMetaTag('name', 'description', fullDescription);
    updateMetaTag('name', 'robots', robots);

    if (keywords) {
        const kwString = Array.isArray(keywords) ? keywords.join(', ') : keywords;
        updateMetaTag('name', 'keywords', kwString);
    }

    // Open Graph tags
    updateMetaTag('property', 'og:title', ogTitle || fullTitle);
    updateMetaTag('property', 'og:description', ogDescription || fullDescription);
    updateMetaTag('property', 'og:image', finalOgImage);
    updateMetaTag('property', 'og:type', ogType);
    updateMetaTag('property', 'og:url', canonical || window.location.href);
    updateMetaTag('property', 'og:site_name', 'Apex Brando');

    // Twitter Card tags
    updateMetaTag('name', 'twitter:card', twitterCard);
    updateMetaTag('name', 'twitter:title', ogTitle || fullTitle);
    updateMetaTag('name', 'twitter:description', ogDescription || fullDescription);
    updateMetaTag('name', 'twitter:image', finalOgImage);
    updateMetaTag('name', 'twitter:site', siteConfig.seo?.twitterHandle || '@apexbrando');

    // Canonical link
    const finalCanonical = canonical || window.location.origin + window.location.pathname;
    updateCanonicalLink(finalCanonical);

    // Dynamic JSON-LD Schema
    if (schema) {
        updateJsonLd(schema);
    }
};

/**
 * Helper function to update or create a meta tag
 */
const updateMetaTag = (attributeName, attributeValue, content) => {
    if (!content) return;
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
 * Helper function to update dynamic JSON-LD schema
 */
const updateJsonLd = (schemaData) => {
    const scriptId = 'dynamic-json-ld';
    let script = document.getElementById(scriptId);

    if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(schemaData);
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
        canonical: `https://www.apexbrando.com/case-studies/${caseStudy?.slug || ''}`,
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
    title: 'Apex Brando | Social Media Growth & Brand Strategy Agency',
    description:
        'Apex Brando is a premium growth agency helping ambitious brands scale revenue and dominate their market through strategic social media marketing, content creation, and performance marketing.',
    ogImage: 'https://www.apexbrando.com/assets/module5/card1.jpg',
    ogType: 'website',
    twitterCard: 'summary_large_image',
};

