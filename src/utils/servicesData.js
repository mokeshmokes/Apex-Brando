import { PenTool, Video, Scissors, Share2, MessageSquare, LineChart } from 'lucide-react';

export const servicesData = {
    'content-strategy': {
        title: 'Content Strategy',
        icon: PenTool,
        description: 'Stop guessing what to post. We build data-driven content strategies that turn your expertise into engaging narratives.',
        benefits: [
            'In-depth audience research and persona building',
            'Platform-specific content pillars',
            'Trend analysis and viral hook generation',
            'Monthly content calendar planning'
        ],
        deliverables: 'A comprehensive monthly roadmap detailing what to post, when to post, and exactly how it drives revenue.'
    },
    'video-production': {
        title: 'Video Production',
        icon: Video,
        description: 'High-end video production that positions you as the premium choice in your industry.',
        benefits: [
            'Professional studio or on-location shooting',
            'Expert direction and coaching for camera presence',
            'High-quality audio and lighting setup',
            'B-roll and lifestyle footage capturing'
        ],
        deliverables: 'Raw and processed 4K footage ready for high-impact editing.'
    },
    'video-editing': {
        title: 'Video Editing',
        icon: Scissors,
        description: 'Retention-optimized editing designed to keep viewers hooked from the first second to the call-to-action.',
        benefits: [
            'Dynamic pacing and pattern interrupts',
            'Custom motion graphics and text animations',
            'Sound design and color grading',
            'Optimized formats for Reels, Shorts, and TikTok'
        ],
        deliverables: 'Fully polished, ready-to-publish short-form and long-form videos.'
    },
    'social-media-management': {
        title: 'Social Media Management',
        icon: Share2,
        description: 'Total account management so you can focus on your business while we grow your audience.',
        benefits: [
            'Daily posting and profile optimization',
            'Strategic hashtag and SEO implementation',
            'Active community management and engagement',
            'Monthly analytics and performance reporting'
        ],
        deliverables: 'A growing, engaged following with consistent brand presence across all platforms.'
    },
    'dm-automation': {
        title: 'DM Automation',
        icon: MessageSquare,
        description: 'Turn your inbox into a sales machine without losing the personal touch.',
        benefits: [
            'Custom ManyChat automated funnels',
            'Lead qualification and CRM integration',
            'Keyword-triggered resource delivery',
            'Seamless handoff to human sales reps'
        ],
        deliverables: 'An automated system that replies instantly, qualifies leads 24/7, and books meetings.'
    },
    'performance-marketing': {
        title: 'Performance Marketing',
        icon: LineChart,
        description: 'Amplify your best content with targeted paid ads to guarantee predictable growth and ROI.',
        benefits: [
            'Meta and Google Ads campaign management',
            'A/B testing of creatives and copy',
            'Advanced retargeting funnels',
            'Cost-per-acquisition (CPA) optimization'
        ],
        deliverables: 'Profitable ad campaigns scaling your reach beyond organic limits.'
    }
};
