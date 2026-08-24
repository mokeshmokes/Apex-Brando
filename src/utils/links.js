/**
 * Link Utilities
 * Helpers for handling different link types
 */

/**
 * Determines if a link is external
 */
export const isExternalLink = (href) => {
    if (!href) return false;
    return href.startsWith('http://') || href.startsWith('https://') || href.startsWith('//');
};

/**
 * Determines if a link is an email
 */
export const isEmailLink = (href) => {
    if (!href) return false;
    return href.startsWith('mailto:');
};

/**
 * Determines if a link is a phone number
 */
export const isPhoneLink = (href) => {
    if (!href) return false;
    return href.startsWith('tel:');
};

/**
 * Determines if a link is an anchor
 */
export const isAnchorLink = (href) => {
    if (!href) return false;
    return href.startsWith('#');
};

/**
 * Formats a phone number for tel: link
 */
export const formatPhoneForLink = (phone) => {
    if (!phone) return '';
    // Remove all non-numeric characters
    const cleaned = phone.replace(/\D/g, '');
    return `tel:+${cleaned}`;
};

/**
 * Formats an email for mailto: link
 */
export const formatEmailForLink = (email) => {
    if (!email) return '';
    return `mailto:${email}`;
};

/**
 * Gets the appropriate link props based on link type
 */
export const getLinkProps = (href, openInNewTab = false) => {
    const props = { href };

    if (isExternalLink(href)) {
        props.target = openInNewTab ? '_blank' : '_self';
        props.rel = 'noopener noreferrer';
    }

    return props;
};

/**
 * Resolves a link object to a string href
 * Supports different link types: internal, external, email, phone, anchor
 */
export const resolveLink = (link) => {
    if (!link) return '#';

    // If it's already a string, return it
    if (typeof link === 'string') return link;

    // Handle link objects with type
    if (link.type) {
        switch (link.type) {
            case 'email':
                return formatEmailForLink(link.email || link.href);
            case 'phone':
                return formatPhoneForLink(link.phone || link.href);
            case 'anchor':
                return link.anchor || link.href || '#';
            case 'external':
                return link.url || link.href || '#';
            case 'internal':
            default:
                return link.href || link.url || '#';
        }
    }

    // Fallback to href property
    return link.href || link.url || '#';
};
