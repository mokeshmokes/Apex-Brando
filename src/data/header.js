/**
 * Header Content Configuration
 * Module 1 - Header/Navbar
 * 
 * All editable header content separated from UI
 */

export const headerContent = {
    // Brand Logo
    logo: {
        type: 'image', // 'image' or 'text'
        imagePath: '/src/assets/logo.png', // Path to your logo file
        imageAlt: 'Apex Brando Logo',
        text: 'APEX BRANDO', // Fallback text if image not available
        width: 180, // Logo width in pixels
        height: 50 // Logo height in pixels
    },

    // Navigation Items
    navigation: [
        {
            label: 'Home',
            href: '#',
            type: 'anchor'
        },
        {
            label: 'About Us',
            href: '#about',
            type: 'anchor'
        },
        {
            label: 'Services',
            href: '#services',
            type: 'anchor'
        },
        {
            label: 'Testimonials',
            href: '#testimonials',
            type: 'anchor'
        },
        {
            label: 'Blogs',
            href: '#blogs',
            type: 'anchor'
        },
        {
            label: 'FAQ',
            href: '#faq',
            type: 'anchor'
        }
    ],

    // Call-to-Action Button
    cta: {
        label: 'Contact Us',
        href: '#contact',
        type: 'anchor'
    }
};

export const getHeaderContent = () => headerContent;
