/**
 * Social Media Growth System Content Configuration
 * Module 5 - 3D Curved Media Carousel
 * 
 * All editable content for the social media growth carousel
 */

export const socialMediaGrowthContent = {
    // CTA Buttons
    cta: {
        primary: {
            text: 'Start a Project',
            link: '/contact'
        },
        secondary: {
            text: 'See Our Works',
            link: '/results'
        }
    },

    // Category Pills
    categories: [
        { id: 1, label: 'Short Video Editing' },
        { id: 2, label: 'Content Strategy' },
        { id: 3, label: 'Growth Optimization' }
    ],

    // Media Carousel Items in visual order matching the reference screenshot:
    // Left-most -> Right-most
    mediaItems: [
        {
            id: 1,
            image: '/assets/module5/card2.jpg',
            alt: 'Blonde woman pouring milk',
            title: 'LIFESTYLE & LIFESTYLE',
            tag: 'LIFESTYLE',
            order: 1,
            mediaType: 'youtube',
            mediaUrl: 'https://youtube.com/shorts/GsTDHu2kkbQ?si=gRTMQicC4RDXZYZp'
        },
        {
            id: 2,
            image: '/assets/module5/card3.jpg',
            alt: 'Brunette holding cosmetic skincare product',
            title: 'COSMETIC & BEAUTY',
            tag: 'COSMETICS',
            order: 2,
            mediaType: 'youtube',
            mediaUrl: 'https://youtube.com/shorts/8dxb0gDW4yM?si=lbODaqwLqCxTulpb'
        },
        {
            id: 3,
            image: '/assets/module5/card4.jpg',
            alt: 'Runner tying shoe',
            title: 'ATHLETIC HIGH RETENTION',
            tag: 'ATHLETICS',
            order: 3,
            mediaType: 'youtube',
            mediaUrl: 'https://youtube.com/shorts/8dxb0gDW4yM?si=lbODaqwLqCxTulpb'
        },
        {
            id: 4,
            image: '/assets/module5/card5.jpg',
            alt: 'Cyclist in yellow jacket in misty forest',
            title: 'CINEMATIC OUTDOOR',
            tag: 'DOCUMENTARY',
            order: 4,
            mediaType: 'youtube',
            mediaUrl: 'https://youtube.com/shorts/8dxb0gDW4yM?si=gRTMQicC4RDXZYZp'
        },
        {
            id: 5,
            image: '/assets/module5/card6.jpg',
            alt: 'Woman with long hair in dark blue studio',
            title: 'STUDIO LIGHTING PORTRAIT',
            tag: 'PORTRAIT',
            order: 5,
            mediaType: 'youtube',
            mediaUrl: 'https://youtube.com/shorts/8dxb0gDW4yM?si=gRTMQicC4RDXZYZp'
        },
        {
            id: 6,
            image: '/assets/module5/card7.jpg',
            alt: 'Speaker man in white shirt',
            title: 'CORPORATE STORYTELLING',
            tag: 'INTERVIEW',
            order: 6,
            mediaType: 'youtube',
            mediaUrl: 'https://youtube.com/shorts/8dxb0gDW4yM?si=gRTMQicC4RDXZYZp'
        },
        {
            id: 7,
            image: '/assets/module5/card1.jpg',
            alt: 'Content creator in studio',
            title: 'CREATOR STUDIO SETUP',
            tag: 'CREATOR CONTENT',
            order: 7,
            mediaType: 'youtube',
            mediaUrl: 'https://youtube.com/shorts/8dxb0gDW4yM?si=gRTMQicC4RDXZYZp'
        },

         {
            id: 8,
            image: '/assets/module5/card1.jpg',
            alt: 'Content creator in studio',
            title: 'CREATOR STUDIO SETUP',
            tag: 'CREATOR CONTENT',
            order: 7,
            mediaType: 'youtube',
            mediaUrl: 'https://youtube.com/shorts/GsTDHu2kkbQ?si=gRTMQicC4RDXZYZp'
        }
    ]
};

export const getSocialMediaGrowthContent = () => socialMediaGrowthContent;
