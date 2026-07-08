// APEX BRANDO - GLOBAL CONSTANTS

// Brand Information
export const BRAND = {
    name: 'Apex Brando',
    tagline: 'The 10X Revenue Blueprint: Social Media Marketing That Scales',
    phone: '+91 XXXX XXXXXX', // Replace with actual phone
    email: 'hello@apexbrando.com',
    address: 'Your Address Here', // Replace with actual address
};

// Social Media Links
export const SOCIAL_LINKS = {
    instagram: 'https://instagram.com/apexbrando',
    facebook: 'https://facebook.com/apexbrando',
    linkedin: 'https://linkedin.com/company/apexbrando',
    twitter: 'https://twitter.com/apexbrando',
    youtube: 'https://youtube.com/@apexbrando',
};

// Navigation Items
export const NAV_ITEMS = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    {
        label: 'Services',
        path: '/services',
        hasDropdown: true,
        dropdownItems: [
            { label: 'All Services', path: '/services' },
            { label: 'Content Strategy', path: '/services/content-strategy' },
            { label: 'Video Production', path: '/services/video-production' },
            { label: 'Video Editing', path: '/services/video-editing' },
            { label: 'Social Media Management', path: '/services/social-media-management' },
            { label: 'DM Automation', path: '/services/dm-automation' },
            { label: 'Performance Marketing', path: '/services/performance-marketing' },
        ]
    },
    { label: 'Our Process', path: '/process' },
    { label: 'Results', path: '/results' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Contact', path: '/contact' },
];

// CTA Button Text
export const CTA = {
    primary: 'Book a Strategy Call',
    secondary: 'See How We Scale Brands',
    contact: 'Get In Touch',
    learnMore: 'Learn More',
};

// Core Business Messages
export const MESSAGES = {
    hero: 'The 10X Revenue Blueprint: Social Media Marketing That Scales',
    subhero: 'If you are 100% confident in your product or service, scaling your business shouldn\'t be hard. You have the value; we build the system to scale it.',
    coreValue: 'We don\'t just create content. We build growth systems that turn your expertise into predictable revenue.',
};

// Service Slugs (for routing)
export const SERVICE_SLUGS = {
    contentStrategy: 'content-strategy',
    videoProduction: 'video-production',
    videoEditing: 'video-editing',
    socialMediaManagement: 'social-media-management',
    dmAutomation: 'dm-automation',
    performanceMarketing: 'performance-marketing',
};

// Growth Strategy Stages
export const GROWTH_STAGES = [
    {
        stage: 1,
        title: 'Build Authority & Awareness',
        description: 'Put the founder in the spotlight. Humanize your brand and position your offering as superior, not just different.',
        icon: 'target',
    },
    {
        stage: 2,
        title: 'Establish Unshakable Trust',
        description: 'Create high-quality content consistently. Educate, engage, and solve problems to build trust before selling.',
        icon: 'shield-check',
    },
    {
        stage: 3,
        title: 'Drive Aggressive Sales & Scaling',
        description: 'Convert your warmed-up audience into customers. Turn trust into transactions and scale through proven systems.',
        icon: 'trending-up',
    },
];

// Process Steps
export const PROCESS_STEPS = [
    { step: 1, title: 'Onboarding Call', description: 'Deep dive into your business, goals, and target audience' },
    { step: 2, title: 'Planning & KPI Setting', description: 'Define clear metrics and growth objectives' },
    { step: 3, title: 'Content Planning & Scripting', description: 'Strategic content calendar aligned with your goals' },
    { step: 4, title: 'The Shoot', description: 'Professional video production and content creation' },
    { step: 5, title: 'High-Impact Editing', description: 'Compelling edits designed to convert' },
    { step: 6, title: 'Total Account Management', description: 'Daily stories, posts, and engagement' },
    { step: 7, title: 'Comment & DM Automation', description: 'Scale conversations without losing personal touch' },
    { step: 8, title: 'Performance Marketing', description: 'Amplify reach with paid strategies' },
];

// Pricing
export const PRICING = {
    currency: '₹',
    monthlyInvestment: 45000,
    billingPeriod: 'month',
    valueMessage: 'ROI-focused growth, not rigid content limits',
};

// Form Options
export const REVENUE_RANGES = [
    'Under ₹10L/year',
    '₹10L - ₹50L/year',
    '₹50L - ₹1Cr/year',
    '₹1Cr - ₹5Cr/year',
    '₹5Cr+/year',
    'Prefer not to say',
];

export const CONTACT_METHODS = [
    'Email',
    'Phone',
    'WhatsApp',
    'Video Call',
];

// SEO Defaults
export const SEO = {
    defaultTitle: 'Apex Brando | 10X Revenue Through Social Media Marketing',
    defaultDescription: 'Premium social media marketing agency focused on scaling businesses through strategic content, video production, and performance marketing. The 10X Revenue Blueprint.',
    defaultKeywords: 'social media marketing, video production, content strategy, performance marketing, business growth, digital marketing agency',
};
