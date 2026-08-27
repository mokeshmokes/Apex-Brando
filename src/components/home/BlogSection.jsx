import './BlogSection.css';

const BlogSection = () => {
    const cardsData = [
        {
            id: 'blog-card-1',
            step: 'Step 1',
            title: 'Create your profile',
            description: 'Set up your account quickly and easily, adding essential details, profile images.',
            image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
            alt: 'Workspace with laptop showing design tool'
        },
        {
            id: 'blog-card-2',
            step: 'Step 2',
            title: 'Select flying service',
            description: 'Review your existing content, style, and online presence to identify strengths.',
            image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80',
            alt: 'Smartphone showing social media applications'
        },
        {
            id: 'blog-card-3',
            step: 'Step 3',
            title: 'Define your goals',
            description: 'Clarify what you want to achieve with your content, audience, and brand.',
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
            alt: 'Analytics dashboard chart shown on screen'
        }
    ];

    return (
        <section className="blog-section" id="blogs">
            <div className="blog-section__background">
                <div className="blog-section__glow blog-section__glow--1" />
                <div className="blog-section__glow blog-section__glow--2" />
            </div>

            <div className="blog-section__container">
                {/* Section Header */}
                <div className="blog-section__header">
                    <div className="blog-section__badge">
                        <span className="blog-section__badge-dot" />
                        <span className="blog-section__badge-text">Creative Growth Path</span>
                    </div>
                    <h2 className="blog-section__title">
                        Turning creative ideas into<br />
                        measurable results
                    </h2>
                </div>

                {/* Main Shared Grid Container */}
                <div className="blog-section__grid-wrapper">
                    <div className="blog-section__grid">
                        {cardsData.map((card, index) => (
                            <div key={card.id} className="blog-card">
                                <div className="blog-card__image-container">
                                    <img 
                                        src={card.image} 
                                        alt={card.alt} 
                                        className="blog-card__image" 
                                        loading="lazy" 
                                    />
                                </div>
                                <div className="blog-card__content">
                                    <h3 className="blog-card__title">{card.title}</h3>
                                    <p className="blog-card__desc">{card.description}</p>
                                    <span className="blog-card__step">{card.step}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
