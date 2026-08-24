/**
 * Site Navigation Configuration
 * Centralized navigation structure for header and footer
 */

export const mainNavigation = [
    {
        label: 'Home',
        href: '/',
        type: 'internal',
        active: true
    },
    {
        label: 'About',
        href: '/about',
        type: 'internal',
        active: true
    },
    {
        label: 'Services',
        href: '/services',
        type: 'internal',
        active: true,
        hasDropdown: true // Can be used for dropdown menu
    },
    {
        label: 'Case Studies',
        href: '/case-studies',
        type: 'internal',
        active: true
    },
    {
        label: 'Process',
        href: '/process',
        type: 'internal',
        active: true
    },
    {
        label: 'Pricing',
        href: '/pricing',
        type: 'internal',
        active: true
    },
    {
        label: 'Blog',
        href: '/blog',
        type: 'internal',
        active: false // Not yet implemented
    },
    {
        label: 'Contact',
        href: '/contact',
        type: 'internal',
        active: true,
        isPrimary: true // Styled as CTA button
    }
];

export const footerNavigation = [
    {
        title: 'Company',
        links: [
            { label: 'About Us', href: '/about' },
            { label: 'Our Process', href: '/process' },
            { label: 'Case Studies', href: '/case-studies' },
            { label: 'Contact', href: '/contact' }
        ]
    },
    {
        title: 'Services',
        links: [
            { label: 'Social Media Management', href: '/services/social-media-management' },
            { label: 'Content Marketing', href: '/services/content-marketing' },
            { label: 'SEO Optimization', href: '/services/seo-optimization' },
            { label: 'Brand Strategy', href: '/services/brand-strategy' }
        ]
    },
    {
        title: 'Resources',
        links: [
            { label: 'Blog', href: '/blog' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'FAQ', href: '/#faq' },
            { label: 'Free Consultation', href: '/contact' }
        ]
    }
];

export const getMainNavigation = () => mainNavigation.filter(item => item.active);
export const getFooterNavigation = () => footerNavigation;
