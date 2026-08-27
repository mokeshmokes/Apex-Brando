/**
 * Problem Section Content Configuration
 * Module 4 - The Problem
 * 
 * All editable problem content separated from UI
 */

export const problemContent = {
    // Solution Section
    solution: {
        label: 'How We Fix It',
        title: {
            line1: 'A done-for-you editing system',
            line2: 'that delivers results'
        },
        description: "We don't just cut footage — we engineer each video for retention, reach, and results. You send the clips, we handle everything else.",
        cta: {
            text: 'See Our Works',
            link: '/portfolio'
        }
    },

    // Stats Cards
    stats: [
        {
            id: 1,
            label: 'Avg. Retention Rate',
            value: '68%',
            description: 'Hook-driven edits that keep viewers watching past the first 3 seconds.'
        },
        {
            id: 2,
            label: 'Videos Delivered',
            value: '500+',
            description: 'From solo creators to full agencies — delivered on time, every time.'
        },
        {
            id: 3,
            label: 'Avg. Engagement Increased',
            value: '3X',
            description: 'More comments, shares, and saves — not just views.'
        },
        {
            id: 4,
            label: 'Turnaround Time',
            value: '48hr',
            description: 'Send clips today. Get your video back tomorrow.'
        }
    ],

    // What We Do Section
    whatWeDo: {
        label: 'What We Do',
        title: 'Short-form editing-from raw clips to ready to post',
        description: "Whether you're an agency managing multiple clients or a solo editor building your brand — we give you the editing muscle to deliver more, faster.",
        platforms: [
            {
                id: 1,
                name: 'Youtube',
                accent: 'Shots',
                image: '/src/assets/hero.png', // Placeholder
                description: 'Hook-driven edits sized and optimized for Shorts\' algorithm'
            },
            {
                id: 2,
                name: 'Instagram',
                accent: 'Reels',
                image: '/src/assets/hero.png', // Placeholder
                description: 'Trend-aware edits with captions, pacing, and hooks built for Reels reach'
            },
            {
                id: 3,
                name: 'TikTok ',
                accent: 'Videos',
                image: '/src/assets/hero.png', // Placeholder
                description: 'Fast-cut edits built around trending sounds, formats, and native behaviors'
            }
        ]
    }
};

export const getProblemContent = () => problemContent;
