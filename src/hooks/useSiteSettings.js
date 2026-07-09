import { getSiteSettings } from '../data/siteSettings';

/**
 * Hook to get site settings from static data
 * Returns consistent site configuration
 */
export const useSiteSettings = () => {
    const settings = getSiteSettings();

    // Return structured settings
    return {
        loading: false,
        error: null,
        siteName: settings.siteName,
        tagline: settings.tagline,
        primaryCTA: settings.primaryCTA,
        email: settings.contact.email,
        phone: settings.contact.phone,
        whatsapp: settings.contact.whatsapp,
        address: settings.contact.address,
        social: {
            instagram: settings.social.instagram,
            facebook: settings.social.facebook,
            linkedin: settings.social.linkedin,
            twitter: settings.social.twitter,
            youtube: settings.social.youtube,
        },
        // Helper to check if any contact info exists
        hasContactInfo: !!(settings.contact.email || settings.contact.phone || settings.contact.address),
        // Helper to check if any social links exist
        hasSocialLinks: !!(
            settings.social.instagram ||
            settings.social.facebook ||
            settings.social.linkedin ||
            settings.social.twitter ||
            settings.social.youtube
        ),
    };
};
