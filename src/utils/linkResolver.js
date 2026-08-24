/**
 * Link Resolver Utility
 * Resolves link objects to URLs
 */

/**
 * Resolves a link object to a URL string
 */
export const resolveLinkUrl = (link) => {
    if (!link) return '#';

    // If it's already a string, return it
    if (typeof link === 'string') return link;

    // Handle link objects
    if (link.href) return link.href;
    if (link.url) return link.url;

    // Handle typed links
    if (link.type) {
        switch (link.type) {
            case 'email':
                return `mailto:${link.email || link.href || ''}`;
            case 'phone':
                return `tel:${link.phone || link.href || ''}`;
            case 'anchor':
                return `#${link.anchor || link.href || ''}`;
            case 'external':
                return link.externalUrl || link.url || link.href || '#';
            case 'internal':
            default:
                return link.internalPath || link.href || link.url || '#';
        }
    }

    return '#';
};

/**
 * Checks if a link is internal (not external, email, or phone)
 */
export const isInternalLink = (link) => {
    const url = resolveLinkUrl(link);

    // Check if it's an external URL
    if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('//')) {
        return false;
    }

    // Check if it's a special protocol
    if (url.startsWith('mailto:') || url.startsWith('tel:')) {
        return false;
    }

    // Everything else is considered internal
    return true;
};
