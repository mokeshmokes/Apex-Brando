/**
 * useSiteSettings Hook
 * Returns static site configuration
 */

import { siteConfig, mainNavigation } from '../data';

export const useSiteSettings = () => {
    // Transform navigation to match expected format
    const navigation = mainNavigation.map(item => ({
        label: item.label,
        link: {
            type: item.type,
            href: item.href,
            openInNewTab: false
        },
        active: item.active !== false
    }));

    // Transform social links to match expected format
    const socialLinks = siteConfig.social
        .filter(social => social.active)
        .map(social => ({
            platform: social.platform,
            label: social.label,
            url: social.url,
            active: social.active
        }));

    // Assemble settings object
    const settings = {
        siteName: siteConfig.siteName,
        tagline: siteConfig.tagline,
        shortDescription: siteConfig.shortDescription,
        logo: siteConfig.logo,
        favicon: siteConfig.favicon,

        // Navigation
        navigation,

        // Contact Information
        email: siteConfig.contact.email,
        phone: siteConfig.contact.phone,
        whatsapp: siteConfig.contact.whatsapp,
        address: siteConfig.contact.address,
        workingHours: siteConfig.contact.workingHours,
        hasContactInfo: true,

        // Social Links
        socialLinks,
        hasSocialLinks: socialLinks.length > 0,

        // Global CTA
        globalCTA: {
            text: siteConfig.primaryCTA.text,
            link: {
                type: siteConfig.primaryCTA.type,
                href: siteConfig.primaryCTA.href
            }
        },

        // Footer
        footerDescription: siteConfig.footer.description,
        copyrightText: siteConfig.footer.copyright,
        footerLinks: siteConfig.footer.links.map(link => ({
            label: link.label,
            link: {
                type: 'internal',
                href: link.href
            },
            active: link.active
        })),

        // SEO
        siteTitle: siteConfig.seo.defaultTitle,
        metaDescription: siteConfig.seo.defaultDescription
    };

    return settings;
};
