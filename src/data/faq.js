/**
 * FAQ / Objection Handling Data
 */

export const faqCategories = [
    {
        id: 'general',
        title: 'General Questions',
        order: 1
    },
    {
        id: 'services',
        title: 'Services & Process',
        order: 2
    },
    {
        id: 'pricing',
        title: 'Pricing & ROI',
        order: 3
    },
    {
        id: 'results',
        title: 'Results & Timeline',
        order: 4
    }
];

export const faqs = [
    {
        id: 'faq-1',
        category: 'general',
        question: 'What makes Apex Brando different from other agencies?',
        answer: 'We focus on results, not vanity metrics. While other agencies chase likes and followers, we build systems that generate real revenue. Our strategies are data-driven, our content converts, and our track record speaks for itself with an average 300% growth rate for our clients.',
        order: 1,
        active: true
    },
    {
        id: 'faq-2',
        category: 'general',
        question: 'What industries do you work with?',
        answer: 'We work with ambitious businesses across all industries including e-commerce, B2B, professional services, health & wellness, technology, and local businesses. Our strategies are customized to your specific market and audience.',
        order: 2,
        active: true
    },
    {
        id: 'faq-3',
        category: 'services',
        question: 'What\'s included in your social media management?',
        answer: 'Our comprehensive management includes strategy development, content creation (graphics, copy, video), daily posting, community management, performance analytics, monthly reporting, and ongoing optimization. We handle everything so you can focus on running your business.',
        order: 3,
        active: true
    },
    {
        id: 'faq-4',
        category: 'services',
        question: 'Do you create the content or do I need to provide it?',
        answer: 'We create all content for you. Our team handles copywriting, graphic design, and video editing. We\'ll work with you to understand your brand and may occasionally request photos or information, but we do the heavy lifting.',
        order: 4,
        active: true
    },
    {
        id: 'faq-5',
        category: 'services',
        question: 'Which social media platforms do you manage?',
        answer: 'We manage all major platforms including Instagram, Facebook, LinkedIn, Twitter, TikTok, and YouTube. During our strategy session, we\'ll identify which platforms make the most sense for your business goals and target audience.',
        order: 5,
        active: true
    },
    {
        id: 'faq-6',
        category: 'pricing',
        question: 'How much do your services cost?',
        answer: 'Our pricing is customized based on your specific needs, platforms, and goals. Most clients invest between $2,000-$10,000 per month. Schedule a strategy call to get a custom quote tailored to your business.',
        order: 6,
        active: true
    },
    {
        id: 'faq-7',
        category: 'pricing',
        question: 'What kind of ROI can I expect?',
        answer: 'While results vary by industry and goals, our clients typically see 3-8x return on investment within 6 months. We focus on metrics that matter: leads, sales, and revenue growth, not just vanity metrics like follower count.',
        order: 7,
        active: true
    },
    {
        id: 'faq-8',
        category: 'pricing',
        question: 'Is there a minimum contract length?',
        answer: 'Yes, we require a minimum 3-month commitment. Social media marketing takes time to build momentum. We\'ve found that 3-6 months is the sweet spot to see significant results and ROI.',
        order: 8,
        active: true
    },
    {
        id: 'faq-9',
        category: 'results',
        question: 'How long until I see results?',
        answer: 'You\'ll start seeing increased engagement and growth within the first 30 days. Significant business results like lead generation and sales typically materialize around the 60-90 day mark as our strategies gain traction and we optimize based on data.',
        order: 9,
        active: true
    },
    {
        id: 'faq-10',
        category: 'results',
        question: 'What if I don\'t see results?',
        answer: 'We\'re confident in our process, but if you\'re not seeing progress, we\'ll work with you to adjust the strategy at no additional cost. Our goal is your success, and we\'ll do whatever it takes to get you there.',
        order: 10,
        active: true
    },
    {
        id: 'faq-11',
        category: 'results',
        question: 'Can you guarantee specific results?',
        answer: 'No ethical agency can guarantee specific numbers due to variables outside our control. However, we do guarantee our commitment to excellence, transparent reporting, and continuous optimization. Our track record shows an average 300% growth rate across all clients.',
        order: 11,
        active: true
    },
    {
        id: 'faq-12',
        category: 'general',
        question: 'How do I get started?',
        answer: 'Simply book a free strategy call using the button on this page. We\'ll discuss your goals, analyze your current situation, and create a custom growth plan. If it\'s a good fit, we can have you up and running within a week.',
        order: 12,
        active: true
    }
];

export const getAllFAQs = () => {
    return faqs.filter(faq => faq.active).sort((a, b) => a.order - b.order);
};

export const getFAQsByCategory = (categoryId) => {
    return faqs
        .filter(faq => faq.active && faq.category === categoryId)
        .sort((a, b) => a.order - b.order);
};

export const getFAQCategories = () => {
    return faqCategories.sort((a, b) => a.order - b.order);
};
