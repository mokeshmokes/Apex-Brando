/**
 * About Problem Section Content Configuration
 * Additional section under About Us
 * 
 * All editable content separated from UI
 */

export const aboutProblemContent = {
    // Section Label
    label: 'The Problem',

    // Main Heading
    title: {
        line1: 'Great content,',
        line2: 'but no real growth?'
    },

    // Description Paragraph
    description: "You're spending hours creating videos, but the results just don't match the effort. The problem isn't consistency — it's what happens after people hit play.",

    // Problem Cards
    cards: [
        {
            id: 1,
            value: '120K',
            title: 'Views that don\'t convert',
            description: 'Your videos get views, but no real engagement or business impact.',
            type: 'retention',
            highlight: '50% Viewers dropped'
        },
        {
            id: 2,
            value: '88K',
            title: 'Likes don\'t pay the bills',
            description: 'Viral moments feel good, but they don\'t build a sustainable audience.',
            type: 'engagement',
            percentage: 65,
            growth: '03%'
        },
        {
            id: 3,
            title: 'No system, no consistency',
            description: 'Posting randomly without a system leads to inconsistent results and no real growth.',
            type: 'activity',
            days: [
                { day: 'TUE', active: true },
                { day: 'WED', active: true },
                { day: 'THU', active: false },
                { day: 'FRI', active: false },
                { day: 'SAT', active: true },
                { day: 'SUN', active: false },
                { day: 'MON', active: false }
            ],
            postsPerWeek: '3/10',
            percentage: '32%'
        }
    ]
};

export const getAboutProblemContent = () => aboutProblemContent;
