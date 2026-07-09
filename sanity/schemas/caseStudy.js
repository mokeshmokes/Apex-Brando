import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'caseStudy',
    title: 'Case Study',
    type: 'document',
    groups: [
        { name: 'content', title: 'Content' },
        { name: 'results', title: 'Results' },
        { name: 'media', title: 'Media' },
        { name: 'seo', title: 'SEO' },
        { name: 'settings', title: 'Settings' },
    ],
    fields: [
        // CONTENT GROUP
        defineField({
            name: 'title',
            title: 'Case Study Title',
            type: 'string',
            description: 'Example: How We Helped [Client] Achieve [Result]',
            validation: (Rule) => Rule.required(),
            group: 'content',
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
            group: 'content',
        }),
        defineField({
            name: 'clientName',
            title: 'Client Name',
            type: 'string',
            description: 'Only use when real client information is available',
            group: 'content',
        }),
        defineField({
            name: 'industry',
            title: 'Industry',
            type: 'string',
            description: 'e.g., Healthcare, Education, E-commerce, Personal Brand',
            group: 'content',
        }),
        defineField({
            name: 'shortDescription',
            title: 'Short Description',
            type: 'text',
            rows: 3,
            description: 'Brief summary shown on Results overview page',
            validation: (Rule) => Rule.required().max(250),
            group: 'content',
        }),
        defineField({
            name: 'challenge',
            title: 'The Challenge',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'Explain the real business problem before Apex Brando\'s work',
            group: 'content',
        }),
        defineField({
            name: 'strategy',
            title: 'The Strategy',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'Explain the strategic approach',
            group: 'content',
        }),
        defineField({
            name: 'solution',
            title: 'The Solution',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'Explain what was implemented',
            group: 'content',
        }),
        defineField({
            name: 'servicesUsed',
            title: 'Services Used',
            type: 'array',
            of: [{ type: 'reference', to: [{ type: 'service' }] }],
            description: 'Select the services used in this case study',
            group: 'content',
        }),
        defineField({
            name: 'processSummary',
            title: 'Process Summary',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'Optional: Brief explanation of implementation process',
            group: 'content',
        }),

        // RESULTS GROUP
        defineField({
            name: 'resultsSummary',
            title: 'Results Summary',
            type: 'array',
            of: [{ type: 'block' }],
            description: 'Explain the real outcome',
            group: 'results',
        }),
        defineField({
            name: 'metrics',
            title: 'Metrics',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        {
                            name: 'metricLabel',
                            type: 'string',
                            title: 'Metric Label',
                            description: 'e.g., Revenue Growth, Followers, Leads',
                            validation: (Rule) => Rule.required(),
                        },
                        {
                            name: 'metricValue',
                            type: 'string',
                            title: 'Metric Value',
                            description: 'e.g., 3X, ₹5L+, 120%, 450 Leads',
                            validation: (Rule) => Rule.required(),
                        },
                        {
                            name: 'metricContext',
                            type: 'string',
                            title: 'Context',
                            description: 'Optional: Additional explanation',
                        },
                    ],
                    preview: {
                        select: {
                            label: 'metricLabel',
                            value: 'metricValue',
                            context: 'metricContext',
                        },
                        prepare({ label, value, context }) {
                            return {
                                title: `${label}: ${value}`,
                                subtitle: context || '',
                            };
                        },
                    },
                },
            ],
            description: 'Add real metrics from this case study',
            group: 'results',
        }),
        defineField({
            name: 'beforeAfterMetrics',
            title: 'Before/After Metrics',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        {
                            name: 'label',
                            type: 'string',
                            title: 'Metric Label',
                            validation: (Rule) => Rule.required(),
                        },
                        {
                            name: 'beforeValue',
                            type: 'string',
                            title: 'Before Value',
                            validation: (Rule) => Rule.required(),
                        },
                        {
                            name: 'afterValue',
                            type: 'string',
                            title: 'After Value',
                            validation: (Rule) => Rule.required(),
                        },
                        {
                            name: 'context',
                            type: 'string',
                            title: 'Context',
                        },
                    ],
                    preview: {
                        select: {
                            label: 'label',
                            before: 'beforeValue',
                            after: 'afterValue',
                        },
                        prepare({ label, before, after }) {
                            return {
                                title: label,
                                subtitle: `${before} → ${after}`,
                            };
                        },
                    },
                },
            ],
            description: 'Optional: Show before and after comparison',
            group: 'results',
        }),
        defineField({
            name: 'testimonial',
            title: 'Testimonial',
            type: 'object',
            fields: [
                {
                    name: 'quote',
                    type: 'text',
                    title: 'Quote',
                    rows: 4,
                },
                {
                    name: 'personName',
                    type: 'string',
                    title: 'Person Name',
                },
                {
                    name: 'role',
                    type: 'string',
                    title: 'Role',
                },
                {
                    name: 'company',
                    type: 'string',
                    title: 'Company',
                },
                {
                    name: 'personImage',
                    type: 'image',
                    title: 'Person Image',
                    options: { hotspot: true },
                },
            ],
            description: 'Only add when real testimonial is available',
            group: 'results',
        }),

        // MEDIA GROUP
        defineField({
            name: 'coverImage',
            title: 'Cover Image',
            type: 'image',
            options: {
                hotspot: true,
            },
            fields: [
                {
                    name: 'alt',
                    type: 'string',
                    title: 'Alternative Text',
                    description: 'Describe the image for accessibility',
                },
            ],
            description: 'Main image for case study card and hero',
            group: 'media',
        }),
        defineField({
            name: 'clientLogo',
            title: 'Client Logo',
            type: 'image',
            options: {
                hotspot: true,
            },
            fields: [
                {
                    name: 'alt',
                    type: 'string',
                    title: 'Alternative Text',
                },
            ],
            description: 'Optional client logo',
            group: 'media',
        }),
        defineField({
            name: 'gallery',
            title: 'Gallery',
            type: 'array',
            of: [
                {
                    type: 'image',
                    options: { hotspot: true },
                    fields: [
                        {
                            name: 'alt',
                            type: 'string',
                            title: 'Alternative Text',
                        },
                        {
                            name: 'caption',
                            type: 'string',
                            title: 'Caption',
                        },
                    ],
                },
            ],
            description: 'Optional image gallery',
            group: 'media',
        }),
        defineField({
            name: 'videoUrl',
            title: 'Video URL',
            type: 'url',
            description: 'Optional: YouTube or Vimeo URL',
            validation: (Rule) =>
                Rule.uri({
                    scheme: ['http', 'https'],
                }),
            group: 'media',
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
            name: 'publishedDate',
            title: 'Published Date',
            type: 'date',
            description: 'Optional: When was this case study completed?',
            group: 'settings',
        }),
        defineField({
            name: 'featured',
            title: 'Featured Case Study',
            type: 'boolean',
            description: 'Show prominently on Results page and Home page',
            initialValue: false,
            group: 'settings',
        }),
        defineField({
            name: 'displayOrder',
            title: 'Display Order',
            type: 'number',
            description: 'Order in which case studies appear (lower numbers first)',
            validation: (Rule) => Rule.required().min(0),
            initialValue: 0,
            group: 'settings',
        }),
        defineField({
            name: 'active',
            title: 'Active',
            type: 'boolean',
            description: 'Show/hide this case study on the website',
            initialValue: true,
            group: 'settings',
        }),
    ],
    preview: {
        select: {
            title: 'title',
            client: 'clientName',
            industry: 'industry',
            media: 'coverImage',
            active: 'active',
            featured: 'featured',
            order: 'displayOrder',
        },
        prepare({ title, client, industry, media, active, featured, order }) {
            const subtitle = [
                client,
                industry,
                active ? '✓ Active' : '✗ Inactive',
                featured ? '⭐ Featured' : '',
                `Order: ${order || 0}`,
            ]
                .filter(Boolean)
                .join(' | ');

            return {
                title: title,
                subtitle: subtitle,
                media: media,
            };
        },
    },
});
