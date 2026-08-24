/**
 * Central Site Configuration
 * All global site settings and metadata
 */

export const siteConfig = {
    // Brand Identity
    siteName: 'Apex Brando',
    tagline: 'Elevate Your Brand. Dominate Your Market.',
    shortDescription: 'We transform businesses into market leaders through strategic social media growth and brand development.',

    // Logos & Assets
    logo: '/logo.svg',
    logoAlt: 'Apex Brando Logo',
    favicon: '/favicon.svg',

    // Contact Information
    contact: {
        email: 'hello@apexbrando.com',
        phone: '+1 (555) 123-4567',
        phoneDisplay: '(555) 123-4567',
        whatsapp: '+15551234567',
        whatsappDisplay: '(555) 123-4567',
        address: '123 Business District, Suite 100',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'United States',
        workingHours: 'Mon-Fri: 9:00 AM - 6:00 PM EST'
    },

    // Social Media Links
    social: [
        {
            platform: 'Instagram',
            url: 'https://instagram.com/apexbrando',
            icon: 'Instagram',
            label: 'Follow us on Instagram',
            active: true
        },
        {
            platform: 'Facebook',
            url: 'https://facebook.com/apexbrando',
            icon: 'Facebook',
            label: 'Like us on Facebook',
            active: true
        },
        {
            platform: 'LinkedIn',
            url: 'https://linkedin.com/company/apexbrando',
            icon: 'Linkedin',
            label: 'Connect on LinkedIn',
            active: true
        },
        {
            platform: 'Twitter',
            url: 'https://twitter.com/apexbrando',
            icon: 'Twitter',
            label: 'Follow us on Twitter',
            active: true
        },
        {
            platform: 'YouTube',
            url: 'https://youtube.com/@apexbrando',
            icon: 'Youtube',
            label: 'Subscribe on YouTube',
            active: true
        }
    ],

    // Global CTA
    primaryCTA: {
        text: 'Book Strategy Call',
        href: '/contact',
        type: 'internal'
    },

    secondaryCTA: {
        text: 'View Our Work',
        href: '/case-studies',
        type: 'internal'
    },

    // Footer Configuration
    footer: {
        description: 'We help ambitious brands dominate their market through strategic social media growth, powerful content, and data-driven marketing.',
        copyright: `© ${new Date().getFullYear()} Apex Brando. All rights reserved.`,
        links: [
            { label: 'Privacy Policy', href: '/privacy', active: true },
            { label: 'Terms of Service', href: '/terms', active: true }
        ]
    },

    // Default SEO Configuration
    seo: {
        defaultTitle: 'Apex Brando | Social Media Growth & Brand Strategy',
        defaultDescription: 'Transform your business with strategic social media growth, powerful branding, and data-driven marketing. Get proven results from industry experts.',
        keywords: ['social media marketing', 'brand strategy', 'digital marketing', 'content marketing', 'social media management', 'business growth'],
        siteUrl: 'https://apexbrando.com',
        defaultOgImage: '/og-image.jpg',
        twitterHandle: '@apexbrando'
    }
};

export const getSiteConfig = () => siteConfig;
