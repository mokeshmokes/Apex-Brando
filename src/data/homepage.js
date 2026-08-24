/**
 * Homepage Section Configuration
 * Defines the order and content for homepage sections
 */

export const homepageSections = [
    {
        id: 'hero',
        component: 'Hero',
        order: 1,
        active: true
    },
    {
        id: 'meta-ads-results',
        component: 'MetaAdsResults',
        order: 2,
        active: true
    },
    {
        id: 'client-video-proof',
        component: 'ClientVideoProof',
        order: 3,
        active: true
    },
    {
        id: 'about',
        component: 'AboutPreview',
        order: 4,
        active: true
    },
    {
        id: 'problem',
        component: 'ProblemSection',
        order: 5,
        active: true
    },
    {
        id: 'growth-system',
        component: 'GrowthSystem',
        order: 6,
        active: true
    },
    {
        id: 'services',
        component: 'ServicesPreview',
        order: 7,
        active: true
    },
    {
        id: 'how-we-work',
        component: 'HowWeWork',
        order: 8,
        active: true
    },
    {
        id: 'case-studies',
        component: 'CaseStudiesPreview',
        order: 9,
        active: true
    },
    {
        id: 'testimonials',
        component: 'TestimonialsSection',
        order: 10,
        active: true
    },
    {
        id: 'blogs',
        component: 'BlogsPreview',
        order: 11,
        active: false // Not yet implemented
    },
    {
        id: 'faq',
        component: 'FAQSection',
        order: 12,
        active: true
    },
    {
        id: 'final-cta',
        component: 'FinalCTA',
        order: 13,
        active: true
    }
];

// Homepage Hero Content
export const heroContent = {
    eyebrow: 'Social Media Growth Experts',
    headline: 'Transform Your Brand Into a Market Leader',
    subheadline: 'We turn ambitious businesses into industry authorities through strategic social media growth, powerful content, and proven marketing systems.',
    primaryCTA: {
        text: 'Book Strategy Call',
        href: '/contact'
    },
    secondaryCTA: {
        text: 'See Our Results',
        href: '#case-studies'
    },
    heroImage: '/images/hero.jpg',
    stats: [
        { value: '300%', label: 'Average Growth' },
        { value: '500+', label: 'Clients Served' },
        { value: '5M+', label: 'Reach Generated' }
    ]
};

// Meta Ads Results Section
export const metaAdsResults = {
    title: 'Proven Results from Meta Advertising',
    description: 'Real campaigns. Real growth. Real ROI.',
    results: [
        {
            metric: 'ROAS',
            value: '8.5x',
            description: 'Average return on ad spend for e-commerce clients'
        },
        {
            metric: 'Cost Per Lead',
            value: '-65%',
            description: 'Reduction in lead costs within 90 days'
        },
        {
            metric: 'Conversion Rate',
            value: '12.4%',
            description: 'Average conversion rate across campaigns'
        }
    ]
};

// Problem Section
export const problemSection = {
    title: 'The Real Problem With Social Media Marketing',
    problems: [
        {
            title: 'Inconsistent Results',
            description: 'You post regularly but see minimal engagement and zero sales',
            icon: 'TrendingDown'
        },
        {
            title: 'Wasted Ad Spend',
            description: 'Thousands spent on ads with little to show for it',
            icon: 'DollarSign'
        },
        {
            title: 'No Clear Strategy',
            description: 'Random tactics without a cohesive growth plan',
            icon: 'Target'
        },
        {
            title: 'Time Consuming',
            description: 'Hours wasted creating content that doesn\'t convert',
            icon: 'Clock'
        }
    ],
    cta: {
        text: 'Let\'s Fix This',
        href: '/contact'
    }
};

// Growth System Section
export const growthSystem = {
    title: 'Our Social Media Growth System',
    description: 'A proven framework that consistently delivers results',
    steps: [
        {
            number: 1,
            title: 'Audit & Strategy',
            description: 'We analyze your current presence and create a custom growth roadmap',
            icon: 'Search'
        },
        {
            number: 2,
            title: 'Content That Converts',
            description: 'Strategic content designed to engage your audience and drive action',
            icon: 'FileText'
        },
        {
            number: 3,
            title: 'Targeted Growth',
            description: 'Precision targeting to reach your ideal customers',
            icon: 'Target'
        },
        {
            number: 4,
            title: 'Optimize & Scale',
            description: 'Continuous optimization to maximize your ROI',
            icon: 'TrendingUp'
        }
    ]
};

// Get active homepage sections in order
export const getHomepageSections = () => {
    return homepageSections
        .filter(section => section.active)
        .sort((a, b) => a.order - b.order);
};
