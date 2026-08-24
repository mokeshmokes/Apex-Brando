/**
 * Pricing Packages Data
 */

export const pricingPackage = {
    _id: 'package-1',
    title: 'Monthly Unlimited Design & Branding',
    subtitle: 'One flat monthly fee. Unlimited requests. Pause or cancel anytime.',
    monthlyPrice: 4995,
    priceNote: 'Per month',
    ctaText: 'Get Started Today',
    ctaLink: '/contact',
    active: true,
    description: 'Get unlimited design and branding services with a dedicated team at a fraction of the cost of hiring full-time.',
    features: {
        included: [
            {
                category: 'Delivery',
                items: [
                    'Unlimited requests',
                    'Unlimited revisions',
                    '1-2 day turnaround',
                    'Pause or cancel anytime'
                ]
            },
            {
                category: 'Design Services',
                items: [
                    'Social media graphics',
                    'Website design',
                    'Email templates',
                    'Ad creatives',
                    'Infographics',
                    'Presentation decks',
                    'Print materials',
                    'Brand identity',
                    'Logo design',
                    'Packaging design'
                ]
            },
            {
                category: 'Branding Services',
                items: [
                    'Brand strategy',
                    'Brand guidelines',
                    'Brand messaging',
                    'Content strategy',
                    'Social media strategy'
                ]
            },
            {
                category: 'Collaboration',
                items: [
                    'Dedicated Slack channel',
                    'Direct team access',
                    'Project management board',
                    'Asset library'
                ]
            }
        ],
        excluded: [
            '3D modeling',
            'Animation',
            'Video editing',
            'Complex illustrations'
        ]
    },
    benefits: [
        {
            title: 'Fixed Monthly Rate',
            description: 'One predictable monthly fee. No hourly rates or surprise invoices.'
        },
        {
            title: 'Fast Turnaround',
            description: 'Most requests completed within 1-2 business days.'
        },
        {
            title: 'Flexible & Scalable',
            description: 'Pause or cancel anytime. Scale your requests based on your needs.'
        },
        {
            title: 'Top-Tier Quality',
            description: 'Work directly with senior designers, not juniors or freelancers.'
        }
    ],
    faqs: [
        {
            question: 'How does unlimited requests work?',
            answer: 'You can submit as many design requests as you need. We work on them one at a time, delivering each within 1-2 business days.'
        },
        {
            question: 'What if I only have one request?',
            answer: 'No problem! You can pause your subscription when you don\'t have work and resume anytime.'
        },
        {
            question: 'How fast will I receive my designs?',
            answer: 'Most requests are completed within 1-2 business days. More complex requests may take longer.'
        },
        {
            question: 'Can I cancel anytime?',
            answer: 'Yes! You can pause or cancel your subscription at any time with no penalties.'
        },
        {
            question: 'What design tools do you use?',
            answer: 'We primarily use Figma, Adobe Creative Suite, and other industry-standard tools.'
        }
    ]
};

export const getActivePricingPackage = () => {
    return pricingPackage.active ? pricingPackage : null;
};
