/**
 * Client Testimonials Data
 */

export const testimonials = [
    {
        id: 'testimonial-1',
        name: 'Sarah Johnson',
        role: 'CEO',
        company: 'TechStart Inc.',
        image: '/images/testimonials/sarah.jpg',
        content: 'Apex Brando transformed our social media presence completely. Within 6 months, we went from barely any engagement to having a thriving community of 50K+ followers. The ROI has been incredible.',
        rating: 5,
        featured: true,
        active: true
    },
    {
        id: 'testimonial-2',
        name: 'Michael Chen',
        role: 'Marketing Director',
        company: 'Fashion Forward',
        image: '/images/testimonials/michael.jpg',
        content: 'Working with Apex Brando was a game-changer for our brand. Their strategic approach to content and ads helped us achieve 300% growth in online sales. Highly recommended!',
        rating: 5,
        featured: true,
        active: true
    },
    {
        id: 'testimonial-3',
        name: 'Emily Rodriguez',
        role: 'Founder',
        company: 'Wellness Co.',
        image: '/images/testimonials/emily.jpg',
        content: 'The team at Apex Brando truly understands social media marketing. They helped us build an authentic brand voice that resonates with our audience. Our engagement rates have never been higher.',
        rating: 5,
        featured: true,
        active: true
    },
    {
        id: 'testimonial-4',
        name: 'David Kim',
        role: 'VP of Sales',
        company: 'B2B Solutions',
        image: '/images/testimonials/david.jpg',
        content: 'We were skeptical about social media for B2B, but Apex Brando proved us wrong. They generated over 500 qualified leads in 8 months. Best marketing investment we\'ve made.',
        rating: 5,
        featured: false,
        active: true
    },
    {
        id: 'testimonial-5',
        name: 'Jessica Martinez',
        role: 'Owner',
        company: 'Local Bakery',
        image: '/images/testimonials/jessica.jpg',
        content: 'As a small business, we needed marketing that actually worked. Apex Brando delivered beyond our expectations. Our foot traffic and online orders have both doubled.',
        rating: 5,
        featured: false,
        active: true
    },
    {
        id: 'testimonial-6',
        name: 'Robert Taylor',
        role: 'CMO',
        company: 'FinTech Startup',
        image: '/images/testimonials/robert.jpg',
        content: 'Professional, results-driven, and incredibly knowledgeable. Apex Brando helped us establish our brand in a competitive market. The results speak for themselves.',
        rating: 5,
        featured: false,
        active: true
    }
];

export const getAllTestimonials = () => {
    return testimonials.filter(t => t.active);
};

export const getFeaturedTestimonials = () => {
    return testimonials.filter(t => t.active && t.featured);
};
