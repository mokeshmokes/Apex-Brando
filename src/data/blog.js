/**
 * Blog Posts Data
 */

export const blogCategories = [
    {
        id: 'social-media',
        name: 'Social Media',
        slug: 'social-media',
        description: 'Tips and strategies for social media success'
    },
    {
        id: 'content-marketing',
        name: 'Content Marketing',
        slug: 'content-marketing',
        description: 'Create content that converts'
    },
    {
        id: 'branding',
        name: 'Branding',
        slug: 'branding',
        description: 'Build a powerful brand identity'
    },
    {
        id: 'case-studies',
        name: 'Case Studies',
        slug: 'case-studies',
        description: 'Real results from real clients'
    }
];

export const blogPosts = [
    {
        id: 'post-1',
        title: '10 Social Media Mistakes Killing Your Growth',
        slug: '10-social-media-mistakes',
        excerpt: 'Avoid these common pitfalls that prevent businesses from achieving social media success.',
        content: `Full blog post content would go here. This would be a comprehensive article with multiple paragraphs, images, and actionable insights.`,
        author: {
            name: 'Alex Morgan',
            role: 'Social Media Strategist',
            avatar: '/images/team/alex.jpg'
        },
        category: 'social-media',
        featuredImage: '/images/blog/social-media-mistakes.jpg',
        publishedDate: '2024-01-15',
        readTime: '8 min read',
        tags: ['social media', 'growth', 'strategy'],
        featured: true,
        active: true,
        seo: {
            title: '10 Social Media Mistakes Killing Your Growth | Apex Brando',
            description: 'Discover the top 10 social media mistakes that prevent business growth and learn how to fix them.'
        }
    },
    {
        id: 'post-2',
        title: 'How to Create Content That Converts',
        slug: 'content-that-converts',
        excerpt: 'Learn the framework we use to create content that drives engagement and sales.',
        content: `Full blog post content would go here.`,
        author: {
            name: 'Sarah Thompson',
            role: 'Content Director',
            avatar: '/images/team/sarah.jpg'
        },
        category: 'content-marketing',
        featuredImage: '/images/blog/content-converts.jpg',
        publishedDate: '2024-01-10',
        readTime: '10 min read',
        tags: ['content marketing', 'conversion', 'strategy'],
        featured: true,
        active: true,
        seo: {
            title: 'How to Create Content That Converts | Apex Brando',
            description: 'Master the art of creating compelling content that drives real business results.'
        }
    },
    {
        id: 'post-3',
        title: 'Building a Brand That Stands Out in 2024',
        slug: 'building-standout-brand-2024',
        excerpt: 'The essential elements of creating a memorable brand in today\'s competitive market.',
        content: `Full blog post content would go here.`,
        author: {
            name: 'Michael Rivera',
            role: 'Brand Strategist',
            avatar: '/images/team/michael.jpg'
        },
        category: 'branding',
        featuredImage: '/images/blog/brand-2024.jpg',
        publishedDate: '2024-01-05',
        readTime: '12 min read',
        tags: ['branding', 'strategy', '2024'],
        featured: true,
        active: true,
        seo: {
            title: 'Building a Brand That Stands Out in 2024 | Apex Brando',
            description: 'Learn the key strategies for creating a powerful brand that resonates with your audience.'
        }
    }
];

export const getAllBlogPosts = () => {
    return blogPosts
        .filter(post => post.active)
        .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

export const getFeaturedBlogPosts = (limit = 3) => {
    return blogPosts
        .filter(post => post.active && post.featured)
        .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate))
        .slice(0, limit);
};

export const getBlogPostBySlug = (slug) => {
    return blogPosts.find(post => post.slug === slug && post.active);
};

export const getBlogPostsByCategory = (categorySlug) => {
    return blogPosts
        .filter(post => post.active && post.category === categorySlug)
        .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate));
};

export const getBlogCategories = () => blogCategories;
