import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'siteSettings',
    title: 'Site Settings',
    type: 'document',
    groups: [
        { name: 'general', title: 'General' },
        { name: 'contact', title: 'Contact Information' },
        { name: 'social', title: 'Social Media' },
    ],
    fields: [
        // GENERAL
        defineField({
            name: 'siteName',
            title: 'Site Name',
            type: 'string',
            initialValue: 'Apex Brando',
            group: 'general',
        }),
        defineField({
            name: 'tagline',
            title: 'Tagline',
            type: 'text',
            rows: 2,
            initialValue: 'The 10X Revenue Blueprint: Social Media Marketing That Scales',
            group: 'general',
        }),
        defineField({
            name: 'primaryCTA',
            title: 'Primary CTA Text',
            type: 'string',
            initialValue: 'Book a Strategy Call',
            description: 'Text for the main call-to-action button',
            group: 'general',
        }),

        // CONTACT INFORMATION
        defineField({
            name: 'email',
            title: 'Email Address',
            type: 'string',
            description: 'Public contact email',
            validation: (Rule) => Rule.email(),
            group: 'contact',
        }),
        defineField({
            name: 'phone',
            title: 'Phone Number',
            type: 'string',
            description: 'Public phone number with country code',
            group: 'contact',
        }),
        defineField({
            name: 'whatsapp',
            title: 'WhatsApp Number',
            type: 'string',
            description: 'WhatsApp number with country code',
            group: 'contact',
        }),
        defineField({
            name: 'address',
            title: 'Business Address',
            type: 'text',
            rows: 3,
            description: 'Physical office address (optional)',
            group: 'contact',
        }),

        // SOCIAL MEDIA
        defineField({
            name: 'instagramUrl',
            title: 'Instagram URL',
            type: 'url',
            description: 'Full Instagram profile URL',
            group: 'social',
        }),
        defineField({
            name: 'facebookUrl',
            title: 'Facebook URL',
            type: 'url',
            description: 'Full Facebook page URL',
            group: 'social',
        }),
        defineField({
            name: 'linkedinUrl',
            title: 'LinkedIn URL',
            type: 'url',
            description: 'Full LinkedIn company URL',
            group: 'social',
        }),
        defineField({
            name: 'twitterUrl',
            title: 'Twitter/X URL',
            type: 'url',
            description: 'Full Twitter/X profile URL',
            group: 'social',
        }),
        defineField({
            name: 'youtubeUrl',
            title: 'YouTube URL',
            type: 'url',
            description: 'Full YouTube channel URL',
            group: 'social',
        }),
    ],
    preview: {
        prepare() {
            return {
                title: 'Site Settings',
                subtitle: 'Global website configuration',
            };
        },
    },
});
