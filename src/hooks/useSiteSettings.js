import { useState, useEffect } from 'react';
import { client } from '../lib/sanity/client';
import { siteSettingsQuery } from '../lib/sanity/queries';
import { BRAND, SOCIAL_LINKS, CTA } from '../utils/constants';

/**
 * Hook to fetch site settings from Sanity CMS
 * Falls back to constants if CMS not configured or data not available
 */
export const useSiteSettings = () => {
    const [settings, setSettings] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const data = await client.fetch(siteSettingsQuery);
                setSettings(data);
                setError(null);
            } catch (err) {
                console.error('Failed to fetch site settings:', err);
                setError(err);
                // Use fallback data from constants
                setSettings(null);
            } finally {
                setLoading(false);
            }
        };

        fetchSettings();
    }, []);

    // Return merged settings (CMS data or fallback)
    return {
        loading,
        error,
        siteName: settings?.siteName || BRAND.name,
        tagline: settings?.tagline || BRAND.tagline,
        primaryCTA: settings?.primaryCTA || CTA.primary,
        email: settings?.email || null,
        phone: settings?.phone || null,
        whatsapp: settings?.whatsapp || null,
        address: settings?.address || null,
        social: {
            instagram: settings?.instagramUrl || null,
            facebook: settings?.facebookUrl || null,
            linkedin: settings?.linkedinUrl || null,
            twitter: settings?.twitterUrl || null,
            youtube: settings?.youtubeUrl || null,
        },
        // Helper to check if any contact info exists
        hasContactInfo: !!(settings?.email || settings?.phone || settings?.address),
        // Helper to check if any social links exist
        hasSocialLinks: !!(
            settings?.instagramUrl ||
            settings?.facebookUrl ||
            settings?.linkedinUrl ||
            settings?.twitterUrl ||
            settings?.youtubeUrl
        ),
    };
};
