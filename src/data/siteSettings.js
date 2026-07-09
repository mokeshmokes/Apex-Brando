// Static site settings data
export const siteSettings = {
    siteName: 'Apex Brando',
    tagline: 'Elevate Your Brand. Dominate Your Market.',
    primaryCTA: {
        text: 'Get Started',
        link: '/contact'
    },
    contact: {
        email: 'hello@apexbrando.com',
        phone: '+1 (555) 123-4567',
        whatsapp: '+15551234567',
        address: '123 Business District, Suite 100, New York, NY 10001'
    },
    social: {
        instagram: 'https://instagram.com/apexbrando',
        facebook: 'https://facebook.com/apexbrando',
        linkedin: 'https://linkedin.com/company/apexbrando',
        twitter: 'https://twitter.com/apexbrando',
        youtube: 'https://youtube.com/@apexbrando'
    }
};

export const getSiteSettings = () => {
    return siteSettings;
};
