import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'service',
    title: 'Service',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Service Title',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'shortDescription',
            title: 'Short Description',
            type: 'text',
            rows: 3,
            description: 'Brief description shown on Services Overview and Home preview',
            validation: (Rule) => Rule.required().max(200),
        }),
        defineField({
            name: 'iconName',
            title: 'Icon Name',
            type: 'string',
            description: 'Lucide icon name (e.g., FileText, Video, Scissors, Share2, MessageCircle, TrendingUp)',
            options: {
                list: [
                    { title: 'File Text', value: 'FileText' },
                    { title: 'Video', value: 'Video' },
                    { title: 'Scissors', value: 'Scissors' },
                    { title: 'Share2', value: 'Share2' },
                    { title: 'Message Circle', value: 'MessageCircle' },
                    { title: 'Trending Up', value: 'TrendingUp' },
                    { title: 'Users', value: 'Users' },
                    { title: 'Zap', value: 'Zap' },
                ],
            },
        }),
        defineField({
            name: 'serviceImage',
            title: 'Service Image',
            type: 'image',
            options: {
                hotspot: true,
            },
            fields: [
                {
                    name: 'alt',
                    type: 'string',
                    title: 'Alternative Text',
                    description: 'Important for SEO and accessibility',
                },
            ],
        }),
        defineField({
            name: 'overview',
            title: 'Overview',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'Short service introduction',
        }),
        defineField({
            name: 'heroHeadline',
            title: 'Hero Headline',
            type: 'string',
            description: 'Main headline for individual service page',
        }),
        defineField({
            name: 'problem',
            title: 'Problem',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'What problem does this service solve?',
        }),
        defineField({
            name: 'solution',
            title: 'Solution',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'How does this service solve the problem?',
        }),
        defineField({
            name: 'process',
            title: 'Process Steps',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        {
                            name: 'stepTitle',
                            type: 'string',
                            title: 'Step Title',
                            validation: (Rule) => Rule.required(),
                        },
                        {
                            name: 'stepDescription',
                            type: 'text',
                            title: 'Step Description',
                            rows: 3,
                        },
                    ],
                    preview: {
                        select: {
                            title: 'stepTitle',
                            subtitle: 'stepDescription',
                        },
                    },
                },
            ],
        }),
        defineField({
            name: 'benefits',
            title: 'Benefits',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        {
                            name: 'benefitTitle',
                            type: 'string',
                            title: 'Benefit Title',
                            validation: (Rule) => Rule.required(),
                        },
                        {
                            name: 'benefitDescription',
                            type: 'text',
                            title: 'Benefit Description',
                            rows: 2,
                        },
                    ],
                    preview: {
                        select: {
                            title: 'benefitTitle',
                            subtitle: 'benefitDescription',
                        },
                    },
                },
            ],
        }),
        defineField({
            name: 'ctaText',
            title: 'CTA Text',
            type: 'string',
            initialValue: 'Explore Service',
        }),
        defineField({
            name: 'displayOrder',
            title: 'Display Order',
            type: 'number',
            description: 'Order in which services appear (lower numbers first)',
            validation: (Rule) => Rule.required().min(0),
        }),
        defineField({
            name: 'isFeatured',
            title: 'Featured Service',
            type: 'boolean',
            description: 'Show this service on Home page preview',
            initialValue: false,
        }),
        defineField({
            name: 'seoTitle',
            title: 'SEO Title',
            type: 'string',
            description: 'Title for search engines',
        }),
        defineField({
            name: 'seoDescription',
            title: 'SEO Description',
            type: 'text',
            rows: 3,
            description: 'Description for search engines',
            validation: (Rule) => Rule.max(160),
        }),
        defineField({
            name: 'active',
            title: 'Active',
            type: 'boolean',
            description: 'Show/hide this service on the website',
            initialValue: true,
        }),
    ],
    preview: {
        select: {
            title: 'title',
            media: 'serviceImage',
            active: 'active',
            order: 'displayOrder',
        },
        prepare(selection) {
            const { title, media, active, order } = selection;
            return {
                title: title,
                subtitle: `${active ? '✓ Active' : '✗ Inactive'} | Order: ${order || 0}`,
                media: media,
            };
        },
    },
});
