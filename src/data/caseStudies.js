/**
 * Case Studies Data
 * Client success stories and results
 */

export const caseStudies = [
    {
        _id: 'case-study-1',
        title: 'E-Commerce Brand Growth',
        slug: 'ecommerce-brand-growth',
        client: 'Fashion Retailer',
        industry: 'E-Commerce',
        shortDescription: 'Increased online sales by 300% through integrated digital marketing strategy.',
        isFeatured: true,
        active: true,
        challenge: 'The client struggled with low online visibility and poor conversion rates despite having quality products.',
        solution: 'We implemented a comprehensive strategy combining SEO, social media, and conversion optimization.',
        results: 'Within 6 months, organic traffic increased by 250%, conversion rate improved by 45%, and overall revenue grew by 300%.',
        metrics: [
            { label: 'Revenue Growth', value: '300%', trend: 'up' },
            { label: 'Organic Traffic', value: '250%', trend: 'up' },
            { label: 'Conversion Rate', value: '45%', trend: 'up' },
            { label: 'ROI', value: '5.2x', trend: 'up' }
        ],
        duration: '6 months',
        services: ['SEO Optimization', 'Social Media Management', 'Content Marketing'],
        imageUrl: '/images/case-studies/ecommerce.jpg',
        seoTitle: 'E-Commerce Success Story | Apex Brando',
        seoDescription: 'How we helped a fashion retailer increase online sales by 300% in 6 months.'
    },
    {
        _id: 'case-study-2',
        title: 'B2B Lead Generation Success',
        slug: 'b2b-lead-generation',
        client: 'SaaS Company',
        industry: 'Technology',
        shortDescription: 'Generated 500+ qualified leads and $2M in pipeline through strategic content marketing.',
        isFeatured: false,
        active: true,
        metrics: [
            { label: 'Qualified Leads', value: '500+', trend: 'up' },
            { label: 'Pipeline Value', value: '$2M', trend: 'up' },
            { label: 'Cost Per Lead', value: '-60%', trend: 'down' }
        ],
        duration: '8 months',
        services: ['Content Marketing', 'SEO Optimization', 'Email Marketing'],
        imageUrl: '/images/case-studies/b2b.jpg'
    }
];

export const getCaseStudyBySlug = (slug) => {
    return caseStudies.find(study => study.slug === slug && study.active);
};

export const getFeaturedCaseStudy = () => {
    return caseStudies.find(study => study.active && study.isFeatured);
};

export const getAllCaseStudies = () => {
    return caseStudies.filter(study => study.active);
};
