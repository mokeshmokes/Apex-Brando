import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'package',
    title: 'Package',
    type: 'document',
    groups: [
        { name: 'content', title: 'Content' },
        { name: 'pricing', title: 'Pricing' },
        { name: 'features', title: 'Features' },
        { name: 'seo', title: 'SEO' },
        { name: 'settings', title: 'Settings' },
    ],
    fields: [
        // CONTENT GROUP
        defineField({
            name: 'packageName',
            title: 'Package Name',
            type: 'string',
            description: 'e.g., Complete Growth System, Premium Package',
            validation: (Rule) => Rule.required(),
            group: 'content',
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'packageName',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
            group: 'content',
        }),
        defineField({
            name: 'tagline',
            title: 'Tagline',
            type: 'string',
            description: 'Short positioning statement',
            validation: (Rule) => Rule.required().max(150),
            group: 'content',
        }),
        defineField({
            name: 'description',
            title: 'Description',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'Detailed package description',
            group: 'content',
        }),
        defineField({
            name: 'valueProposition',
            title: 'Value Proposition',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'Why this investment makes sense (shown before pricing)',
            group: 'content',
        }),
        defineField({
            name: 'idealFor',
            title: 'Ideal For',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        {
                            name: 'clientType',
                            type: 'string',
                            title: 'Client Type',
                            description: 'e.g., Service professionals, Coaches, Small businesses',
                            validation: (Rule) => Rule.required(),
                        },
                    ],
                    preview: {
                        select: {
                            title: 'clientType',
                        },
                    },
                },
            ],
            description: 'Who is this package for? (qualification section)',
            group: 'content',
        }),
        defineField({
            name: 'notIdealFor',
            title: 'Not Ideal For',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        {
                            name: 'clientType',
                            type: 'string',
                            title: 'Client Type',
                            description: 'e.g., Quick fix seekers, One-time campaigns',
                            validation: (Rule) => Rule.required(),
                        },
                    ],
                    preview: {
                        select: {
                            title: 'clientType',
                        },
                    },
                },
            ],
            description: 'Who should NOT choose this package? (honest qualification)',
            group: 'content',
        }),

        // PRICING GROUP
        defineField({
            name: 'monthlyInvestment',
            title: 'Monthly Investment',
            type: 'number',
            description: 'Base monthly price (e.g., 45000)',
            validation: (Rule) => Rule.required().min(0),
            group: 'pricing',
        }),
        defineField({
            name: 'currency',
            title: 'Currency',
            type: 'string',
            description: 'Currency symbol (e.g., ₹, $, €)',
            initialValue: '₹',
            validation: (Rule) => Rule.required(),
            group: 'pricing',
        }),
        defineField({
            name: 'pricingNote',
            title: 'Pricing Note',
            type: 'text',
            rows: 2,
            description: 'Optional: Additional context about pricing',
            group: 'pricing',
        }),
        defineField({
            name: 'minimumCommitment',
            title: 'Minimum Commitment',
            type: 'string',
            description: 'e.g., 3 months, 6 months',
            group: 'pricing',
        }),
        defineField({
            name: 'roiMessaging',
            title: 'ROI Messaging',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'Positioning about ROI expectations (NOT guarantees)',
            group: 'pricing',
        }),

        // FEATURES GROUP
        defineField({
            name: 'features',
            title: 'Features',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        {
                            name: 'featureName',
                            type: 'string',
                            title: 'Feature Name',
                            validation: (Rule) => Rule.required(),
                        },
                        {
                            name: 'featureDescription',
                            type: 'text',
                            title: 'Feature Description',
                            rows: 2,
                        },
                        {
                            name: 'iconName',
                            type: 'string',
                            title: 'Icon Name',
                            description: 'Lucide icon name',
                            options: {
                                list: [
                                    { title: 'Target', value: 'Target' },
                                    { title: 'FileText', value: 'FileText' },
                                    { title: 'Video', value: 'Video' },
                                    { title: 'Scissors', value: 'Scissors' },
                                    { title: 'Share2', value: 'Share2' },
                                    { title: 'MessageCircle', value: 'MessageCircle' },
                                    { title: 'TrendingUp', value: 'TrendingUp' },
                                    { title: 'Users', value: 'Users' },
                                    { title: 'Zap', value: 'Zap' },
                                    { title: 'CheckCircle', value: 'CheckCircle' },
                                    { title: 'Clock', value: 'Clock' },
                                    { title: 'BarChart', value: 'BarChart' },
                                ],
                            },
                        },
                    ],
                    preview: {
                        select: {
                            title: 'featureName',
                            subtitle: 'featureDescription',
                            icon: 'iconName',
                        },
                    },
                },
            ],
            description: 'All features included in this package',
            group: 'features',
        }),
        defineField({
            name: 'noLimitsMessage',
            title: 'No Limits Message',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'Messaging about strategy-driven output vs. arbitrary quotas',
            group: 'features',
        }),

        // SEO GROUP
        defineField({
            name: 'seoTitle',
            title: 'SEO Title',
            type: 'string',
            description: 'Title for search engines',
            group: 'seo',
        }),
        defineField({
            name: 'seoDescription',
            title: 'SEO Description',
            type: 'text',
            rows: 3,
            description: 'Description for search engines',
            validation: (Rule) => Rule.max(160),
            group: 'seo',
        }),

        // SETTINGS GROUP
        defineField({
            name: 'displayOrder',
            title: 'Display Order',
            type: 'number',
            description: 'Order for multiple packages (lower numbers first)',
            validation: (Rule) => Rule.required().min(0),
            initialValue: 0,
            group: 'settings',
        }),
        defineField({
            name: 'active',
            title: 'Active',
            type: 'boolean',
            description: 'Show/hide this package on the website',
            initialValue: true,
            group: 'settings',
        }),
    ],
    preview: {
        select: {
            title: 'packageName',
            price: 'monthlyInvestment',
            currency: 'currency',
            active: 'active',
            order: 'displayOrder',
        },
        prepare({ title, price, currency, active, order }) {
            return {
                title: title,
                subtitle: `${active ? '✓ Active' : '✗ Inactive'} | ${currency}${price?.toLocaleString()}/month | Order: ${order || 0}`,
            };
        },
    },
});
