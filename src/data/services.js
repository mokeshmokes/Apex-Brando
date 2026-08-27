/**
 * Services Data
 * All service offerings with complete details
 */

export const services = [
    {
        _id: 'service-1',
        title: 'Social Media Management',
        slug: 'social-media-management',
        shortDescription: 'Comprehensive social media strategy, content creation, and community management to build your brand presence.',
        iconName: 'MessageSquare',
        imageUrl: '/images/services/social-media.jpg',
        imageAlt: 'Social Media Management',
        displayOrder: 1,
        isFeatured: true,
        active: true,
        ctaText: 'Boost Your Social Presence',
        heroHeadline: 'Transform Your Social Media Into a Growth Engine',
        overview: {
            title: 'What is Social Media Management?',
            description: 'We create, schedule, and manage content across all your social media platforms, engaging with your audience and growing your online community.',
            keyPoints: [
                'Daily content posting and scheduling',
                'Community engagement and moderation',
                'Performance analytics and reporting',
                'Paid social advertising campaigns'
            ]
        },
        problem: {
            title: 'The Challenge',
            description: 'Managing multiple social media accounts is time-consuming and requires consistent, high-quality content to stand out.',
            painPoints: [
                'Inconsistent posting schedule',
                'Low engagement rates',
                'Difficulty measuring ROI',
                'Lack of cohesive brand voice'
            ]
        },
        solution: {
            title: 'Our Solution',
            description: 'We develop a comprehensive social media strategy tailored to your brand, creating engaging content and building meaningful connections with your audience.',
            benefits: [
                'Consistent brand presence across platforms',
                'Increased follower growth and engagement',
                'Data-driven content strategy',
                'Professional content creation'
            ]
        },
        process: [
            {
                step: 1,
                title: 'Audit & Strategy',
                description: 'We analyze your current presence and develop a custom strategy.'
            },
            {
                step: 2,
                title: 'Content Creation',
                description: 'Our team creates engaging, on-brand content for your platforms.'
            },
            {
                step: 3,
                title: 'Schedule & Post',
                description: 'We schedule and post content at optimal times for maximum reach.'
            },
            {
                step: 4,
                title: 'Engage & Grow',
                description: 'We actively engage with your audience and grow your community.'
            }
        ],
        benefits: [
            {
                title: 'Increased Brand Awareness',
                description: 'Consistent presence builds recognition and trust.'
            },
            {
                title: 'Higher Engagement',
                description: 'Quality content drives likes, shares, and comments.'
            },
            {
                title: 'Lead Generation',
                description: 'Convert social followers into customers.'
            },
            {
                title: 'Time Savings',
                description: 'Focus on your business while we handle your social media.'
            }
        ],
        seoTitle: 'Social Media Management Services | Apex Brando',
        seoDescription: 'Professional social media management services to grow your brand online. Content creation, scheduling, and community engagement.'
    },
    {
        _id: 'service-2',
        title: 'Content Marketing',
        slug: 'content-marketing',
        shortDescription: 'Strategic content creation that drives traffic, engages your audience, and converts leads into customers.',
        iconName: 'FileText',
        imageUrl: '/images/services/content-marketing.jpg',
        imageAlt: 'Content Marketing',
        displayOrder: 2,
        isFeatured: true,
        active: true,
        ctaText: 'Start Creating Impact',
        heroHeadline: 'Content That Converts',
        seoTitle: 'Content Marketing Services | Apex Brando',
        seoDescription: 'Strategic content marketing services that drive traffic and convert leads.'
    },
    {
        _id: 'service-3',
        title: 'SEO Optimization',
        slug: 'seo-optimization',
        shortDescription: 'Improve your search engine rankings and drive organic traffic with our proven SEO strategies.',
        iconName: 'Search',
        imageUrl: '/images/services/seo.jpg',
        imageAlt: 'SEO Optimization',
        displayOrder: 3,
        isFeatured: true,
        active: true,
        ctaText: 'Rank Higher Today',
        heroHeadline: 'Dominate Search Results',
        seoTitle: 'SEO Optimization Services | Apex Brando',
        seoDescription: 'Professional SEO services to improve your search rankings and drive organic traffic.'
    },
    {
        _id: 'service-4',
        title: 'Brand Strategy',
        slug: 'brand-strategy',
        shortDescription: 'Build a powerful brand identity that resonates with your target audience and sets you apart.',
        iconName: 'Target',
        imageUrl: '/images/services/branding.jpg',
        imageAlt: 'Brand Strategy',
        displayOrder: 4,
        isFeatured: true,
        active: true,
        ctaText: 'Build Your Brand',
        heroHeadline: 'Create a Brand That Stands Out',
        seoTitle: 'Brand Strategy Services | Apex Brando',
        seoDescription: 'Build a powerful brand identity with our strategic branding services.'
    },
    {
        _id: 'service-5',
        title: 'Email Marketing',
        slug: 'email-marketing',
        shortDescription: 'Nurture leads and drive conversions with personalized email campaigns that deliver results.',
        iconName: 'Mail',
        imageUrl: '/images/services/email-marketing.jpg',
        imageAlt: 'Email Marketing',
        displayOrder: 5,
        isFeatured: true,
        active: true,
        ctaText: 'Start Email Campaigns',
        heroHeadline: 'Email Campaigns That Convert',
        seoTitle: 'Email Marketing Services | Apex Brando',
        seoDescription: 'Personalized email marketing campaigns that nurture leads and drive conversions.'
    },
    {
        _id: 'service-6',
        title: 'Web Design & Development',
        slug: 'web-design-development',
        shortDescription: 'Beautiful, fast, and conversion-focused websites that represent your brand perfectly.',
        iconName: 'Code',
        imageUrl: '/images/services/web-design.jpg',
        imageAlt: 'Web Design & Development',
        displayOrder: 6,
        isFeatured: true,
        active: true,
        ctaText: 'Get Your Website',
        heroHeadline: 'Websites That Work as Hard as You Do',
        seoTitle: 'Web Design & Development Services | Apex Brando',
        seoDescription: 'Professional web design and development services for modern, conversion-focused websites.'
    },
    {
        _id: 'service-7',
        title: 'Video Marketing & Production',
        slug: 'video-marketing-production',
        shortDescription: 'High-end video production, editing, and distribution to engage audiences across platforms.',
        iconName: 'Video',
        imageUrl: '/images/services/video-marketing.jpg',
        imageAlt: 'Video Marketing & Production',
        displayOrder: 7,
        isFeatured: true,
        active: true,
        ctaText: 'Produce Video Content',
        heroHeadline: 'Premium Video Content for Modern Brands',
        seoTitle: 'Video Marketing Services | Apex Brando',
        seoDescription: 'High-end video marketing and production services to capture attention and convert.'
    },
    {
        _id: 'service-8',
        title: 'Paid Ads (PPC) Management',
        slug: 'paid-ads-ppc',
        shortDescription: 'Maximize conversions and ROI with data-driven advertising on Google, Meta, and TikTok.',
        iconName: 'TrendingUp',
        imageUrl: '/images/services/paid-ads.jpg',
        imageAlt: 'Paid Ads Management',
        displayOrder: 8,
        isFeatured: true,
        active: true,
        ctaText: 'Launch Campaigns',
        heroHeadline: 'Scale Your Revenue with High-ROI Ads',
        seoTitle: 'PPC & Paid Advertising Services | Apex Brando',
        seoDescription: 'Maximize ROI with Google Ads, Meta Ads, and social media paid advertising.'
    },
    {
        _id: 'service-9',
        title: 'Conversion Optimization',
        slug: 'conversion-optimization',
        shortDescription: 'Audit, analyze, and optimize your website to convert more visitors into active leads and buyers.',
        iconName: 'BarChart',
        imageUrl: '/images/services/cro.jpg',
        imageAlt: 'Conversion Optimization',
        displayOrder: 9,
        isFeatured: true,
        active: true,
        ctaText: 'Boost Conversions',
        heroHeadline: 'Turn Traffic Into Revenue',
        seoTitle: 'Conversion Rate Optimization (CRO) | Apex Brando',
        seoDescription: 'Convert more web traffic into buyers with conversion rate optimization services.'
    },
    {
        _id: 'service-10',
        title: 'Influencer & PR Partnerships',
        slug: 'influencer-partnerships',
        shortDescription: 'Connect and collaborate with top content creators to build authentic brand trust and expand reach.',
        iconName: 'Users',
        imageUrl: '/images/services/influencer.jpg',
        imageAlt: 'Influencer Partnerships',
        displayOrder: 10,
        isFeatured: true,
        active: true,
        ctaText: 'Partner with Creators',
        heroHeadline: 'Leverage Creator Audiences for Growth',
        seoTitle: 'Influencer Marketing Services | Apex Brando',
        seoDescription: 'Build trust and reach new audiences with strategic influencer partnerships.'
    }
];

export const getServiceBySlug = (slug) => {
    return services.find(service => service.slug === slug && service.active);
};

export const getFeaturedServices = () => {
    return services.filter(service => service.active && service.isFeatured);
};

export const getAllServices = () => {
    return services.filter(service => service.active).sort((a, b) => a.displayOrder - b.displayOrder);
};
