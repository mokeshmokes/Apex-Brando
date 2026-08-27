/**
 * Client Testimonials Data
 */

export const testimonials = [
    {
        id: 'testimonial-1',
        name: 'Sarah Johnson',
        rating: 5,
        description: 'Apex Brando transformed our social media presence completely. Within 6 months, we went from barely any engagement to having a thriving community of 50K+ followers. The ROI has been incredible.',
        dailyGrowth: '12K+',
        impressions: '35X',
        active: true
    },
    {
        id: 'testimonial-2',
        name: 'Michael Chen',
        rating: 5,
        description: 'Working with Apex Brando was a game-changer for our brand. Their strategic approach to content and ads helped us achieve 300% growth in online sales. Highly recommended!',
        dailyGrowth: '9K+',
        impressions: '28X',
        active: true
    },
    {
        id: 'testimonial-3',
        name: 'Emily Rodriguez',
        rating: 5,
        description: 'The team at Apex Brando truly understands social media marketing. They helped us build an authentic brand voice that resonates with our audience. Our engagement rates have never been higher.',
        dailyGrowth: '6K+',
        impressions: '50X',
        active: true
    },
    {
        id: 'testimonial-4',
        name: 'David Kim',
        rating: 5,
        description: 'We were skeptical about social media for B2B, but Apex Brando proved us wrong. They generated over 500 qualified leads in 8 months. Best marketing investment we\'ve made.',
        dailyGrowth: '15K+',
        impressions: '45X',
        active: true
    },
    {
        id: 'testimonial-5',
        name: 'Jessica Martinez',
        rating: 5,
        description: 'As a small business, we needed marketing that actually worked. Apex Brando delivered beyond our expectations. Our foot traffic and online orders have both doubled.',
        dailyGrowth: '10K+',
        impressions: '30X',
        active: true
    },
    {
        id: 'testimonial-6',
        name: 'Robert Taylor',
        rating: 5,
        description: 'Professional, results-driven, and incredibly knowledgeable. Apex Brando helped us establish our brand in a competitive market. The results speak for themselves.',
        dailyGrowth: '11K+',
        impressions: '32X',
        active: true
    },
    {
        id: 'testimonial-7',
        name: 'Ethan T. Vance',
        rating: 5,
        description: 'The creativity and insight they brought to our project were outstanding. Every step of the process was smooth and the communication was top notch.',
        dailyGrowth: '8K+',
        impressions: '40X',
        active: true
    },
    {
        id: 'testimonial-8',
        name: 'Marcus Aurelius',
        rating: 5,
        description: 'The high-retention scripting and premium editing immediately set us apart from competitors. They completely automated our inbound client generation pipeline.',
        dailyGrowth: '7K+',
        impressions: '25X',
        active: true
    }
];

export const getAllTestimonials = () => {
    return testimonials.filter(t => t.active);
};

export const getFeaturedTestimonials = () => {
    return testimonials.filter(t => t.active);
};
