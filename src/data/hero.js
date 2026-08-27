/**
 * Hero Content Configuration
 * Module 2 - Hero Section
 * 
 * All editable hero content separated from UI
 */

export const heroContent = {
    // Main Headline
    headlineBefore: 'We are a leading',
    animatedWords: ['ROAS', 'POAS'],
    headlineAfter: 'Marketing Agency',

    // Secondary Headline
    subheadline: 'Your Growth Starts With A Free Audit',

    // Description
    description: 'Our team reviews your marketing funnel, pinpoints gaps, and shows you how to scale faster with data-backed performance strategies.',

    // Hero Image
    heroImage: '/src/assets/hero.png',

    // Call-to-Action
    cta: {
        label: 'Get Your Report',
        href: '#contact'
    }
};

// Floating Icons Configuration
export const heroFloatingIcons = [
    {
        id: 'facebook',
        icon: 'Facebook',
        label: 'Facebook',
        position: { top: '15%', left: '8%' },
        size: 'medium',
        animationDelay: '0s',
        animationDuration: '6s'
    },
    {
        id: 'instagram',
        icon: 'Instagram',
        label: 'Instagram',
        position: { top: '25%', right: '10%' },
        size: 'large',
        animationDelay: '0.5s',
        animationDuration: '5s'
    },
    {
        id: 'whatsapp',
        icon: 'MessageCircle',
        label: 'WhatsApp',
        position: { bottom: '20%', left: '12%' },
        size: 'small',
        animationDelay: '1s',
        animationDuration: '7s'
    },
    {
        id: 'google',
        icon: 'Globe',
        label: 'Google',
        position: { top: '35%', left: '15%' },
        size: 'medium',
        animationDelay: '1.5s',
        animationDuration: '6.5s'
    },
    {
        id: 'rocket',
        icon: 'Rocket',
        label: 'Growth',
        position: { bottom: '25%', right: '8%' },
        size: 'large',
        animationDelay: '0.8s',
        animationDuration: '5.5s'
    },
    {
        id: 'target',
        icon: 'Target',
        label: 'Targeting',
        position: { top: '45%', right: '15%' },
        size: 'small',
        animationDelay: '1.2s',
        animationDuration: '6.2s'
    }
];

export const getHeroContent = () => heroContent;
export const getHeroFloatingIcons = () => heroFloatingIcons;
