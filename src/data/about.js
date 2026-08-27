/**
 * About Us Content Configuration
 * Module 3 - About Section
 * 
 * All editable about content separated from UI
 */

export const aboutContent = {
    // Section Label
    label: '// ABOUT US',

    // Description Paragraph
    description: "We don't just create content, we build a strong base for your business. From performance ads to smart branding, our strategies are designed to increase sales, increase ROI, and maximize revenue. And the best part? We take care of everything end-to-end so you can focus on running your business while we increase your growth.",

    // Main Headline
    title: {
        accent: 'Marketing',
        rest: 'That Pays Back, Not Just Spends'
    },

    // Service/Category Pills
    services: [
        'Website Design',
        'Digital Marketing',
        'Brand Development'
    ],

    // Main Image
    mainImage: {
        src: '/src/assets/hero.png', // Placeholder - replace with actual about image
        alt: 'Apex Brando Team'
    },

    // Vision Card
    vision: {
        title: 'OUR VISION',
        description: 'To build brands that inspire, connect, and achieve measurable growth. Where every idea becomes meaningful impact.',
        image: '/src/assets/hero.png' // Placeholder
    },

    // Mission Card
    mission: {
        title: 'OUR MISSION',
        description: 'To provide end-to-end marketing solutions that use creativity, technology, and strategy helping businesses build stronger brands, engage meaningfully with their audience, and achieve growth.',
        image: '/src/assets/hero.png' // Placeholder
    }
};

export const getAboutContent = () => aboutContent;
